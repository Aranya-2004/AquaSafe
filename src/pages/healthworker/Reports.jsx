import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Badge, Modal, Form } from 'react-bootstrap';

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

const initialReports = [
  {
    title: 'Weekly Risk Report - 15 Sep 2025',
    badge: 'New',
    color: '#43cea2',
    pulse: true,
    details: 'Covers weekly analysis of waterborne diseases in 3 districts.',
  },
  {
    title: 'Monthly Risk Report - Aug 2025',
    badge: 'Archived',
    color: '#185a9d',
    pulse: false,
    details: 'Summarizes cases from Aug 2025 with predictive modeling insights.',
  },
];

// Simulated graph data
const predictedCases = [150, 120, 110, 90, 80, 70];
const actualCases = [140, 100, 95, 85, 60, 55];
const weeks = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'];

const maxY = Math.max(...predictedCases, ...actualCases);

const Reports = () => {
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({});
  const [animatedHeights, setAnimatedHeights] = useState(Array(weeks.length).fill(0));

  // ✅ Move keyframes injection inside useEffect in the component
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
        @keyframes pulseReport {
          0% {box-shadow: 0 0 0 0 rgba(67,206,162,0.12);}
          50% {box-shadow: 0 0 24px 8px rgba(67,206,162,0.18);}
          100% {box-shadow: 0 0 0 0 rgba(67,206,162,0.12);}
        }
      `;
      document.head.appendChild(styleSheet);
    }
  }, []);

  // Animate bar chart
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedHeights(
        predictedCases.map((_, i) => ({
          predicted: (predictedCases[i] / maxY) * 120,
          actual: (actualCases[i] / maxY) * 120,
        }))
      );
    }, 300);
    return () => clearTimeout(timeout);
  }, []);

  const handleDownload = (report) => {
    const blob = new Blob([`${report.title}\n\n${report.details}`], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `${report.title}.txt`;
    link.click();
  };

  const handleForward = (report) => {
    setModalContent({ type: 'forward', title: report.title });
    setShowModal(true);
  };

  const handleDetails = (report) => {
    setModalContent({ type: 'details', ...report });
    setShowModal(true);
  };

  const filteredReports =
    filter === 'All' ? initialReports : initialReports.filter((r) => r.badge === filter);

  return (
    <div style={animatedBgStyle}>
      <Card
        style={{
          background: 'rgba(255,255,255,0.97)',
          borderRadius: '18px',
          boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
          padding: '2rem',
          maxWidth: '950px',
          width: '100%',
        }}
      >
        <Card.Body>
          <Card.Title as="h2" className="mb-4 text-center" style={{ fontWeight: 700, color: '#185a9d' }}>
            Reports Dashboard
          </Card.Title>

          {/* Filter */}
          <div className="mb-4 d-flex justify-content-end">
            <Form.Select
              style={{ maxWidth: '200px' }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>New</option>
              <option>Archived</option>
            </Form.Select>
          </div>

          {/* Reports List */}
          <Row className="mb-4">
            {filteredReports.map((report, idx) => (
              <Col key={idx} xs={12} md={6} className="mb-3">
                <Card
                  style={{
                    borderLeft: `8px solid ${report.color}`,
                    borderRadius: '12px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
                    background: '#fff',
                    height: '100%',
                    animation: report.pulse ? 'pulseReport 2s infinite' : 'none',
                  }}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span
                        style={{
                          fontWeight: 700,
                          color: report.color,
                          fontSize: '1.1em',
                          cursor: 'pointer',
                        }}
                        onClick={() => handleDetails(report)}
                      >
                        {report.title}
                      </span>
                      <Badge bg={report.badge === 'New' ? 'success' : 'secondary'}>
                        {report.badge}
                      </Badge>
                    </div>
                    <div className="d-flex gap-2">
                      <Button size="sm" variant="outline-primary" onClick={() => handleDownload(report)}>
                        Download
                      </Button>
                      <Button size="sm" variant="outline-info" onClick={() => handleForward(report)}>
                        Forward
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Graph */}
          <Card
            style={{
              background: 'rgba(245,245,255,0.97)',
              borderRadius: '14px',
              boxShadow: '0 4px 16px rgba(106,17,203,0.10)',
              margin: 'auto',
            }}
          >
            <Card.Body>
              <Card.Title as="h4" className="mb-3" style={{ color: '#43cea2', fontWeight: 700 }}>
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
                  <div key={week} style={{ textAlign: 'center', width: '60px', minWidth: '60px' }}>
                    <div style={{ position: 'relative', height: '140px' }}>
                      <div
                        style={{
                          height: `${animatedHeights[idx]?.predicted || 0}px`,
                          background: '#43cea2',
                          borderRadius: '8px 8px 0 0',
                          position: 'absolute',
                          bottom: 0,
                          left: '10px',
                          width: '20px',
                          transition: 'height 1s ease',
                          opacity: 0.7,
                        }}
                        title="Predicted Cases"
                      />
                      <div
                        style={{
                          height: `${animatedHeights[idx]?.actual || 0}px`,
                          background: '#185a9d',
                          borderRadius: '8px 8px 0 0',
                          position: 'absolute',
                          bottom: 0,
                          left: '35px',
                          width: '20px',
                          transition: 'height 1s ease',
                          opacity: 0.9,
                        }}
                        title="Actual Cases"
                      />
                    </div>
                    <div style={{ fontSize: '0.95em', fontWeight: 600, marginTop: '8px' }}>{week}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 d-flex justify-content-center gap-4">
                <span style={{ color: '#43cea2', fontWeight: 600 }}>Predicted</span>
                <span style={{ color: '#185a9d', fontWeight: 600 }}>Actual</span>
              </div>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {modalContent.type === 'forward' ? 'Forward Report' : modalContent.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {modalContent.type === 'forward' ? (
            <>
              <p>
                Share <strong>{modalContent.title}</strong> via:
              </p>
              <div className="d-flex gap-2">
                <Button variant="success">WhatsApp</Button>
                <Button variant="primary">Email</Button>
                <Button variant="secondary">Copy Link</Button>
              </div>
            </>
          ) : (
            <p>{modalContent.details}</p>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Reports;
