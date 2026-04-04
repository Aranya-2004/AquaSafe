import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import { AuthProvider, useAuth } from "./contexts/AuthContext";

// Core pages
import Login from "./pages/core/Login";
import RoleDetect from "./pages/core/RoleDetect";

// Layouts
import AuthorityLayout from "./layouts/AuthorityLayout";
import HealthworkerLayout from "./layouts/HealthworkerLayout";
import CitizenLayout from "./layouts/CitizenLayout";

// Authority pages
import AuthorityDashboard from "./pages/authority/Dashboard";
import AuthorityAlerts from "./pages/authority/Alerts";
import AuthorityReports from "./pages/authority/Reports";

// Healthworker pages
import WorkerDataInput from "./pages/healthworker/DataInput";
import WorkerAlerts from "./pages/healthworker/Alerts";
import WorkerReports from "./pages/healthworker/Reports";

// Citizen pages
import CitizenRiskMap from "./pages/citizen/RiskMap";
import CitizenAwareness from "./pages/citizen/Awareness";
import CitizenSubscribe from "./pages/citizen/Subscribe";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="text-center mt-5">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/role-detect" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route
            path="/role-detect"
            element={
              <ProtectedRoute>
                <RoleDetect />
              </ProtectedRoute>
            }
          />

          {/* Authority Routes with layout and nested pages */}
          <Route
            path="/authority"
            element={
              <ProtectedRoute allowedRoles={["authority"]}>
                <AuthorityLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AuthorityDashboard />} />
            <Route path="alerts" element={<AuthorityAlerts />} />
            <Route path="reports" element={<AuthorityReports />} />
            {/* Redirect /authority to /authority/dashboard */}
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Healthworker Routes */}
          <Route
            path="/healthworker"
            element={
              <ProtectedRoute allowedRoles={["healthworker"]}>
                <HealthworkerLayout />
              </ProtectedRoute>
            }
          >
            <Route path="datainput" element={<WorkerDataInput />} />
            <Route path="alerts" element={<WorkerAlerts />} />
            <Route path="reports" element={<WorkerReports />} />
            {/* Redirect /healthworker to /healthworker/datainput */}
            <Route index element={<Navigate to="datainput" replace />} />
          </Route>

          {/* Citizen Routes */}
          <Route
            path="/citizen"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <CitizenLayout />
              </ProtectedRoute>
            }
          >
          
            <Route path="riskmap" element={<CitizenRiskMap />} />
            <Route path="awareness" element={<CitizenAwareness />} />
            <Route path="subscribe" element={<CitizenSubscribe />} />
            {/* Redirect /citizen to /citizen/riskmap */}
            <Route index element={<Navigate to="riskmap" replace />} />
          </Route>

          {/* Catch all unmatched routes */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
