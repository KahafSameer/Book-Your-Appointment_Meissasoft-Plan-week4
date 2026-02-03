import React from "react";
import { theme } from "../styles/theme";
import Button from "./Button";

/**
 * Simple modal overlay: title, children, optional onClose and footer actions.
 * Styled entirely with inline styles.
 */
const Modal = ({ title, children, onClose, open, footer }) => {
  if (!open) return null;

  const overlay = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: theme.spacing.md,
  };

  const modal = {
    ...theme.card,
    maxWidth: 480,
    width: "100%",
    maxHeight: "90vh",
    overflow: "auto",
  };

  const header = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    borderBottom: `1px solid ${theme.colors.border}`,
  };

  const titleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.xl,
    fontWeight: theme.font.weight.bold,
    color: theme.colors.text,
    margin: 0,
  };

  const closeBtn = {
    background: "none",
    border: "none",
    fontSize: 24,
    cursor: "pointer",
    color: theme.colors.textMuted,
    padding: 0,
    lineHeight: 1,
  };

  const footerStyle = {
    marginTop: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    borderTop: `1px solid ${theme.colors.border}`,
    display: "flex",
    justifyContent: "flex-end",
    gap: theme.spacing.sm,
  };

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={(e) => e.stopPropagation()}>
        <div style={header}>
          <h2 style={titleStyle}>{title}</h2>
          {onClose && (
            <button type="button" style={closeBtn} onClick={onClose} aria-label="Close">
              &times;
            </button>
          )}
        </div>
        {children}
        {footer && <div style={footerStyle}>{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
