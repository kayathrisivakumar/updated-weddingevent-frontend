import { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";
import EventCard from "../components/EventCard";
import "../assets/style.css";
import axios from "axios";

export default function Events() {
  const [events, setEvents] = useState([
    
  ]);
  const [show, setShow] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");
  const [titleType, setTitleType] = useState(""); // for dropdown selection
  const [customTitle, setCustomTitle] = useState(""); // for custom input

  // Fetch users from backend
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("https://wedding-event-backend-2.onrender.com/api/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      }
    }
    fetchUsers();
  }, []);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const res = await axios.get("https://wedding-event-backend-2.onrender.com/api/events", config);
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const eventTitles = [
    "Marriage",
    "Sangeeth",
    "Engagement",
    "DJ Party",
    "Mehandi",
    "Custom"
  ];

  const handleTitleChange = (e) => {
    setTitleType(e.target.value);
    if (e.target.value !== "Custom") setCustomTitle("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const form = e.target;
    const { description, date, budget } = form;
    const eventData = {
      title: titleType === "Custom" ? customTitle : titleType,
      description: description.value,
      vendor: selectedVendor,
      date: date.value,
      budget: Number(budget.value), // Ensure it's a number
    };

    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (editingEvent) {
        // Edit existing event
        const res = await axios.put(
          `https://wedding-event-backend-2.onrender.com/api/events/${editingEvent._id}`,
          eventData,
          config
        );
        setEvents(events.map(ev => ev._id === editingEvent._id ? res.data : ev));
      } else {
        // Create new event
        const res = await axios.post(
          "https://wedding-event-backend-2.onrender.com/api/events",
          eventData,
          config
        );
        setEvents([...events, res.data]);
      }

      setShow(false);
      setEditingEvent(null);
      setSelectedVendor("");
      setTitleType("");
      setCustomTitle("");
    } catch (err) {
      console.error("Failed to save event:", err);
      alert("Failed to save event. Please try again.");
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setSelectedVendor(event.vendor || "");
    setTitleType(event.title);
    setCustomTitle("");
    setShow(true);
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.delete(`https://wedding-event-backend-2.onrender.com/api/events/${id}`, config);
      setEvents(events.filter(ev => (ev._id || ev.id) !== id));
    } catch (err) {
      console.error("Failed to delete event:", err);
      alert("Failed to delete event. Please try again.");
    }
  };

  const handleClose = () => {
    setShow(false);
    setEditingEvent(null);
    setSelectedVendor("");
    setTitleType("");
    setCustomTitle("");
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `https://wedding-event-backend-2.onrender.com/api/events/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchEvents(); // Refresh events after status update
    } catch (err) {
      console.error("Failed to update event status:", err);
    }
  };

  // Filter users to get vendors only
  const vendorList = users.filter(u => u.role === "vendor");

  return (
    <div className="container-fluid events-page mt-5" style={{ minHeight: "85vh" }}>
      <div className="container py-4">
        <h2 className="mb-3">Manage Events</h2>
        <Button onClick={() => { setShow(true); setEditingEvent(null); }}>Add Event</Button>

        <div className="row mt-4 d-flex gap-3">
          {events.map(ev => (
  <div className="col-md-4" key={ev._id || ev.id}>
    <EventCard
      {...ev}
      onEdit={() => handleEdit(ev)}
      onDelete={() => handleDelete(ev._id || ev.id)}
    />
  
  </div>
))}
        </div>

        <Modal show={show} onHide={handleClose}>
          <Form onSubmit={handleSave}>
            <Modal.Header closeButton>
              <Modal.Title>{editingEvent ? "Edit Event" : "Add Event"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Select
                  value={titleType}
                  onChange={handleTitleChange}
                  required
                >
                  <option value="">Select Title</option>
                  {eventTitles.map((title) => (
                    <option key={title} value={title}>{title}</option>
                  ))}
                </Form.Select>
                {titleType === "Custom" && (
                  <Form.Control
                    className="mt-2"
                    type="text"
                    placeholder="Enter custom title"
                    value={customTitle}
                    onChange={e => setCustomTitle(e.target.value)}
                    required
                  />
                )}
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  name="description"
                  as="textarea"
                  rows={3}
                  required
                  defaultValue={editingEvent?.description || ""}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  name="date"
                  type="date"
                  required
                  defaultValue={editingEvent?.date || ""}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vendor</Form.Label>
                <Form.Select
                  value={selectedVendor}
                  onChange={e => setSelectedVendor(e.target.value)}
                  required
                >
                  <option value="">Select Vendor</option>
                  {vendorList.map(vendor => (
                    <option key={vendor._id} value={vendor._id}>
                      {vendor.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Budget</Form.Label>
                <Form.Control
                  name="budget"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  defaultValue={editingEvent?.budget || ""}
                  placeholder="Enter budget amount"
                />
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>Close</Button>
              <Button type="submit" variant="primary">Save</Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </div>
    </div>
  );
}
