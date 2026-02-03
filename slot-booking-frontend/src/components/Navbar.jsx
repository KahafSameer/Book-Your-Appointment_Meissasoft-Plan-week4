import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

/**
 * Responsive Navbar with inline styles. Links: Dashboard, Services, Slots, Bookings, Logout.
 * Admin badge and user name shown when logged in.
 */
const linkStyle = (hover) => ({
  fontFamily: theme.font.family,
  fontSize: 14,
  fontWeight: theme.font.weight.medium,
  color: hover ? "#e5e7eb" : "#fff",
  textDecoration: "none",
  padding: "8px 12px",
  borderRadius: theme.radius.sm,
  transition: "color 0.15s ease",
});

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [logoutHover, setLogoutHover] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navStyle = {
    backgroundColor: "#1f2937",
    color: "#fff",
    padding: "16px 24px",
    display: "flex",
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    fontFamily: theme.font.family,
  };

  const brandStyle = {
    fontSize: theme.font.size.xl,
    fontWeight: theme.font.weight.bold,
    color: "#fff",
    textDecoration: "none",
  };

  const linksStyle = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  };

  const adminBadge = {
    fontSize: 12,
    fontWeight: theme.font.weight.medium,
    backgroundColor: theme.colors.adminBadge,
    color: "#fff",
    padding: "4px 8px",
    borderRadius: theme.radius.sm,
  };

  const userStyle = {
    fontSize: 14,
    color: theme.colors.textLight,
    marginRight: 4,
  };

  const logoutBtn = {
    fontFamily: theme.font.family,
    fontSize: 14,
    fontWeight: theme.font.weight.medium,
    backgroundColor: logoutHover ? theme.colors.dangerHover : theme.colors.danger,
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: theme.radius.sm,
    cursor: "pointer",
    transition: "background-color 0.15s ease",
  };

  return (
    <nav style={navStyle}>
      <Link to="/dashboard" style={brandStyle}>
        Slot Booking
      </Link>
      <div style={linksStyle}>
        <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
        <NavLink to="/services" style={linkStyle}>Services</NavLink>
        <NavLink to="/slots" style={linkStyle}>Slots</NavLink>
        <NavLink to="/bookings" style={linkStyle}>Bookings</NavLink>
        {isAdmin && <span style={adminBadge}>Admin</span>}
        {user?.name && <span style={userStyle}>{user.name}</span>}
        <button
          type="button"
          onClick={handleLogout}
          onMouseEnter={() => setLogoutHover(true)}
          onMouseLeave={() => setLogoutHover(false)}
          style={logoutBtn}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

/** Helper: link with hover state */
function NavLink({ to, children, style }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      to={to}
      style={typeof style === "function" ? style(hover) : { ...style, color: hover ? "#e5e7eb" : "#fff" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
    </Link>
  );
}

export default Navbar;
