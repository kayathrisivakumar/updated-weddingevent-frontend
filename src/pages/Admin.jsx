import React, { useState, useEffect } from "react";
import { Container, Card, Table, Button, Modal, Form } from "react-bootstrap";
import Events from "./Events"; // Adjust path if needed
import EventCard from "../components/EventCard";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

export default function Admin() {
  const { allUsers, setAllUsers, allEvents, setAllEvents } = useAuth();

  // State for modals
  const [showUserModal, setShowUserModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [editEvent, setEditEvent] = useState(null);

  // Form state
  const [userForm, setUserForm] = useState({ name: "", email: "", role: "planner", password: "default123" });
  const [eventForm, setEventForm] = useState({ name: "", date: "", planner: "", vendor: "" });
  const [events, setEvents] = useState([]);

  // Open modal for new user
  const handleAddUser = () => {
    setEditUser(null);
    setUserForm({ name: "", email: "", role: "planner" });
    setShowUserModal(true);
  };

  const handleEditUser = (user) => {
    setEditUser(user); // user must have _id
    setUserForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "" // Do not prefill password for security
    });
    setShowUserModal(true);
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await fetch(`https://wedding-event-backend-2.onrender.com/api/users/${id}`, { method: "DELETE" });
      setAllUsers(allUsers.filter(u => u._id !== id));
    }
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();

    if (editUser && editUser._id) {
      const updateData = { name: userForm.name, email: userForm.email, role: userForm.role };
      if (userForm.password) updateData.password = userForm.password;

      const res = await fetch(`https://wedding-event-backend-2.onrender.com/api/users/${editUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });
      const updated = await res.json();
      setAllUsers(allUsers.map(u => (u._id === editUser._id ? updated : u)));
    } else {
      // Create new user in backend
      const res = await fetch("https://wedding-event-backend-2.onrender.com/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userForm),
      });
      if (!res.ok) {
        const errorText = await res.text();
        alert("Error: " + errorText);
        return;
      }
      const newUser = await res.json();
      setAllUsers([...allUsers, newUser]);
    }

    setShowUserModal(false);
  };


  // Event modal handlers
  const handleAddEvent = () => {
    setEditEvent(null);
    setEventForm({ name: "", date: "", planner: "", vendor: "" });
    setShowEventModal(true);
  };

  const handleEditEvent = (event) => {
    setEditEvent(event);
    setEventForm({ ...event });
    setShowEventModal(true);
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setAllEvents(allEvents.filter(e => e.id !== id));
    }
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    if (editEvent && editEvent._id) {
      // Update event in backend
      const res = await fetch(`https://wedding-event-backend-2.onrender.com/api/events/${editEvent._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm),
      });
      const updated = await res.json();
      setAllEvents(allEvents.map(ev => (ev._id === editEvent._id ? updated : ev)));
    } else {
      // Create new event in backend
      const res = await fetch("https://wedding-event-backend-2.onrender.com/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm),
      });
      if (!res.ok) {
        const errorText = await res.text();
        alert("Error: " + errorText);
        return;
      }
      const newEvent = await res.json();
      setAllEvents([...allEvents, newEvent]);
    }
    setShowEventModal(false);
  };

  useEffect(() => {
    async function fetchEvents() {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("https://wedding-event-backend-2.onrender.com/api/events", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEvents(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch events:", err);
        setEvents([]);
      }
    }
    fetchEvents();
  }, []);

  return (
    <Container className="py-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Users Section */}
      <Card className="p-3 mb-4 shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h4>Users</h4>
          <Button onClick={handleAddUser}>Add User</Button>
        </div>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                 
                  <Button variant="danger" size="sm" onClick={() => handleDeleteUser(u._id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/* Events Section */}
      <Events /> {/* Use the Events component here */}



      {/* User Modal */}
      <Modal show={showUserModal} onHide={() => setShowUserModal(false)}>
        <Modal.Header closeButton><Modal.Title>{editUser ? "Edit User" : "Add User"}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUserSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={userForm.name}
                onChange={e => setUserForm({ ...userForm, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={userForm.email}
                onChange={e => setUserForm({ ...userForm, email: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={userForm.role}
                onChange={e => setUserForm({ ...userForm, role: e.target.value })}
                required
              >
                <option value="planner">Planner</option>
                <option value="vendor">Vendor</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="text"
                value={userForm.password || ""}
                onChange={e => setUserForm({ ...userForm, password: e.target.value })}
                required
              />
            </Form.Group>
            <Button type="submit">{editUser ? "Update" : "Add"}</Button>
          </Form>
        </Modal.Body>
      </Modal>

    </Container>
  );
}
