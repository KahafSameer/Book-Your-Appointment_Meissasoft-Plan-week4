import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

/**
 * Protected route: redirects to /login if not authenticated.
 * Loading state shown with inline-styled spinner/placeholder.
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  const loadingWrap = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.bg,
    fontFamily: theme.font.family,
  };

  const loadingInner = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing.md,
  };

  const spinner = {
    width: 40,
    height: 40,
    border: `3px solid ${theme.colors.border}`,
    borderTopColor: theme.colors.primary,
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  };

  if (loading) {
    return (
      <div style={loadingWrap}>
        <div style={loadingInner}>
          <div style={spinner} />
          <p style={{ margin: 0, color: theme.colors.textMuted, fontSize: theme.font.size.base }}>
            Loading...
          </p>
        </div>
        {/* Inline keyframes via global style tag (one-time for spinner) */}
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
