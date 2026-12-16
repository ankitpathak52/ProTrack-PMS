import { Navigate } from "react-router-dom";
import { useAppState } from "../state/useAppState";
function ProtectedRoute({ children, allowedRoles }) {
  const { state: { auth: { isAuthenticated, user, bootstrapped } } } = useAppState();

  if (!bootstrapped) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/overview" replace />;
  }

  return children;
}

export default ProtectedRoute;
