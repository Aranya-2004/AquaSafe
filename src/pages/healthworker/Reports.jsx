import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Card,
  Row,
  Col,
  Button,
  Badge,
  Modal,
  Form,
  Spinner,
  Alert,
} from 'react-bootstrap';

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

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [graphData, setGraphData] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filter, setFilter] = useState('All');

  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({});

  const [animatedHeights, setAnimatedHeights] = useState([]);

  // Inject animation CSS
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

  // Fetch reports from backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);

        const user = JSON.parse(localStorage.getItem('aquasafe_user'));

        const token = user?.token;

        const res = await axios.get(
          'http://localhost:5000/api/reports',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setReports(res.data.reports || []);
        setGraphData(res.data.graphData || []);
      } catch (err) {
        console.error(err);

        setError(
          err.response?.data?.message ||
            'Failed to load reports'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Animate graph
  useEffect(() => {
    if (graphData.length > 0) {
      const maxY = Math.max(
        ...graphData.map((g) => g.predicted),
        ...graphData.map((g) => g.actual)
      );

      setTimeout(() => {
        setAnimatedHeights(
          graphData.map((item) => ({
            predicted:
              (item.predicted / maxY) * 120,

            actual:
              (item.actual / maxY) * 120,
          }))
        );
      }, 300);
    }
  }, [graphData]);

  const filteredReports =
    filter === 'All'
      ? reports
      : reports.filter(
          (report) => report.status === filter
        );

  const handleDetails = (report) => {
    setModalContent(report);
    setShowModal(true);
  };

  const handleDownload = (report) => {
    const blob = new Blob(
      [
        `${report.title}\n\n${report.details}`,
      ],
      {
        type: 'text/plain',
      }
    );

    const link = document.createElement('a');

    link.href =
      window.URL.createObjectURL(blob);

    link.download = `${report.title}.txt`;

    link.click();
  };

  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div style={animatedBgStyle}>
      <Card
        style={{
          background:
            'rgba(255,255,255,0.97)',
          borderRadius: '18px',
          boxShadow:
            '0 8px 32px rgba(106,17,203,0.15)',
          padding: '2rem',
          maxWidth: '950px',
          width: '100%',
        }}
      >
        <Card.Body>

          <Card.Title
            as="h2"
            className="mb-4 text-center"
            style={{
              fontWeight: 700,
              color: '#185a9d',
            }}
          >
            Reports Dashboard
          </Card.Title>

          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {/* Filter */}
          <div className="mb-4 d-flex justify-content-end">
            <Form.Select
              style={{ maxWidth: '200px' }}
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
            >
              <option>All</option>
              <option>New</option>
              <option>Archived</option>
            </Form.Select>
          </div>

          {/* Reports */}
          <Row className="mb-4">
            {filteredReports.map((report) => (
              <Col
                key={report._id}
                xs={12}
                md={6}
                className="mb-3"
              >
                <Card
                  style={{
                    borderLeft: `8px solid ${
                      report.status === 'New'
                        ? '#43cea2'
                        : '#185a9d'
                    }`,
                    borderRadius: '12px',
                    background: '#fff',
                    animation:
                      report.status === 'New'
                        ? 'pulseReport 2s infinite'
                        : 'none',
                  }}
                >
                  <Card.Body>

                    <div className="d-flex justify-content-between align-items-center mb-2">

                      <span
                        style={{
                          fontWeight: 700,
                          cursor: 'pointer',
                          color:
                            report.status === 'New'
                              ? '#43cea2'
                              : '#185a9d',
                        }}
                        onClick={() =>
                          handleDetails(report)
                        }
                      >
                        {report.title}
                      </span>

                      <Badge
                        bg={
                          report.status === 'New'
                            ? 'success'
                            : 'secondary'
                        }
                      >
                        {report.status}
                      </Badge>

                    </div>

                    <div className="d-flex gap-2">

                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() =>
                          handleDownload(report)
                        }
                      >
                        Download
                      </Button>

                      <Button
                        size="sm"
                        variant="outline-info"
                        onClick={() =>
                          handleDetails(report)
                        }
                      >
                        View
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
              background:
                'rgba(245,245,255,0.97)',
              borderRadius: '14px',
            }}
          >
            <Card.Body>

              <Card.Title
                as="h4"
                className="mb-3"
                style={{
                  color: '#43cea2',
                  fontWeight: 700,
                }}
              >
                Predicted vs Actual Cases
              </Card.Title>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  height: '180px',
                  gap: '24px',
                  justifyContent: 'center',
                }}
              >

                {graphData.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      textAlign: 'center',
                      width: '60px',
                    }}
                  >

                    <div
                      style={{
                        position: 'relative',
                        height: '140px',
                      }}
                    >

                      {/* Predicted */}
                      <div
                        style={{
                          height: `${
                            animatedHeights[idx]
                              ?.predicted || 0
                          }px`,
                          background: '#43cea2',
                          width: '20px',
                          position: 'absolute',
                          bottom: 0,
                          left: '10px',
                          borderRadius:
                            '8px 8px 0 0',
                          transition:
                            'height 1s ease',
                        }}
                      />

                      {/* Actual */}
                      <div
                        style={{
                          height: `${
                            animatedHeights[idx]
                              ?.actual || 0
                          }px`,
                          background: '#185a9d',
                          width: '20px',
                          position: 'absolute',
                          bottom: 0,
                          left: '35px',
                          borderRadius:
                            '8px 8px 0 0',
                          transition:
                            'height 1s ease',
                        }}
                      />

                    </div>

                    <div
                      style={{
                        marginTop: '8px',
                        fontWeight: 600,
                      }}
                    >
                      {item.week}
                    </div>

                  </div>
                ))}

              </div>

            </Card.Body>
          </Card>

        </Card.Body>
      </Card>

      {/* Modal */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {modalContent.title}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>{modalContent.details}</p>

          <p>
            <strong>Status:</strong>{' '}
            {modalContent.status}
          </p>

          <p>
            <strong>Created:</strong>{' '}
            {new Date(
              modalContent.createdAt
            ).toLocaleDateString()}
          </p>
        </Modal.Body>
      </Modal>

    </div>
  );
};

export default Reports;