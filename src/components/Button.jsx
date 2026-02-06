import clsx from "clsx";

const variants = {
  outline: "border-2 border-primary text-primary bg-transparent",
  primary: "bg-primary text-white border-2 border-primary",
  ghost: "text-primary",
};

const sizes = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = ({
  as = "button",
  href,
  children,
  icon: Icon,
  variant = "outline",
  size = "md",
  className,
  ...props
}) => {
  const Component = as === "a" ? "a" : "button";

  return (
 <Component
  href={as === "a" ? href : undefined}
  className={clsx(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-semibold",
    "transition-colors duration-300 ease-out",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
    sizes[size],
    variants[variant],
    className
  )}
  {...props}
>
  {/* Diagonal wipe background */}
  <span
    className={clsx(
      "absolute inset-[-40%] z-0",
      "translate-x-[-120%] translate-y-[120%] rotate-12",
      "transition-transform duration-700 ease-[cubic-bezier(.4,0,.2,1)]",
      "group-hover:translate-x-0 group-hover:translate-y-0",
      variant === "outline" && "bg-primary",
      variant === "primary" && "bg-white text-primary",
    )}
  />

  {/* Optional glow */}
  <span className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary/20 via-sky-400/20 to-primary/20 blur-xl" />

  {/* Content */}
  <span className={`relative z-10 flex items-center gap-2 transition-colors duration-300  ${variant === 'primary' ? 'group-hover:text-primary' : 'group-hover:!text-white'}`}>
    {Icon && (
      <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    )}
    {children}
  </span>
</Component>
  );
};

export default Button;