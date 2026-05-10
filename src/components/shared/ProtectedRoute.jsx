import { Navigate } from "react-router-dom";
import { isTokenValid } from "../../utils/authHelpers";

export default function ProtectedRoute({ children }) {
  if (!isTokenValid()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
