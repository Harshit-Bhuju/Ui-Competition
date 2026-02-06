import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Button = ({
  children,
  to,
  onClick,
  variant = "primary",
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "relative px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group";

  const variants = {
    primary:
      "bg-primary text-slate-900 shadow-[0_10px_40px_-10px_rgba(139,92,246,0.5)] hover:shadow-[0_20px_40px_-10px_rgba(139,92,246,0.6)] ring-2 ring-primary ring-offset-2 ring-offset-transparent",
    outline:
      "bg-transparent border-2 border-current text-gray-700 hover:text-primary hover:border-primary hover:bg-primary/5",
    ghost: "text-gray-600 hover:bg-black/5 hover:text-black",
  };

  const Component = to ? Link : motion.button;
  const motionProps = to
    ? {}
    : {
        whileHover: { scale: 1.02, y: -2 },
        whileTap: { scale: 0.95, y: 0 },
        disabled: disabled,
      };

  return (
    <Component
      to={to}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""} ${className}`}
      {...motionProps}
      {...props}>
      {/* Shine Effect Overlay */}
      {variant === "primary" && (
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      )}

      {/* Content */}
      <span className="relative z-20 flex items-center gap-2">{children}</span>
    </Component>
  );
};

export default Button;
