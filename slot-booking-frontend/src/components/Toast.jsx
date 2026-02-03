import React, { useEffect } from "react";
import { theme } from "../styles/theme";

/**
 * Simple toast notification: shows message for a few seconds.
 * type: "success" | "error" | "info"
 */
const Toast = ({ message, type = "info", onClose, duration = 4000 }) => {
  useEffect(() => {
    const t = setTimeout(() => {
      if (onClose) onClose();
    }, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  const bg = type === "error" ? theme.colors.error
    : type === "success" ? theme.colors.successText
    : theme.colors.primary;

  const style = {
    position: "fixed",
    bottom: 24,
    right: 24,
    backgroundColor: bg,
    color: "#fff",
    padding: "12px 20px",
    borderRadius: theme.radius.md,
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    fontWeight: theme.font.weight.medium,
    boxShadow: theme.shadow.lg,
    zIndex: 1100,
    maxWidth: "90vw",
  };

  return <div style={style} role="alert">{message}</div>;
};

export default Toast;
