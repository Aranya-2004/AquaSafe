import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const CitizenLayout = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      {/* Header */}
      <header
        style={{
          background: "linear-gradient(90deg, #00b09b, #96c93d)",
          padding: "1rem 2rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <div
          className="d-flex justify-content-between align-items-center"
          style={{ maxWidth: "1200px", margin: "0 auto" }}
        >
          {/* Title */}
          <h2 style={{ color: "#fff", fontWeight: 700, margin: 0 }}>
            Citizen Portal
          </h2>

          {/* Navigation + Logout */}
          <div className="d-flex align-items-center gap-4">
            <nav className="d-flex gap-4">
              <NavLink
                to="riskmap"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active-link" : ""}`
                }
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                }}
              >
                Risk Map
              </NavLink>
              <NavLink
                to="awareness"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active-link" : ""}`
                }
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                }}
              >
                Awareness
              </NavLink>
              <NavLink
                to="subscribe"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active-link" : ""}`
                }
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                }}
              >
                Subscribe
              </NavLink>
            </nav>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              style={{
                background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
                color: "#fff",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "transform 0.2s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container py-4">
        <Outlet />
      </main>

      {/* Extra styles */}
      <style>
        {`
          .nav-link {
            transition: transform 0.2s ease, color 0.2s ease;
          }
          .nav-link:hover {
            transform: scale(1.1);
            color: #ffeb3b !important;
          }
          .active-link::after {
            content: "";
            display: block;
            height: 3px;
            width: 100%;
            background: #ffeb3b;
            border-radius: 2px;
            margin-top: 4px;
          }
        `}
      </style>
    </div>
  );
};

export default CitizenLayout;
