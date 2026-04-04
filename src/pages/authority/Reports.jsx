import React, { useEffect } from 'react';
import { Card, Row, Col, Button, Badge } from 'react-bootstrap';

// Animated background style
const animatedBgStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(-45deg, #43cea2, #185a9d, #a1c4fd, #c2e9fb)',
  backgroundSize: '400% 400%',
  animation: 'gradientMove 12s ease infinite',
  padding: '2rem 0',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
};

const reports = [
  {
    title: 'Weekly Risk Report - 15 Sep 2025',
    badge: 'New',
    color: '#43cea2',
  },
  {
    title: 'Monthly Risk Report - Aug 2025',
    badge: 'Archived',
    color: '#185a9d',
  },
];

// Simulated graph data
const predictedCases = [150, 120, 110, 90, 80, 70];
const actualCases = [140, 100, 95, 85, 60, 55];
const weeks = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'];

const maxY = Math.max(...predictedCases, ...actualCases);

const Reports = () => {
  // ✅ useEffect moved here inside component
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
          maxWidth: '900px',
          width: '100%',
        }}
      >
        <Card.Body>
          <Card.Title
            as="h2"
            className="mb-4 text-center"
            style={{ fontWeight: 700, color: '#185a9d', letterSpacing: '1px' }}
          >
            Reports Dashboard
          </Card.Title>

          {/* Reports list */}
          <Row className="mb-4">
            {reports.map((report, idx) => (
              <Col key={idx} xs={12} md={6} className="mb-3">
                <Card
                  style={{
                    borderLeft: `8px solid ${report.color}`,
                    borderRadius: '12px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
                    background: '#fff',
                    height: '100%',
                  }}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span
                        style={{
                          fontWeight: 700,
                          color: report.color,
                          fontSize: '1.1em',
                        }}
                      >
                        {report.title}
                      </span>
                      <Badge
                        bg={idx === 0 ? 'success' : 'secondary'}
                        style={{ fontSize: '0.95em' }}
                      >
                        {report.badge}
                      </Badge>
                    </div>
                    <div className="d-flex gap-2">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        style={{
                          borderRadius: '6px',
                          fontWeight: 600,
                          background: `linear-gradient(90deg, ${report.color} 0%, #fff 100%)`,
                          color: report.color,
                          border: 'none',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                        }}
                      >
                        Download
                      </Button>
                      <Button
                        variant="outline-info"
                        size="sm"
                        style={{
                          borderRadius: '6px',
                          fontWeight: 600,
                          background: `linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%)`,
                          color: '#185a9d',
                          border: 'none',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                        }}
                      >
                        Forward
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Predicted vs Actual chart */}
          <Card
            className="mb-4"
            style={{
              background: 'rgba(245,245,255,0.97)',
              borderRadius: '14px',
              boxShadow: '0 4px 16px rgba(106,17,203,0.10)',
              margin: 'auto',
            }}
          >
            <Card.Body>
              <Card.Title
                as="h4"
                className="mb-3"
                style={{ color: '#43cea2', fontWeight: 700 }}
              >
                Predicted vs. Actual Cases
              </Card.Title>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  height: '180px',
                  gap: '24px',
                  marginTop: '1em',
                  justifyContent: 'center',
                  width: '100%',
                  overflowX: 'auto',
                }}
              >
                {weeks.map((week, idx) => (
                  <div
                    key={week}
                    style={{ textAlign: 'center', width: '60px', minWidth: '60px' }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        height: '140px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <div
                        style={{
                          height: `${(predictedCases[idx] / maxY) * 120}px`,
                          background: '#43cea2',
                          borderRadius: '8px 8px 0 0',
                          marginBottom: '4px',
                          transition: 'height 0.5s',
                          opacity: 0.7,
                          position: 'absolute',
                          bottom: 0,
                          left: '10px',
                          width: '20px',
                          zIndex: 2,
                        }}
                        title="Predicted Cases"
                      />
                      <div
                        style={{
                          height: `${(actualCases[idx] / maxY) * 120}px`,
                          background: '#185a9d',
                          borderRadius: '8px 8px 0 0',
                          marginBottom: '4px',
                          transition: 'height 0.5s',
                          opacity: 0.9,
                          position: 'absolute',
                          bottom: 0,
                          left: '30px',
                          width: '20px',
                          zIndex: 3,
                        }}
                        title="Actual Cases"
                      />
                    </div>
                    <div
                      style={{
                        fontSize: '0.95em',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        marginTop: '8px',
                      }}
                    >
                      {week}
                    </div>
                    <div style={{ fontSize: '0.9em', color: '#43cea2', fontWeight: 600 }}>
                      P: {predictedCases[idx]}
                    </div>
                    <div style={{ fontSize: '0.9em', color: '#185a9d', fontWeight: 600 }}>
                      A: {actualCases[idx]}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 d-flex justify-content-center gap-4">
                <span style={{ color: '#43cea2', fontWeight: 600 }}>Predicted Cases</span>
                <span style={{ color: '#185a9d', fontWeight: 600 }}>Actual Cases</span>
              </div>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Reports;
