import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ Not logged in → force login
  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // ❌ Role mismatch → CLEAR SESSION + FORCE LOGIN
  if (allowedRole && user.userType !== allowedRole) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
