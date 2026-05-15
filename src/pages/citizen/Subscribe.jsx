import React, { useState } from "react";
import { Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { subscribeToAlerts } from "../../services/alertService";

const animatedBgStyle = {
  minHeight: "100vh",
  padding: "2rem 0",
  background: "linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)",
  backgroundSize: "400% 400%",
  animation: "gradientMove 12s ease infinite",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
};

if (!document.getElementById("gradientMoveKeyframes")) {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.id = "gradientMoveKeyframes";
  styleSheet.innerText = `
    @keyframes gradientMove {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  `;
  document.head.appendChild(styleSheet);
}

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !contact) {
      setError("Please provide both email and contact information.");
      return;
    }

    setLoading(true);

    try {
      const response = await subscribeToAlerts({ email, contact });
      if (response.success) {
        setSuccess(response.message || "Subscription successful!");
        setEmail("");
        setContact("");
      } else {
        setError(response.message || "Subscription failed. Please try again.");
      }
    } catch (err) {
      setError(err.message || "Unable to complete subscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={animatedBgStyle}>
      <Card
        style={{
          width: "100%",
          maxWidth: "640px",
          margin: "2rem",
          padding: "1.5rem",
          borderRadius: "18px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
          background: "rgba(255,255,255,0.96)",
        }}
      >
        <Card.Body>
          <Card.Title as="h2" className="text-center mb-4" style={{ color: "#2575fc", fontWeight: 700 }}>
            Subscribe for Alerts
          </Card.Title>

          <Card.Text className="text-center mb-4">
            Stay informed with the latest waterborne disease alerts. Enter your email and contact details to receive notifications.
          </Card.Text>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="subscribeEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="subscribeContact">
              <Form.Label>Contact number</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your phone number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />
            </Form.Group>

            <div className="d-grid">
              <Button type="submit" variant="primary" size="lg" disabled={loading}>
                {loading ? <Spinner animation="border" size="sm" /> : "Subscribe"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Subscribe;
