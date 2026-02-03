import React, { useState } from "react";
import { theme } from "../styles/theme";

/**
 * Reusable button with hover/active states via inline styles.
 * variant: "primary" | "success" | "danger" | "ghost"
 */
const Button = ({
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  onClick,
  style = {},
  ...rest
}) => {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);

  const base = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.base,
    fontWeight: theme.font.weight.medium,
    padding: "10px 20px",
    borderRadius: theme.radius.md,
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    transition: "background-color 0.15s ease, transform 0.1s ease",
    outline: "none",
    ...style,
  };

  const variants = {
    primary: {
      backgroundColor: theme.colors.primary,
      color: "#fff",
    },
    success: {
      backgroundColor: theme.colors.success,
      color: "#fff",
    },
    danger: {
      backgroundColor: theme.colors.danger,
      color: "#fff",
    },
    ghost: {
      backgroundColor: "transparent",
      color: theme.colors.text,
      border: `1px solid ${theme.colors.border}`,
    },
  };

  const hoverStyles = {
    primary: { backgroundColor: theme.colors.primaryHover },
    success: { backgroundColor: theme.colors.successHover },
    danger: { backgroundColor: theme.colors.dangerHover },
    ghost: { backgroundColor: theme.colors.bg },
  };

  const v = variants[variant] || variants.primary;
  const h = hover && !disabled ? hoverStyles[variant] || {} : {};
  const a = active && !disabled ? { transform: "scale(0.98)" } : {};

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{ ...base, ...v, ...h, ...a }}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
