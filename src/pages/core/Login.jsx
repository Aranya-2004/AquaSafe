import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/role-detect');
    } catch (err) {
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(-45deg, #6a11cb, #2575fc, #ff6a00, #ff3cac)",
        backgroundSize: "400% 400%",
        animation: "gradientMove 15s ease infinite",
      }}
    >
      <Container fluid>
        <Row className="justify-content-center align-items-center min-vh-100">
          {/* Left Image / Illustration */}
          <Col md={6} className="d-none d-md-flex justify-content-center align-items-center">
            <div className="text-center text-white px-4">
              <h1 className="display-4 fw-bold">Welcome Back!</h1>
              <p className="lead">Login to access your dashboard and manage your workflow efficiently.</p>
            </div>
          </Col>

          {/* Right Login Form */}
          <Col xs={12} md={5}>
            <Form onSubmit={handleSubmit} className="p-4 shadow-lg rounded bg-white">
              <h2 className="mb-4 text-center fw-bold">Login</h2>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form.Group controlId="email" className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group controlId="password" className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <Form.Check type="checkbox" label="Remember Me" />
                <Button variant="link" className="p-0">Forgot Password?</Button>
              </div>

              <Button
                variant="primary"
                type="submit"
                className="w-100 fw-bold"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </Button>

              <div className="text-center mt-3">
                <small className="text-muted">Don't have an account? <Button variant="link" className="p-0" onClick={() => navigate("/register")}>Sign Up</Button></small>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>

      {/* Local CSS */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          input:focus, button:focus {
            box-shadow: 0 0 8px rgba(37,117,252,0.6);
            outline: none;
          }

          button:hover {
            transform: translateY(-2px);
            transition: transform 0.2s ease;
          }

          @media (max-width: 767px) {
            .display-4 { font-size: 2rem; }
            .lead { font-size: 1rem; }
          }
        `}
      </style>
    </div>
  );
};

export default Login;
