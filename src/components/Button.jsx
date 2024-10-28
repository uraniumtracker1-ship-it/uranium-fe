import React from "react";

const Button = ({
  text,
  href,
  onClick,
  className,
  target = "_self",
  rel = "noopener noreferrer",
}) => {
  return (
    <div className="">
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        className={`px-6 py-2 font-medium bg-lime1 text-black1 w-fit transition-all shadow-[3px_3px_0px_#03b076] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] duration-200 ${className}`}
      >
        {text}
      </a>
    </div>
  );
};

export default Button;
