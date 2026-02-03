/**
 * Shared theme for inline styles across the app.
 * Use: style={{ ...theme.card, ...custom }}
 */
export const theme = {
  colors: {
    primary: "#2563eb",
    primaryHover: "#1d4ed8",
    success: "#16a34a",
    successHover: "#15803d",
    danger: "#dc2626",
    dangerHover: "#b91c1c",
    text: "#1f2937",
    textMuted: "#6b7280",
    textLight: "#9ca3af",
    bg: "#f9fafb",
    bgCard: "#ffffff",
    border: "#e5e7eb",
    borderFocus: "#2563eb",
    error: "#dc2626",
    successText: "#16a34a",
    adminBadge: "#d97706",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  font: {
    family: "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif",
    size: { sm: 14, base: 16, lg: 18, xl: 20, xxl: 24 },
    weight: { normal: 400, medium: 500, semibold: 600, bold: 700 },
  },
  radius: { sm: 4, md: 8, lg: 12 },
  shadow: {
    sm: "0 1px 2px rgba(0,0,0,0.05)",
    md: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)",
    lg: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
  },
  // Pre-built block styles for reuse
  page: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif",
  },
  container: {
    maxWidth: 896,
    margin: "0 auto",
    padding: "16px 24px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)",
    border: "1px solid #e5e7eb",
  },
  cardHover: {
    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
  },
};

export default theme;
