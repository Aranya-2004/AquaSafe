import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading auth state...</p>; // or spinner
  }

  if (!user) {
      console.log("Redirecting to login because user is null");
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/role-detect" replace />;
  }

  return children;
};

export default ProtectedRoute;
