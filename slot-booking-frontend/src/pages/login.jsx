import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation, Navigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import { theme } from "../styles/theme";

/**
 * Login page: email/password form, error and success messages, loading state.
 * All styling via inline styles; uses reusable Button and Input.
 */
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { user, loading: authLoading, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const message = location.state?.message;
    if (message) setSuccessMessage(message);
  }, [location.state]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user: userData } = res.data;
      login(token, {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role,
      });
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.bg,
    fontFamily: theme.font.family,
    padding: theme.spacing.md,
    boxSizing: "border-box",
  };

  const formCardStyle = {
    ...theme.card,
    width: "100%",
    maxWidth: 400,
  };

  const titleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.xxl,
    fontWeight: theme.font.weight.bold,
    color: theme.colors.text,
    margin: "0 0 24px 0",
  };

  const messageStyle = (isError) => ({
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: isError ? theme.colors.error : theme.colors.successText,
    marginBottom: 16,
    padding: "8px 12px",
    borderRadius: theme.radius.sm,
    backgroundColor: isError ? "#fef2f2" : "#f0fdf4",
  });

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  };

  const linkWrapStyle = {
    marginTop: 24,
    textAlign: "center",
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: theme.colors.textMuted,
  };

  const linkStyle = {
    color: theme.colors.success,
    textDecoration: "underline",
    cursor: "pointer",
  };

  // If already logged in, redirect to dashboard (after auth restored from storage)
  if (!authLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div style={pageStyle}>
      <div style={formCardStyle}>
        <h2 style={titleStyle}>Login</h2>
        {successMessage && (
          <div style={messageStyle(false)}>{successMessage}</div>
        )}
        {error && <div style={messageStyle(true)}>{error}</div>}
        <form onSubmit={handleLogin} style={formStyle}>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={setEmail}
            required
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={setPassword}
            required
          />
          <Button type="submit" variant="success" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>
        <p style={linkWrapStyle}>
          Don&apos;t have an account?{" "}
          <Link to="/register" style={linkStyle}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
