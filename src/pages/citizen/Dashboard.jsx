import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Nav } from 'react-bootstrap';
import RiskMap from './RiskMap';
import Awareness from './Awareness';
import Subscribe from './Subscribe';

// Animated background style
const animatedBgStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)',
  backgroundSize: '400% 400%',
  animation: 'gradientMove 12s ease infinite',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'flex-start',
  padding: '0',
};

// Add keyframes for gradient animation
useEffect(() => {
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
    `;
    document.head.appendChild(styleSheet);
  }
}, []);

const Dashboard = () => {
  const [active, setActive] = useState('riskmap');

  let content;
  let headerTitle;
  let headerColor;
  if (active === 'riskmap') {
    content = <RiskMap />;
    headerTitle = 'Risk Map';
    headerColor = '#ff4d4f';
  } else if (active === 'awareness') {
    content = <Awareness />;
    headerTitle = 'Awareness';
    headerColor = '#faad14';
  } else if (active === 'subscribe') {
    content = <Subscribe />;
    headerTitle = 'Subscribe';
    headerColor = '#43cea2';
  }

  return (
    <div style={animatedBgStyle}>
      <Row style={{ width: '100%', minHeight: '100vh', margin: 0 }}>
        <Col xs={12} md={3} lg={2} style={{ padding: 0 }}>
          <Nav
            className="flex-column py-4"
            style={{
              background: 'rgba(255,255,255,0.85)',
              minHeight: '100vh',
              boxShadow: '2px 0 12px rgba(0,0,0,0.07)',
            }}
          >
            <Nav.Link
              active={active === 'riskmap'}
              onClick={() => setActive('riskmap')}
              style={{
                fontWeight: 600,
                color: active === 'riskmap' ? '#fff' : '#6a11cb',
                background: active === 'riskmap' ? '#ff4d4f' : 'transparent',
                borderRadius: '8px',
                marginBottom: '8px',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              Risk Map
            </Nav.Link>
            <Nav.Link
              active={active === 'awareness'}
              onClick={() => setActive('awareness')}
              style={{
                fontWeight: 600,
                color: active === 'awareness' ? '#fff' : '#2575fc',
                background: active === 'awareness' ? '#faad14' : 'transparent',
                borderRadius: '8px',
                marginBottom: '8px',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              Awareness
            </Nav.Link>
            <Nav.Link
              active={active === 'subscribe'}
              onClick={() => setActive('subscribe')}
              style={{
                fontWeight: 600,
                color: active === 'subscribe' ? '#fff' : '#43cea2',
                background: active === 'subscribe' ? '#43cea2' : 'transparent',
                borderRadius: '8px',
                marginBottom: '8px',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              Subscribe
            </Nav.Link>
          </Nav>
        </Col>
        <Col xs={12} md={9} lg={10} className="d-flex flex-column align-items-center justify-content-start" style={{ minHeight: '100vh', paddingTop: '2rem' }}>
          <Card
            style={{
              width: '100%',
              maxWidth: '900px',
              marginBottom: '2rem',
              background: 'rgba(255,255,255,0.95)',
              borderRadius: '18px',
              boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
              borderLeft: `10px solid ${headerColor}`,
            }}
          >
            <Card.Body>
              <Card.Title
                as="h1"
                className="mb-0 text-center"
                style={{
                  color: headerColor,
                  fontWeight: 700,
                  fontSize: '2rem',
                  letterSpacing: '1px',
                  textShadow: '0 2px 8px rgba(0,0,0,0.08)',
                }}
              >
                {headerTitle}
              </Card.Title>
            </Card.Body>
          </Card>
          <div style={{ width: '100%' }}>{content}</div>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;