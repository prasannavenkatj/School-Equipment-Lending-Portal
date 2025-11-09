import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, allowedRoles, children }) {
  if (!user) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // Logged in, but not allowed
    return <h3 style={{ color: "red", padding: "20px" }}>Access Denied 🚫</h3>;
  }

  // Allowed
  return children;
}

export default ProtectedRoute;
