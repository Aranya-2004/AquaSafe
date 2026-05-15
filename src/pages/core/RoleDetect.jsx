import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

/* Inline SVG Icons */
const ShieldIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2l7 3v5c0 5-3.5 9.7-7 11-3.5-1.3-7-6-7-11V5l7-3z" fill="#185a9d" />
  </svg>
);

const WorkerIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8" r="3" fill="#2e8b57" />
    <path d="M5 20c0-3.5 3.5-6 7-6s7 2.5 7 6" fill="#2e8b57" />
  </svg>
);

const UsersIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M16 11a3 3 0 11-6 0 3 3 0 016 0z" fill="#f0ad4e" />
    <path d="M2 20c0-3.3 3.6-6 8-6s8 2.7 8 6" fill="#f0ad4e" opacity="0.9" />
  </svg>
);

const RoleCard = ({ onActivate, Icon, title, text, btnClass, btnText }) => (
  <div
    className="role-card card text-center shadow-lg border-0 h-100 p-4"
    role="button"
    tabIndex={0}
    onClick={onActivate}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onActivate();
      }
    }}
    aria-label={`Select ${title} role`}
  >
    <div className="card-body d-flex flex-column align-items-center">
      <Icon size={52} />
      <h4 className="card-title fw-bold mt-3 mb-2">{title}</h4>
      <p className="card-text text-muted flex-grow-1">{text}</p>
      <button
        type="button"
        className={`btn ${btnClass} w-100 mt-auto`}
        onClick={(e) => {
          e.stopPropagation();
          onActivate();
        }}
      >
        {btnText}
      </button>
    </div>
  </div>
);

const RoleDetect = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();   // Added loading from context (recommended)

  // Auto redirect if user is already logged in
  useEffect(() => {
    if (loading) return;

    if (user?.role) {
      switch (user.role.toLowerCase()) {
        case "authority":
        case "admin":
          navigate("/authority/dashboard", { replace: true });
          break;
        case "healthworker":
        case "worker":
          navigate("/healthworker/datainput", { replace: true });
          break;
        case "citizen":
          navigate("/citizen/riskmap", { replace: true });
          break;
        default:
          navigate("/login", { replace: true });
      }
    }
  }, [user, loading, navigate]);

  const handleRoleSelect = (role) => {
    switch (role) {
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
  };

  // Show loading while checking auth
  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  // If user is logged in, don't show role cards
  if (user) return null;

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(-45deg, #6a11cb, #2575fc, #ff6a00, #ff3cac)",
        backgroundSize: "400% 400%",
        animation: "gradientMove 12s ease infinite",
      }}
    >
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-white">Welcome to AquaSafe</h2>
          <p className="text-white fs-5">Choose your role to continue</p>
        </div>

        <div className="row justify-content-center g-4">
          <div className="col-md-4 col-lg-3">
            <RoleCard
              onActivate={() => handleRoleSelect("authority")}
              Icon={ShieldIcon}
              title="Authority"
              text="Access dashboards, alerts, and reports."
              btnClass="btn-outline-primary"
              btnText="Enter as Authority"
            />
          </div>

          <div className="col-md-4 col-lg-3">
            <RoleCard
              onActivate={() => handleRoleSelect("healthworker")}
              Icon={WorkerIcon}
              title="Health Worker"
              text="Input water quality data, manage alerts & reports."
              btnClass="btn-outline-success"
              btnText="Enter as Health Worker"
            />
          </div>

          <div className="col-md-4 col-lg-3">
            <RoleCard
              onActivate={() => handleRoleSelect("citizen")}
              Icon={UsersIcon}
              title="Citizen"
              text="View risk maps, awareness & subscribe to alerts."
              btnClass="btn-outline-warning"
              btnText="Enter as Citizen"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .role-card {
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
          border-radius: 1.2rem;
          background: rgba(255, 255, 255, 0.96);
        }
        .role-card:hover {
          transform: translateY(-12px) scale(1.04);
          box-shadow: 0 20px 35px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
};

export default RoleDetect;