import React, {
  useEffect,
} from "react";

import {
  Outlet,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../contexts/AuthContext";

const CitizenLayout = () => {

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
      user.role !== "citizen"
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
            "linear-gradient(90deg, #00b09b, #96c93d)",

          padding:
            "1rem 2rem",

          boxShadow:
            "0 4px 12px rgba(0,0,0,0.1)",

          position:
            "sticky",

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
                  "#e0f7e0",

                fontSize:
                  "1.1rem",
              }}
            >
              Citizen Portal
            </span>
          </div>


          {/* NAVIGATION */}
          <nav className="d-flex gap-4">

            <NavLink
              to="/citizen/riskmap"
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
              Risk Map
            </NavLink>

            <NavLink
              to="/citizen/awareness"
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
              Awareness
            </NavLink>

            <NavLink
              to="/citizen/subscribe"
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
              Subscribe Alerts
            </NavLink>
          </nav>


          {/* USER INFO */}
          <div className="d-flex align-items-center gap-3">

            {user && (
              <div
                style={{
                  color:
                    "#e0f7e0",

                  fontSize:
                    "0.95rem",
                }}
              >
                Hi, {user.name}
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
            color: #fff700;
            transform: translateY(-2px);
          }

          .nav-link.active {
            color: #fff700;
          }

          .nav-link.active::after {
            content: "";
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 100%;
            height: 3px;
            background: #fff700;
            border-radius: 2px;
          }
        `}
      </style>
    </div>
  );
};

export default CitizenLayout;