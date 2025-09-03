import { Card, Button } from "react-bootstrap";

export default function EventCard({ title, description, date, budget, status, onEdit, onDelete, onStatusUpdate, showStatusActions }) {
  // Format the date to a readable string
  const formattedDate = date ? new Date(date).toLocaleDateString() : "";

  return (
    <Card className="mb-3 shadow-sm border-0 h-100" style={{ background: "#ffffff", borderRadius: "15px" }}>
      <Card.Body>
        <Card.Title style={{ fontFamily: "Great Vibes", color: "#b76e79" }}>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text><strong>Budget:</strong> ₹{budget}</Card.Text>
        <small className="text-muted">{formattedDate}</small>
        <div className="mt-2">
          <Button style={{ background: "#b76e79", border: "none", marginRight: "8px" }} onClick={onEdit}>Edit</Button>
          <Button variant="outline-danger" onClick={onDelete}>Delete</Button>
        </div>
        <div className="mt-2">
          <strong>Status:</strong> {status}
        </div>
    
      </Card.Body>
    </Card>
  );
}
