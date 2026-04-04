import React, { useEffect } from 'react';
import { Card, Row, Col, Button, Badge } from 'react-bootstrap';

const alerts = [
  {
    priority: 'High',
    disease: 'Cholera Outbreak',
    region: 'North District',
    status: 'new',
    color: '#ff4d4f',
  },
  {
    priority: 'Medium',
    disease: 'Typhoid Cluster',
    region: 'East Plains',
    status: 'new',
    color: '#faad14',
  },
  {
    priority: 'Low',
    disease: 'Increased Diarrhea Cases',
    region: 'West Valley',
    status: 'seen',
    color: '#52c41a',
  },
];

// Animated background style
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
  // Add keyframes for gradient + alert pulse
  useEffect(() => {
    if (!document.getElementById('gradientMoveKeyframes')) {
      const styleSheet = document.createElement('style');
      styleSheet.type = 'text/css';
      styleSheet.id = 'gradientMoveKeyframes';
      styleSheet.innerText = `
        @keyframes gradientMove {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
        @keyframes pulseAlert {
          0% {box-shadow: 0 0 0 0 rgba(0,0,0,0.12);}
          50% {box-shadow: 0 0 24px 8px rgba(0,0,0,0.18);}
          100% {box-shadow: 0 0 0 0 rgba(0,0,0,0.12);}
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

          {/* Filters Row */}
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

          {/* Alerts List */}
          {alerts.map((alert, idx) => (
            <Card
              key={idx}
              className="mb-4"
              style={{
                borderLeft: `8px solid ${alert.color}`,
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
                background: '#fff',
                animation: alert.status === 'new' ? 'pulseAlert 2s infinite' : 'none',
                transition: 'transform 0.2s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span style={{ fontWeight: 700, color: alert.color, fontSize: '1.1em' }}>
                    {alert.priority} Priority: {alert.disease}
                  </span>
                  <Badge
                    bg={alert.status === 'new' ? 'danger' : 'success'}
                    style={{ fontSize: '0.95em' }}
                  >
                    {alert.status === 'new' ? 'New' : 'Seen'}
                  </Badge>
                </div>
                <Card.Text>
                  <strong>{alert.region}</strong> – Status:{' '}
                  <span style={{ fontWeight: 600 }}>{alert.status}</span>
                </Card.Text>
                <Button
                  variant="outline-primary"
                  size="sm"
                  style={{
                    borderRadius: '6px',
                    fontWeight: 600,
                    marginTop: '0.5em',
                    background: `linear-gradient(90deg, ${alert.color} 0%, #fff 100%)`,
                    color: alert.status === 'new' ? '#fff' : alert.color,
                    border: 'none',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                  }}
                >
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
