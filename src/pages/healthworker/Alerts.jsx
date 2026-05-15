import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { getAlerts } from '../../services/alertService';

const animatedBgStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(-45deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)',
  backgroundSize: '400% 400%',
  animation: 'gradientMove 12s ease infinite',
  padding: '2rem 0',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
};

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const data = await getAlerts();
      setAlerts(data || []);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch alerts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const existingStyle = document.getElementById('gradientMoveKeyframes');
    if (!existingStyle) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'gradientMoveKeyframes';
      styleSheet.innerHTML = `
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulseAlert {
          0% { box-shadow: 0 0 0 0 rgba(0,0,0,0.12); }
          50% { box-shadow: 0 0 24px 8px rgba(0,0,0,0.18); }
          100% { box-shadow: 0 0 0 0 rgba(0,0,0,0.12); }
        }
      `;
      document.head.appendChild(styleSheet);
    }
  }, []);

  return (
    <div style={animatedBgStyle}>
      <Card
        style={{
          background: 'rgba(255,255,255,0.97)',
          borderRadius: '18px',
          boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
          padding: '2rem',
          maxWidth: '700px',
          width: '100%',
        }}
      >
        <Card.Body>
          <Card.Title
            as="h2"
            className="mb-4 text-center"
            style={{ fontWeight: 700, color: '#ff4d4f', letterSpacing: '1px' }}
          >
            Notifications Center
          </Card.Title>

          <Row className="mb-3">
            <Col xs={4} className="text-center">
              <Badge bg="primary" style={{ fontSize: '1em', padding: '0.5em 1em' }}>
                All States
              </Badge>
            </Col>
            <Col xs={4} className="text-center">
              <Badge bg="info" style={{ fontSize: '1em', padding: '0.5em 1em' }}>
                All Diseases
              </Badge>
            </Col>
            <Col xs={4} className="text-center">
              <Badge bg="warning" style={{ fontSize: '1em', padding: '0.5em 1em', color: '#fff' }}>
                All Severities
              </Badge>
            </Col>
          </Row>

          {loading && (
            <div className="text-center">
              <Spinner animation="border" />
            </div>
          )}

          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {!loading && !error && alerts.length === 0 && (
            <Alert variant="secondary">
              No alerts available
            </Alert>
          )}

          {!loading &&
            alerts.map((alert, idx) => (
              <Card
                key={idx}
                className="mb-4"
                style={{
                  borderLeft: `8px solid ${alert.color || '#0d6efd'}`,
                  borderRadius: '12px',
                  animation: alert.status === 'new' ? 'pulseAlert 2s infinite' : 'none',
                }}
              >
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <span style={{ fontWeight: 700, color: alert.color || '#000' }}>
                      {alert.priority} Priority: {alert.disease}
                    </span>
                    <Badge bg={alert.status === 'new' ? 'danger' : 'success'} style={{ textTransform: 'capitalize' }}>
                      {alert.status}
                    </Badge>
                  </div>

                  <Card.Text className="mt-2">
                    <strong>{alert.region}</strong>
                  </Card.Text>

                  {alert.body && <Card.Text>{alert.body}</Card.Text>}

                  <Button variant="outline-primary" size="sm">
                    View & Act
                  </Button>
                </Card.Body>
              </Card>
            ))}
        </Card.Body>
      </Card>
    </div>
  );
};

export default Alerts;
