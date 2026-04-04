import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const Navbar = () => (
  <Navbar bg="primary" expand="lg" variant="dark">
    <Container>
      <Navbar.Brand href="/">AppName</Navbar.Brand>
      <Nav className="me-auto">
        <LinkContainer to="/">
          <Nav.Link>Home</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/authority/dashboard">
          <Nav.Link>Dashboard</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/citizen/riskmap">
          <Nav.Link>Risk Map</Nav.Link>
        </LinkContainer>
        {/* Add more links as needed */}
      </Nav>
    </Container>
  </Navbar>
);

export default Navbar;
