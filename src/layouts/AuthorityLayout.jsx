import React, { useEffect } from "react";

import {
  Outlet,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../contexts/AuthContext";

const AuthorityLayout = () => {

  const navigate =
    useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  // SAFE REDIRECT
  useEffect(() => {

    if (
      user &&
      !["authority", "admin"].includes(
        user.role
      )
    ) {
      navigate(
        "/role-detect",
        {
          replace: true,
        }
      );
    }

  }, [user, navigate]);

  const handleLogout = () => {

    logout();

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div>

      {/* HEADER */}
      <header
        style={{
          background:
            "linear-gradient(90deg, #185a9d, #2575fc)",

          padding:
            "1rem 2rem",

          boxShadow:
            "0 4px 12px rgba(0,0,0,0.15)",

          position: "sticky",

          top: 0,

          zIndex: 1000,
        }}
      >
        <div
          style={{
            maxWidth:
              "1200px",

            margin:
              "0 auto",
          }}
          className="d-flex justify-content-between align-items-center"
        >

          {/* LOGO */}
          <div className="d-flex align-items-center gap-3">

            <h2
              style={{
                color:
                  "#fff",

                fontWeight:
                  700,

                margin: 0,
              }}
            >
              AquaSafe
            </h2>

            <span
              style={{
                color:
                  "#a5d6ff",

                fontSize:
                  "1.1rem",
              }}
            >
              Authority Panel
            </span>
          </div>


          {/* NAVIGATION */}
          <nav className="d-flex gap-4">

            <NavLink
              to="/authority/dashboard"
              className={({
                isActive,
              }) =>
                `nav-link ${
                  isActive
                    ? "active"
                    : ""
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/authority/alerts"
              className={({
                isActive,
              }) =>
                `nav-link ${
                  isActive
                    ? "active"
                    : ""
                }`
              }
            >
              Alerts
            </NavLink>

            <NavLink
              to="/authority/reports"
              className={({
                isActive,
              }) =>
                `nav-link ${
                  isActive
                    ? "active"
                    : ""
                }`
              }
            >
              Reports & Cases
            </NavLink>
          </nav>


          {/* USER INFO */}
          <div className="d-flex align-items-center gap-3">

            {user && (
              <div
                style={{
                  color:
                    "#e0f0ff",

                  fontSize:
                    "0.95rem",
                }}
              >
                {user.name}{" "}

                <span
                  style={{
                    opacity: 0.8,
                  }}
                >
                  ({user.role})
                </span>
              </div>
            )}

            <button
              onClick={
                handleLogout
              }
              style={{
                background:
                  "linear-gradient(90deg, #ff416c, #ff4b2b)",

                color: "#fff",

                border: "none",

                padding:
                  "0.55rem 1.2rem",

                borderRadius:
                  "8px",

                fontWeight:
                  600,

                cursor:
                  "pointer",

                transition:
                  "all 0.2s ease",
              }}
              onMouseOver={(
                e
              ) =>
                (e.currentTarget.style.transform =
                  "scale(1.05)")
              }
              onMouseOut={(
                e
              ) =>
                (e.currentTarget.style.transform =
                  "scale(1)")
              }
            >
              Logout
            </button>
          </div>
        </div>
      </header>


      {/* MAIN CONTENT */}
      <main
        className="container py-4"
        style={{
          maxWidth:
            "1200px",
        }}
      >
        <Outlet />
      </main>


      {/* STYLES */}
      <style>
        {`
          .nav-link {
            color: #ffffff;
            text-decoration: none;
            font-weight: 600;
            padding: 0.5rem 0;
            position: relative;
            transition: all 0.2s ease;
          }

          .nav-link:hover {
            color: #ffeb3b;
            transform: translateY(-2px);
          }

          .nav-link.active {
            color: #ffeb3b;
          }

          .nav-link.active::after {
            content: "";
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 100%;
            height: 3px;
            background: #ffeb3b;
            border-radius: 2px;
          }
        `}
      </style>
    </div>
  );
};

export default AuthorityLayout;