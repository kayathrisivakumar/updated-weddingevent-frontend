import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Container, Row, Col, Nav, Card, Table, Button, Form } from "react-bootstrap";
import axios from "axios";

export default function VendorDashboard() {
  const { user, setUser } = useAuth();
  const [allEvents, setAllEvents] = useState([]);
  const [activeTab, setActiveTab] = useState("assigned");

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: user?.address || "",
    phone: user?.phone || "",
    payment: user?.payment || "",
    service: user?.service || "",
    about: user?.about || "",
  });

  // Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return console.warn("No token found");

        // Fetch only events for this vendor
        const res = await axios.get("https://wedding-event-backend-2.onrender.com/api/events/vendor", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setAllEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    fetchEvents();
  }, [user._id]);

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "https://wedding-event-backend-2.onrender.com/api/vendors/profile",
        profileData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data); // Update context with new profile data
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert("Failed to update profile. Please try again.");
    }
  };

  // Separate events
  const assignedEvents = allEvents.filter(e => e.status !== "completed");
  const completedEvents = allEvents.filter(e => e.status === "completed");

  // Update event status
  const updateEventStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `https://wedding-event-backend-2.onrender.com/api/events/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAllEvents(allEvents.map(e => (e._id === id ? { ...e, status } : e)));
    } catch (err) {
      console.error("Error updating event:", err);
    }
  };

  return (
    <Container fluid className="py-4 mt-5" style={{ background: "#f8f9fa", minHeight: "85vh" }}>
      <Row>
        {/* Sidebar */}
        <Col md={3}>
          <Card className="shadow-sm p-3">
            <h5 className="mb-3">Vendor Dashboard</h5>
            <Nav className="flex-column">
              <Nav.Link active={activeTab === "assigned"} onClick={() => setActiveTab("assigned")}>
                Assigned Programs
              </Nav.Link>
              <Nav.Link active={activeTab === "completed"} onClick={() => setActiveTab("completed")}>
                Completed Programs
              </Nav.Link>            
              <Nav.Link active={activeTab === "profile"} onClick={() => setActiveTab("profile")}>
                Profile
              </Nav.Link>
            </Nav>
          </Card>
        </Col>

        {/* Content */}
        <Col md={9}>
          {/* Assigned Events */}
          {activeTab === "assigned" && (
            <Card className="p-3 shadow-sm">
              <h4>Assigned Events for {user?.name}</h4>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Event Name</th>
                    <th>Planner</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {assignedEvents.length > 0 ? (
                    assignedEvents.map((e) => (
                      <tr key={e._id}>
                        <td>{e.title || e.name}</td>
                        <td>{e.planner?.name || ""}</td>
                        <td>{new Date(e.date).toLocaleDateString()}</td>
                        <td>{e.status}</td>
                        <td>
                          {e.status === "pending" && (
                            <>
                              <Button size="sm" variant="success" onClick={() => updateEventStatus(e._id, "accepted")}>
                                Accept
                              </Button>{" "}
                              <Button size="sm" variant="danger" onClick={() => updateEventStatus(e._id, "declined")}>
                                Decline
                              </Button>
                            </>
                          )}
                          {e.status === "accepted" && (
                            <Button size="sm" variant="primary" onClick={() => updateEventStatus(e._id, "completed")}>
                              Mark Completed
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">No assigned events.</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card>
          )}

          {/* Completed Events */}
          {activeTab === "completed" && (
            <Card className="p-3 shadow-sm">
              <h4>Completed Events</h4>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Event Name</th>
                    <th>Planner</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {completedEvents.length > 0 ? (
                    completedEvents.map((e) => (
                      <tr key={e._id}>
                        <td>{e.title || e.name}</td>
                        <td>{e.planner?.name || ""}</td>
                        <td>{new Date(e.date).toLocaleDateString()}</td>
                       
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">No completed events.</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card>
          )}

          {/* Profile Section */}
          {activeTab === "profile" && (
            <Card className="p-4 shadow-sm">
              <h4>Profile</h4>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" value={profileData.name} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control name="email" value={profileData.email} disabled />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Address</Form.Label>
                  <Form.Control name="address" value={profileData.address} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control name="phone" value={profileData.phone} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Payment Info</Form.Label>
                  <Form.Control name="payment" value={profileData.payment} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Service</Form.Label>
                  <Form.Control name="service" value={profileData.service} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control  name="about" value={profileData.about} onChange={handleChange} />
                </Form.Group>
                <Button variant="primary" onClick={saveProfile}>Save</Button>
              </Form>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}
