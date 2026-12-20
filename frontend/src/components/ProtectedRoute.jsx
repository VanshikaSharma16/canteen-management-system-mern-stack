import { Navigate, useLocation } from "react-router-dom";
import { useAppContext } from "../context/appContext";

// role="customer" or role="staff" limits a page to that kind of account.
const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, isStaff } = useAppContext();
  const location = useLocation();

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
  if (role === "staff" && !isStaff) return <Navigate to="/" replace />;
  if (role === "customer" && isStaff) return <Navigate to="/staff" replace />;
  return children;
};

export default ProtectedRoute;
