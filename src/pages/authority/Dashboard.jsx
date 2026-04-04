import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, ProgressBar } from 'react-bootstrap';

// Simulated region data for heat map
const regions = [
  {
    name: 'Downtown',
    color: '#ff4d4f',
    activeCases: 23,
    waterQuality: 'Poor',
  },
  {
    name: 'Uptown',
    color: '#faad14',
    activeCases: 11,
    waterQuality: 'Moderate',
  },
  {
    name: 'Suburbs',
    color: '#52c41a',
    activeCases: 3,
    waterQuality: 'Good',
  },
  {
    name: 'Industrial Zone',
    color: '#1890ff',
    activeCases: 7,
    waterQuality: 'Moderate',
  },
  {
    name: 'Riverside',
    color: '#eb2f96',
    activeCases: 15,
    waterQuality: 'Poor',
  },
  {
    name: 'East Plains',
    color: '#a259ff',
    activeCases: 18,
    waterQuality: 'Poor',
  },
  {
    name: 'North',
    color: '#2dce98',
    activeCases: 9,
    waterQuality: 'Moderate',
  },
];

// Animated background style
const animatedBgStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)',
  backgroundSize: '400% 400%',
  animation: 'gradientMove 12s ease infinite',
  padding: '2rem 0',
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
    @keyframes pulseBox {
      0% {box-shadow: 0 0 0 0 rgba(0,0,0,0.12);}
      50% {box-shadow: 0 0 24px 8px rgba(0,0,0,0.18);}
      100% {box-shadow: 0 0 0 0 rgba(0,0,0,0.12);}
    }
  `;
  document.head.appendChild(styleSheet);
}

// Simulated AI insight data
const aiRiskFactors = [
  "Recent rainfall spike (+35%)",
  "Poor water quality in East Plains",
  "Past outbreak history (North)"
];

// Simulated graph data
const graphData = [
  { label: "Downtown", value: 23, color: "#ff4d4f" },
  { label: "East Plains", value: 18, color: "#a259ff" },
  { label: "Riverside", value: 15, color: "#eb2f96" },
  { label: "Uptown", value: 11, color: "#faad14" },
  { label: "North", value: 9, color: "#2dce98" },
];

const Dashboard = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);

  return (
    <div style={animatedBgStyle}>
      <Card
        style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '18px',
          boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
          padding: '2rem',
          maxWidth: '1100px',
          margin: 'auto',
        }}
      >
        <Card.Body>
          <Card.Title as="h2" className="mb-4 text-primary text-center" style={{ fontWeight: 700 }}>
            Interactive Health Risk Heat Map
          </Card.Title>
          <Row className="mb-4" style={{ justifyContent: 'center' }}>
            {regions.map(region => (
              <Col key={region.name} xs={12} sm={6} md={4} lg={3} className="mb-3 d-flex justify-content-center">
                <Button
                  onClick={() => setSelectedRegion(region)}
                  style={{
                    background: region.color,
                    border: 'none',
                    borderRadius: '14px',
                    width: '170px',
                    height: '120px',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '1.1em',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
                    animation: 'pulseBox 2.5s infinite',
                    transition: 'transform 0.2s',
                    transform: selectedRegion?.name === region.name ? 'scale(1.05)' : 'scale(1)',
                  }}
                  className="d-flex flex-column align-items-center justify-content-center"
                >
                  <span style={{ fontSize: '1.2em', marginBottom: '0.5em' }}>{region.name}</span>
                  <span style={{ fontSize: '2em', fontWeight: 700 }}>{region.activeCases}</span>
                  <span style={{ fontSize: '0.95em', marginTop: '0.5em' }}>
                    {region.waterQuality} Water
                  </span>
                </Button>
              </Col>
            ))}
          </Row>
          {selectedRegion && (
            <Card className="mb-4" style={{
              borderLeft: `8px solid ${selectedRegion.color}`,
              borderRadius: '12px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
              background: '#fff',
              maxWidth: '500px',
              margin: 'auto',
            }}>
              <Card.Body>
                <Card.Title style={{ color: selectedRegion.color, fontWeight: 700 }}>
                  {selectedRegion.name} Details
                </Card.Title>
                <Card.Text>
                  <strong>Active Cases:</strong> {selectedRegion.activeCases}
                </Card.Text>
                <Card.Text>
                  <strong>Water Quality:</strong> {selectedRegion.waterQuality}
                </Card.Text>
              </Card.Body>
            </Card>
          )}
          <Card className="mb-4" style={{
            background: 'rgba(245,245,255,0.97)',
            borderRadius: '14px',
            boxShadow: '0 4px 16px rgba(106,17,203,0.10)',
            maxWidth: '700px',
            margin: 'auto',
          }}>
            <Card.Body>
              <Card.Title as="h4" className="mb-3" style={{ color: '#6a11cb', fontWeight: 700 }}>
                AI Insight
              </Card.Title>
              <div className="mb-3">
                <strong>Simulated Outbreak Graph:</strong>
                <div style={{ display: 'flex', alignItems: 'flex-end', height: '120px', gap: '18px', marginTop: '1em' }}>
                  {graphData.map(bar => (
                    <div key={bar.label} style={{ textAlign: 'center', width: '60px' }}>
                      <div
                        style={{
                          height: `${bar.value * 4}px`,
                          background: bar.color,
                          borderRadius: '8px 8px 0 0',
                          marginBottom: '6px',
                          transition: 'height 0.5s',
                        }}
                      />
                      <div style={{ fontSize: '0.95em', fontWeight: 600 }}>{bar.label}</div>
                      <div style={{ fontSize: '0.9em', color: '#888' }}>{bar.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <strong>Top Risk Factors:</strong>
                <ul style={{ marginTop: '0.5em', paddingLeft: '1.2em' }}>
                  {aiRiskFactors.map((factor, idx) => (
                    <li key={idx} style={{ fontWeight: 500 }}>{factor}</li>
                  ))}
                </ul>
              </div>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Dashboard;