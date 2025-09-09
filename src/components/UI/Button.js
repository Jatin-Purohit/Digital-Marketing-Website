"use client";
import { motion } from "framer-motion";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  type = "button",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none relative overflow-hidden group rounded-lg";

  const variants = {
    primary:
      "bg-yellow text-white border-2 border-yellow hover:bg-white hover:text-yellow hover:border-yellow",
    secondary:
      "bg-white text-yellow border-2 border-white hover:bg-yellow hover:text-white hover:border-yellow",
    outline:
      "bg-transparent text-white border-2 border-white hover:bg-yellow hover:text-white hover:border-yellow",
    ghost: "bg-transparent text-white hover:bg-yellow hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = `${baseClasses} ${variants[variant]} ${
    sizes[size]
  } ${className} ${
    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  }`;

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
    </motion.button>
  );
};

export default Button;
