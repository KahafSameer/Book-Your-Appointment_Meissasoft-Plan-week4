import React, { useState } from "react";
import { theme } from "../styles/theme";

/**
 * Reusable input with focus-style simulation via inline styles.
 * Supports: text, email, password, number; and select when as="select"
 */
const Input = ({
  as = "input",
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  disabled,
  style = {},
  selectOptions = [],
  ...rest
}) => {
  const [focused, setFocused] = useState(false);

  const containerStyle = {
    marginBottom: theme.spacing.md,
  };

  const labelStyle = {
    display: "block",
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    fontWeight: theme.font.weight.medium,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.xs,
  };

  const inputBase = {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: theme.font.family,
    fontSize: theme.font.size.base,
    padding: "10px 14px",
    borderRadius: theme.radius.md,
    border: `1px solid ${focused ? theme.colors.borderFocus : theme.colors.border}`,
    outline: "none",
    backgroundColor: "#fff",
    color: theme.colors.text,
    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
    ...(focused && {
      boxShadow: `0 0 0 3px ${theme.colors.borderFocus}33`,
    }),
    ...style,
  };

  if (as === "select") {
    return (
      <div style={containerStyle}>
        {label && <label style={labelStyle}>{label}{required && " *"}</label>}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          required={required}
          style={inputBase}
          {...rest}
        >
          {selectOptions.map((opt) =>
            typeof opt === "object" ? (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ) : (
              <option key={opt} value={opt}>{opt}</option>
            )
          )}
        </select>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}{required && " *"}</label>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        style={inputBase}
        {...rest}
      />
    </div>
  );
};

export default Input;
