// Button.jsx
import React from "react";

const Button = ({
  text,
  onClick,
  className,
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`bg-lime1 rounded-sm text-black text-[15px] font-bold px-6 py-2 hover:bg-lime2 transition-all duration-200 ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
