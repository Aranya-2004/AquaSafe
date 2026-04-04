import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Alert, ListGroup, Badge } from 'react-bootstrap';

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

// Initial history
const uploadHistory = [
  { name: 'Report_09_12_2025.pdf', status: 'Success' },
  { name: 'Cases_Data_09_11_2025.csv', status: 'Success' },
];

const SubmitReport = () => {
  const [cases, setCases] = useState('');
  const [file, setFile] = useState(null);
  const [file2, setFile2] = useState(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState(uploadHistory);

  // Gradient animation keyframes (runs once on mount)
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

  const handleSubmit = (e, which) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (which === 1) {
      if (!cases) {
        setError('⚠️ Please enter the number of cases.');
        return;
      }
      if (!file) {
        setError('⚠️ Please upload a water sample report.');
        return;
      }
      setSuccess('✅ Report submitted successfully!');
      setHistory([{ name: file.name, status: 'Success' }, ...history]);
      setCases('');
      setFile(null);
    } else {
      if (!file2) {
        setError('⚠️ Please upload a water sample report.');
        return;
      }
      setSuccess('✅ Report submitted successfully!');
      setHistory([{ name: file2.name, status: 'Success' }, ...history]);
      setFile2(null);
    }
  };

  return (
    <div style={animatedBgStyle}>
      <Card
        style={{
          background: 'rgba(255,255,255,0.97)',
          borderRadius: '18px',
          boxShadow: '0 8px 32px rgba(106,17,203,0.15)',
          padding: '2rem',
          maxWidth: '600px',
          width: '100%',
        }}
      >
        <Card.Body>
          <Card.Title
            as="h2"
            className="mb-4 text-center"
            style={{ fontWeight: 700, color: '#185a9d', letterSpacing: '1px' }}
          >
            Submit Local Health Data
          </Card.Title>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          {/* Form 1: Cases + Report */}
          <Form onSubmit={(e) => handleSubmit(e, 1)} className="mb-4">
            <Form.Group className="mb-3">
              <Form.Label>Diarrhea / Cholera Cases</Form.Label>
              <Form.Control
                type="number"
                min="0"
                placeholder="e.g., 5"
                value={cases}
                onChange={(e) => setCases(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Upload Water Sample Report (.pdf, .jpg)</Form.Label>
              <Form.Control
                type="file"
                accept=".pdf,.jpg"
                onChange={(e) => setFile(e.target.files[0])}
                required
              />
              <Form.Text className="text-muted">
                {file ? file.name : 'No file chosen'}
              </Form.Text>
            </Form.Group>
            <Button
              variant="primary"
              type="submit"
              className="w-100"
              style={{
                background: 'linear-gradient(90deg, #43cea2 0%, #185a9d 100%)',
                border: 'none',
                fontWeight: 600,
              }}
            >
              Submit Report
            </Button>
          </Form>

          {/* Form 2: Just Report */}
          <Form onSubmit={(e) => handleSubmit(e, 2)} className="mb-4">
            <Form.Group className="mb-3">
              <Form.Label>Upload Water Sample Report (.pdf, .jpg)</Form.Label>
              <Form.Control
                type="file"
                accept=".pdf,.jpg"
                onChange={(e) => setFile2(e.target.files[0])}
                required
              />
              <Form.Text className="text-muted">
                {file2 ? file2.name : 'No file chosen'}
              </Form.Text>
            </Form.Group>
            <Button
              variant="primary"
              type="submit"
              className="w-100"
              style={{
                background: 'linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%)',
                border: 'none',
                fontWeight: 600,
              }}
            >
              Submit Report
            </Button>
          </Form>

          {/* Upload History */}
          <Card.Title
            as="h5"
            className="mb-3 mt-4"
            style={{ color: '#43cea2', fontWeight: 700 }}
          >
            Upload History
          </Card.Title>
          <ListGroup>
            {history.map((item, idx) => (
              <ListGroup.Item
                key={idx}
                className="d-flex justify-content-between align-items-center"
              >
                <span>{item.name}</span>
                <Badge bg="success">{item.status}</Badge>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>
    </div>
  );
};

export default SubmitReport;
