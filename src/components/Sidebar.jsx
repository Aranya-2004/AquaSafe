import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

const Sidebar = () => (
  <div className="bg-light vh-100 p-3 sidebar">
    <Nav defaultActiveKey="/dashboard" className="flex-column">
      <Nav.Link as={NavLink} to="/authority/dashboard">Dashboard</Nav.Link>
      <Nav.Link as={NavLink} to="/authority/alerts">Alerts</Nav.Link>
      <Nav.Link as={NavLink} to="/authority/reports">Reports</Nav.Link>
      {/* Add other role-based links as needed */}
    </Nav>
  </div>
);

export default Sidebar;
