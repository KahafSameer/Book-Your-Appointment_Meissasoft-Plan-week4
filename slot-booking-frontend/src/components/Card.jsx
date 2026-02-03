import React, { useState } from "react";
import { theme } from "../styles/theme";

/**
 * Reusable card with optional hover effect. Use for service/slot/booking items and dashboard links.
 */
const Card = ({ children, hoverable = false, onClick, style = {} }) => {
  const [hover, setHover] = useState(false);

  const base = {
    ...theme.card,
    cursor: hoverable || onClick ? "pointer" : "default",
    transition: "box-shadow 0.2s ease, transform 0.1s ease",
    ...(hoverable && hover && theme.cardHover),
    ...(hoverable && hover && { transform: "translateY(-2px)" }),
    ...style,
  };

  const props = {};
  if (onClick) props.onClick = onClick;
  if (hoverable || onClick) {
    props.onMouseEnter = () => setHover(true);
    props.onMouseLeave = () => setHover(false);
  }

  return (
    <div style={base} {...props}>
      {children}
    </div>
  );
};

export default Card;
