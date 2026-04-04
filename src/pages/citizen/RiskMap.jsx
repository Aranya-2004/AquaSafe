import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

// Example data for each area
const areaData = [
  {
    name: 'Downtown',
    color: '#ff4d4f', // High risk - red
    waterDiseaseCount: 23,
    waterQuality: 'Poor',
    protocols: [
      'Boil water before drinking',
      'Avoid street food',
      'Wash hands frequently',
      'Report symptoms to health center',
    ],
  },
  {
    name: 'Uptown',
    color: '#faad14', // Medium risk - orange
    waterDiseaseCount: 11,
    waterQuality: 'Moderate',
    protocols: [
      'Use filtered water',
      'Maintain hygiene',
      'Monitor local health advisories',
    ],
  },
  {
    name: 'Suburbs',
    color: '#52c41a', // Low risk - green
    waterDiseaseCount: 3,
    waterQuality: 'Good',
    protocols: [
      'Continue regular hygiene',
      'Stay informed',
    ],
  },
  {
    name: 'Industrial Zone',
    color: '#1890ff', // Info - blue
    waterDiseaseCount: 7,
    waterQuality: 'Moderate',
    protocols: [
      'Use bottled water',
      'Avoid industrial runoff',
      'Report pollution',
    ],
  },
  {
    name: 'Riverside',
    color: '#eb2f96', // Alert - pink
    waterDiseaseCount: 15,
    waterQuality: 'Poor',
    protocols: [
      'Avoid river water',
      'Use disinfectants',
      'Seek medical help if sick',
    ],
  },
];

// Animated background style
const animatedBgStyle = {
  minHeight: '100vh',
  padding: '2rem 0',
  background: 'linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)',
  backgroundSize: '400% 400%',
  animation: 'gradientMove 12s ease infinite',
};

// Add keyframes for gradient animation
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

const RiskMap = () => (
  <div style={animatedBgStyle}>
    <Card
      style={{
        background: 'rgba(255,255,255,0.95)',
        borderRadius: '18px',
        boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
        padding: '2rem',
        maxWidth: '900px',
        margin: 'auto',
      }}
    >
      <Card.Body>
        <Card.Title as="h2" className="mb-4 text-primary text-center">
          Risk Map: Waterborne Disease Outbreaks
        </Card.Title>
        <Row>
          {areaData.map(area => (
            <Col key={area.name} xs={12} md={6} lg={4} className="mb-4">
              <Card
                style={{
                  borderLeft: `8px solid ${area.color}`,
                  borderRadius: '12px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
                  background: '#fff',
                  height: '100%',
                }}
              >
                <Card.Body>
                  <Card.Title style={{ color: area.color, fontWeight: 700 }}>
                    {area.name}
                  </Card.Title>
                  <Card.Text>
                    <strong>Waterborne Disease Burnout:</strong>{' '}
                    <span style={{ color: area.color, fontWeight: 600 }}>
                      {area.waterDiseaseCount}
                    </span>
                  </Card.Text>
                  <Card.Text>
                    <strong>Water Quality:</strong> {area.waterQuality}
                  </Card.Text>
                  <Card.Text>
                    <strong>Safety Protocols:</strong>
                    <ul style={{ paddingLeft: '1.2em', marginBottom: 0 }}>
                      {area.protocols.map((protocol, idx) => (
                        <li key={idx}>{protocol}</li>
                      ))}
                    </ul>
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  </div>
);

export default RiskMap;
