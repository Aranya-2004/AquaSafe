import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

/* Simple inline SVG icons (no external dependency required) */
const ShieldIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 2l7 3v5c0 5-3.5 9.7-7 11-3.5-1.3-7-6-7-11V5l7-3z" fill="#185a9d" />
  </svg>
);
const WorkerIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="12" cy="8" r="3" fill="#2e8b57" />
    <path d="M5 20c0-3.5 3.5-6 7-6s7 2.5 7 6" fill="#2e8b57" />
  </svg>
);
const UsersIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M16 11a3 3 0 11-6 0 3 3 0 016 0z" fill="#f0ad4e" />
    <path d="M2 20c0-3.3 3.6-6 8-6s8 2.7 8 6" fill="#f0ad4e" opacity="0.9" />
  </svg>
);

const RoleCard = ({ onActivate, Icon, title, text, btnClass, btnText }) => {
  const handleKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onActivate();
    }
  };

  return (
    <div
      className="role-card card text-center shadow-lg border-0 h-100 p-3"
      role="button"
      tabIndex={0}
      onClick={onActivate}
      onKeyDown={handleKey}
      aria-label={title}
      style={{ cursor: "pointer" }}
    >
      <div className="card-body">
        <Icon size={48} />
        <h4 className="card-title fw-bold mt-3">{title}</h4>
        <p className="card-text">{text}</p>
        <button type="button" className={`btn ${btnClass} mt-2`} onClick={(e) => { e.stopPropagation(); onActivate(); }}>
          {btnText}
        </button>
      </div>
    </div>
  );
};

const RoleDetect = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      switch (user.role) {
        case "authority":
          navigate("/authority/dashboard");
          break;
        case "healthworker":
          navigate("/healthworker/datainput");
          break;
        case "citizen":
          navigate("/citizen/riskmap");
          break;
        default:
          navigate("/login");
      }
    }
  }, [user, navigate]);

  const handleRedirect = (role) => {
    switch (role) {
      case "authority":
        navigate("/authority/dashboard");
        return;
      case "healthworker":
        navigate("/healthworker/datainput");
        return;
      case "citizen":
        navigate("/citizen/riskmap");
        return;
      default:
        navigate("/login");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(-45deg, #6a11cb, #2575fc, #ff6a00, #ff3cac)",
        backgroundSize: "400% 400%",
        animation: "gradientMove 12s ease infinite",
        color: "#111",
      }}
    >
      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold display-6 text-white">Choose Your Role</h2>

        <div className="row justify-content-center g-4">
          <div className="col-md-3">
            <RoleCard
              onActivate={() => handleRedirect("authority")}
              Icon={ShieldIcon}
              title="Authority"
              text="Access dashboards, alerts, and reports."
              btnClass="btn-outline-primary"
              btnText="Enter as Authority"
            />
          </div>

          <div className="col-md-3">
            <RoleCard
              onActivate={() => handleRedirect("healthworker")}
              Icon={WorkerIcon}
              title="Health Worker"
              text="Input data, manage alerts, and generate reports."
              btnClass="btn-outline-success"
              btnText="Enter as Health Worker"
            />
          </div>

          <div className="col-md-3">
            <RoleCard
              onActivate={() => handleRedirect("citizen")}
              Icon={UsersIcon}
              title="Citizen"
              text="View risk maps, awareness content, and subscribe."
              btnClass="btn-outline-warning"
              btnText="Enter as Citizen"
            />
          </div>
        </div>
      </div>

      {/* Local CSS (keeps component self-contained) */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .role-card {
            transition: transform 0.32s cubic-bezier(.2,.8,.2,1), box-shadow 0.32s;
            border-radius: 1rem;
            background: rgba(255,255,255,0.95);
          }
          .role-card:hover, .role-card:focus {
            transform: translateY(-10px) scale(1.04);
            box-shadow: 0 18px 30px rgba(0,0,0,0.25);
            outline: none;
          }

          /* responsive spacing for small screens */
          @media (max-width: 767px) {
            .col-md-3 { flex: 0 0 80%; max-width: 80%; }
            .display-6 { font-size: 1.6rem; }
          }
        `}
      </style>
    </div>
  );
};

export default RoleDetect;
