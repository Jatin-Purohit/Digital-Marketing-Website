"use client";
import { motion } from "framer-motion";

const Card = ({
  children,
  className = "",
  hover = true,
  onClick,
  ...props
}) => {
  const baseClasses =
    "bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden transition-all duration-300";
  const hoverClasses = hover
    ? "hover:shadow-xl hover:-translate-y-1 hover:bg-yellow hover:text-white hover:border-yellow"
    : "";

  const classes = `${baseClasses} ${hoverClasses} ${className}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
