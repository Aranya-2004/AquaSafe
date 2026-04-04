import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';

// Animated background style
const animatedBgStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(-45deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)',
  backgroundSize: '400% 400%',
  animation: 'gradientMove 12s ease infinite',
  position: 'relative',
};

// Animated art (simple circles)
const artStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  zIndex: 0,
};

const circleStyle = (size, top, left, color, opacity) => ({
  position: 'absolute',
  width: size,
  height: size,
  borderRadius: '50%',
  background: color,
  top,
  left,
  opacity,
  filter: 'blur(8px)',
  animation: 'floatCircle 8s ease-in-out infinite alternate',
});

const cardStyle = {
  background: 'rgba(255,255,255,0.95)',
  borderRadius: '18px',
  boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
  padding: '2rem',
  minWidth: '320px',
  maxWidth: '420px',
  width: '100%',
  zIndex: 1,
};

const Subscribe = () => {
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Add keyframes for gradient and floating circles
    if (!document.getElementById('gradientMoveKeyframes')) {
      const styleSheet = document.createElement("style");
      styleSheet.type = "text/css";
      styleSheet.id = 'gradientMoveKeyframes';
      styleSheet.innerText = `
        @keyframes gradientMove {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
        @keyframes floatCircle {
          0% {transform: translateY(0);}
          100% {transform: translateY(40px);}
        }
      `;
      document.head.appendChild(styleSheet);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    // Simple validation
    if (!email || !contact) {
      setError('Please enter both email and contact number.');
      return;
    }
    // Email format check
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    // Contact number format check (simple)
    if (!/^\d{10,}$/.test(contact)) {
      setError('Please enter a valid contact number.');
      return;
    }
    setSuccess('Subscribed successfully!');
    setEmail('');
    setContact('');
  };

  return (
    <div style={animatedBgStyle}>
      <div style={artStyle}>
        <div style={circleStyle('120px', '10%', '5%', '#ff9a9e', 0.5)} />
        <div style={circleStyle('80px', '70%', '80%', '#a1c4fd', 0.4)} />
        <div style={circleStyle('60px', '50%', '30%', '#fad0c4', 0.3)} />
        <div style={circleStyle('100px', '80%', '10%', '#c2e9fb', 0.4)} />
      </div>
      <Card style={cardStyle}>
        <Card.Body>
          <Card.Title as="h2" className="mb-4 text-center" style={{ color: '#ff9a9e', fontWeight: 700 }}>
            Subscribe for Updates
          </Card.Title>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formEmail" className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group controlId="formContact" className="mb-3">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control
                type="tel"
                placeholder="Enter contact number"
                value={contact}
                onChange={e => setContact(e.target.value)}
                required
              />
            </Form.Group>
            <Button
              variant="primary"
              type="submit"
              className="w-100"
              style={{
                background: 'linear-gradient(90deg, #ff9a9e 0%, #fad0c4 100%)',
                border: 'none',
                fontWeight: 600,
              }}
            >
              Subscribe
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Subscribe;