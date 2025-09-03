import { useEffect, useState } from "react";
import { Container, Card, Row, Col, Button, Modal, Form } from "react-bootstrap";
import axios from "axios";

export default function Vendor() {
  const [vendors, setVendors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  // Dummy payment modal state
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [payVendor, setPayVendor] = useState(null);

  // Filter and sort states
  const [filterService, setFilterService] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    async function fetchVendors() {
      try {
        const res = await axios.get("https://wedding-event-backend-2.onrender.com/api/vendors");
        setVendors(res.data);
      } catch (err) {
        console.error("Failed to fetch vendors:", err);
      }
    }
    fetchVendors();
  }, []);

  const handleViewProfile = (vendor) => {
    setSelectedVendor(vendor);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedVendor(null);
  };

  // Dummy payment handler
  const handlePayNow = (vendor) => {
    setPayVendor(vendor);
    setShowPaymentModal(true);
  };

  const handleCompletePayment = async () => {
    // Simulate payment and update status in backend
    try {
      await axios.put(
        `https://wedding-event-backend-2.onrender.com/api/vendors/${payVendor._id}/payment`,
        { status: "paid" }
      );
      alert("Payment successful!");
      setShowPaymentModal(false);
      setPayVendor(null);
      // Optionally, refresh vendors list
      const res = await axios.get("https://wedding-event-backend-2.onrender.com/api/vendors");
      setVendors(res.data);
    } catch (err) {
      alert("Failed to update payment status.");
    }
  };

  const handleRazorpayPayment = (vendor) => {
    const options = {
      key: "rzp_test_RD70TxMhB4icNU", // Replace with your Razorpay test key
      amount: (vendor.payment ? parseInt(vendor.payment, 10) : 1000) * 100, // Amount in paise
      currency: "INR",
      name: vendor.name,
      description: `Payment for ${vendor.service}`,
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
        // You can call handleCompletePayment() here to update payment status in DB
        handleCompletePayment();
      },
      prefill: {
        email: vendor.email,
        contact: vendor.phone,
      },
      theme: { color: "#b76e79" },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // Filter and sort vendors
  let filteredVendors = vendors.filter(vendor => {
    const serviceMatch = filterService ? vendor.service === filterService : true;
    const locationMatch = filterLocation ? (vendor.about || "").toLowerCase().includes(filterLocation.toLowerCase()) : true;
    return serviceMatch && locationMatch;
  });

  if (sortBy === "budget") {
    filteredVendors = [...filteredVendors].sort((a, b) => (a.budget || 0) - (b.budget || 0));
  } else if (sortBy === "service") {
    filteredVendors = [...filteredVendors].sort((a, b) => (a.service || "").localeCompare(b.service || ""));
  } else if (sortBy === "location") {
    filteredVendors = [...filteredVendors].sort((a, b) => (a.about || "").localeCompare(b.about || ""));
  }

  // Get unique services for filter dropdown
  const uniqueServices = [...new Set(vendors.map(v => v.service).filter(Boolean))];

  return (
    <Container className="py-4">
      <h2 className="mb-4">Wedding Vendors</h2>

      {/* Filter and Sort Controls */}
      <Form className="mb-4 d-flex gap-3 flex-wrap">
        <Form.Group>
          <Form.Label>Filter by Service</Form.Label>
          <Form.Select value={filterService} onChange={e => setFilterService(e.target.value)}>
            <option value="">All</option>
            {uniqueServices.map(service => (
              <option key={service} value={service}>{service}</option>
            ))}
          </Form.Select>
        </Form.Group>
        <Form.Group>
          <Form.Label>Filter by Location</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter location"
            value={filterLocation}
            onChange={e => setFilterLocation(e.target.value)}
          />
        </Form.Group>
        <Form.Group>
          <Form.Label>Sort By</Form.Label>
          <Form.Select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="">None</option>
            <option value="budget">Budget</option>
            <option value="service">Service</option>
            <option value="location">Location</option>
          </Form.Select>
        </Form.Group>
      </Form>

      <Row>
        {filteredVendors.length === 0 ? (
          <p>No vendors found.</p>
        ) : (
          filteredVendors.map((vendor) => (
            <Col md={4} key={vendor._id}>
              <Card className="mb-3 shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#b76e79" }}>{vendor.name}</Card.Title>
                  <Card.Text>
                    <strong>Email:</strong> {vendor.email}<br />
                    <strong>Phone:</strong> {vendor.phone || "N/A"}<br />
                    <strong>Service:</strong> {vendor.service || "N/A"}<br />
                    <strong>Budget:</strong> ₹{vendor.payment || "N/A"}<br />
                    <strong>Location:</strong> {vendor.about || "N/A"}<br />                   
                  </Card.Text>
                  <div className="d-flex gap-2">
                    <Button variant="primary" onClick={() => handleViewProfile(vendor)}>
                      View Profile
                    </Button>
                    {vendor.paymentStatus ? (
                      <Button variant="success" disabled>
                        Paid
                      </Button>
                    ) : (
                      <Button variant="success" onClick={() => handleRazorpayPayment(vendor)}>
                        Pay Now
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* Vendor Profile Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Vendor Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedVendor && (
            <>
              <p><strong>Name:</strong> {selectedVendor.name}</p>
              <p><strong>Email:</strong> {selectedVendor.email}</p>
              <p><strong>Phone:</strong> {selectedVendor.phone || "N/A"}</p>
              <p><strong>Address:</strong> {selectedVendor.address || "N/A"}</p>
              <p><strong>Service:</strong> {selectedVendor.service || "N/A"}</p>
              <p><strong>Budget:</strong> ₹{selectedVendor.payment || "N/A"}</p>
              <p><strong>About:</strong> {selectedVendor.about || "N/A"}</p>
              <p><strong>Status:</strong> {selectedVendor.status || "pending"}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Dummy Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Payment Gateway</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {payVendor && (
            <>
              <p>Pay <strong>₹{payVendor.payment || "N/A"}</strong> to <strong>{payVendor.name}</strong> for <strong>{payVendor.service}</strong></p>
              <Button variant="success" onClick={handleCompletePayment}>
                Complete Payment
              </Button>
            </>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
}
