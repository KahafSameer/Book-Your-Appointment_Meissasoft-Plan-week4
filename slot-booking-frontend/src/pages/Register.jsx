import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import { theme } from "../styles/theme";

/**
 * Register page: name, email, password form; error messages and loading state.
 * All styling via inline styles; uses reusable Button and Input.
 */
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register", { name, email, password });
      navigate("/login", {
        state: { message: "Registered successfully. Please login." },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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

  const errorStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: theme.colors.error,
    marginBottom: 16,
    padding: "8px 12px",
    borderRadius: theme.radius.sm,
    backgroundColor: "#fef2f2",
  };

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
    color: theme.colors.primary,
    textDecoration: "underline",
    cursor: "pointer",
  };

  if (!authLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div style={pageStyle}>
      <div style={formCardStyle}>
        <h2 style={titleStyle}>Register</h2>
        {error && <div style={errorStyle}>{error}</div>}
        <form onSubmit={handleRegister} style={formStyle}>
          <Input
            type="text"
            placeholder="Name"
            value={name}
            onChange={setName}
            required
          />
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
            minLength={6}
          />
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </Button>
        </form>
        <p style={linkWrapStyle}>
          Already have an account?{" "}
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
