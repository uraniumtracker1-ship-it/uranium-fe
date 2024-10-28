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
      className={`bg-transparent text-white text-[15px] font-bold px-6 py-2 transition-all duration-200 ${className} hover:bg-[#27ecab] hover:text-black1 relative rounded-sm`}
      style={{
        borderImage: `
          linear-gradient(
            to right,
            rgba(39, 236, 171, 0.5) 0%,
            rgba(39, 236, 171, 0.3) 5%,
            #27ecab 50%,
            rgba(39, 236, 171, 0.3) 95%,
            rgba(39, 236, 171, 0.5) 100%
          ) 1
        `,
        borderWidth: "1.5px",
        borderStyle: "solid",
      }}
    >
      {text}
    </button>
  );
};

export default Button;
