import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    // Implement registration logic or call API here
    alert('Registration functionality not implemented yet.');
  };

  return (
    <Form onSubmit={handleRegister} className="mx-auto" style={{ maxWidth: '400px' }}>
      <h2 className="mb-4">Register</h2>
      <Form.Group controlId="email" className="mb-3">
        <Form.Label>Email address</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group controlId="password" className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
      </Form.Group>

      <Button variant="success" type="submit" className="w-100">
        Register
      </Button>
    </Form>
  );
};

export default Register;
