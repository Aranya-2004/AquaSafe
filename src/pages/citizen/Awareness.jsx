import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Alert, Spinner, Badge } from 'react-bootstrap';
import { getPublicCases } from "../../services/caseService";

const getSeverityColor = (severity) => {
  switch (severity?.toLowerCase()) {
    case 'critical': return '#ff4d4f';
    case 'high': return '#faad14';
    case 'medium': return '#1890ff';
    case 'low': return '#52c41a';
    default: return '#6c757d';
  }
};

const Awareness = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCases = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPublicCases();
      setCases(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load health awareness information. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, []);

  // Group cases by region
  const casesByRegion = cases.reduce((acc, caseItem) => {
    const region = caseItem.location?.region || "Other Regions";
    if (!acc[region]) acc[region] = [];
    acc[region].push(caseItem);
    return acc;
  }, {});

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spinner animation="border" variant="light" />
        <span className="ms-3 text-white fs-5">Loading Disease Cases Data...</span>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)',
      backgroundSize: '400% 400%',
      animation: 'gradientMove 12s ease infinite',
      padding: '2rem 1rem',
    }}>
      <style>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <Card style={{
        background: 'rgba(255,255,255,0.96)',
        borderRadius: '18px',
        boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
        maxWidth: '1200px',
        margin: 'auto',
        padding: '2rem',
      }}>
        <Card.Body>
          <Card.Title as="h2" className="mb-4 text-center fw-bold text-primary">
            📊 Waterborne Disease Cases - Regional Overview
          </Card.Title>

          {error && <Alert variant="danger">{error}</Alert>}

          {cases.length === 0 ? (
            <Alert variant="info" className="text-center fs-5 py-4">
              No disease cases recorded in the database.
            </Alert>
          ) : (
            Object.entries(casesByRegion).map(([region, regionCases]) => (
              <div key={region} className="mb-5">
                <h4 className="text-center mb-4" style={{ color: '#2575fc', fontWeight: 700 }}>
                  {region} - {regionCases.length} Cases
                </h4>

                <Row>
                  {regionCases.slice(0, 6).map((caseItem) => {
                    const severityColor = getSeverityColor(caseItem.severity);

                    return (
                      <Col key={caseItem._id || Math.random()} xs={12} md={6} lg={4} className="mb-4">
                        <Card className="h-100" style={{
                          borderLeft: `8px solid ${severityColor}`,
                          borderRadius: '12px',
                          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                        }}>
                          <Card.Body>
                            <div className="d-flex justify-content-between align-items-start mb-3">
                              <Card.Title style={{ color: severityColor, fontWeight: 700 }}>
                                {caseItem.disease || 'Unknown Disease'}
                              </Card.Title>
                              <Badge 
                                bg="none" 
                                style={{ 
                                  backgroundColor: severityColor + '20', 
                                  color: severityColor,
                                  fontWeight: 600 
                                }}
                              >
                                {caseItem.severity?.toUpperCase()}
                              </Badge>
                            </div>

                            <Card.Text className="text-muted mb-3">
                              <strong>Location:</strong> {caseItem.location?.region || 'Unknown'}, {caseItem.location?.district || 'N/A'}
                            </Card.Text>

                            <Card.Text>
                              <strong>Affected Count:</strong> {caseItem.affectedCount || 0} cases
                            </Card.Text>

                            <Card.Text>
                              <strong>Status:</strong> {caseItem.status?.toUpperCase() || 'UNKNOWN'}
                            </Card.Text>

                            {caseItem.description && (
                              <Card.Text className="text-muted mb-3">
                                <strong>Details:</strong> {caseItem.description}
                              </Card.Text>
                            )}

                            <small className="text-muted">
                              Reported: {new Date(caseItem.createdAt).toLocaleDateString()}
                            </small>
                          </Card.Body>
                        </Card>
                      </Col>
                    );
                  })}
                </Row>
              </div>
            ))
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default Awareness;