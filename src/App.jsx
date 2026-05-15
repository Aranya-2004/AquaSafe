import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";

// CONTEXT
import { AuthProvider } from "./contexts/AuthContext";

// CORE PAGES
import Login from "./pages/core/Login";
import RoleDetect from "./pages/core/RoleDetect";

// AUTHORITY PAGES
import Dashboard from "./pages/authority/Dashboard";
import Alerts from "./pages/authority/Alerts";
import Reports from "./pages/authority/Reports";

// HEALTH WORKER PAGES
import DataInput from "./pages/healthworker/DataInput";
import WorkerAlerts from "./pages/healthworker/Alerts";
import WorkerReports from "./pages/healthworker/Reports";

// CITIZEN PAGES
import RiskMap from "./pages/citizen/RiskMap";
import Awareness from "./pages/citizen/Awareness";
import Subscribe from "./pages/citizen/Subscribe";

// LAYOUTS
import AuthorityLayout from "./layouts/AuthorityLayout";
import HealthworkerLayout from "./layouts/HealthworkerLayout";
import CitizenLayout from "./layouts/CitizenLayout";

function App() {

  return (

    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <Routes>

        {/* DEFAULT */}
        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* ROLE DETECT */}
        <Route
          path="/role-detect"
          element={<RoleDetect />}
        />

        {/* AUTHORITY ROUTES */}
        <Route
          path="/authority"
          element={<AuthorityLayout />}
        >

          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="alerts"
            element={<Alerts />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

        </Route>

        {/* HEALTH WORKER ROUTES */}
        <Route
          path="/healthworker"
          element={<HealthworkerLayout />}
        >

          <Route
            index
            element={
              <Navigate
                to="datainput"
                replace
              />
            }
          />

          <Route
            path="datainput"
            element={<DataInput />}
          />

          <Route
            path="alerts"
            element={<WorkerAlerts />}
          />

          <Route
            path="reports"
            element={<WorkerReports />}
          />

        </Route>

        {/* CITIZEN ROUTES */}
        <Route
          path="/citizen"
          element={<CitizenLayout />}
        >

          <Route
            index
            element={
              <Navigate
                to="riskmap"
                replace
              />
            }
          />

          <Route
            path="riskmap"
            element={<RiskMap />}
          />

          <Route
            path="awareness"
            element={<Awareness />}
          />

          <Route
            path="subscribe"
            element={<Subscribe />}
          />

        </Route>

        {/* FALLBACK */}
        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;