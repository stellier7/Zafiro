"use client";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function Button({ 
  children, 
  variant = "primary",
  href,
  onClick,
  className = ""
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 font-medium transition-all duration-300 rounded-sm text-base";
  
  const variants = {
    primary: "bg-sapphire text-white hover:bg-opacity-90",
    secondary: "bg-stone text-charcoal-deep hover:bg-opacity-90",
    outline: "border-2 border-stone text-stone hover:bg-graphite hover:border-white hover:text-white"
  };

  const Component = href ? "a" : "button";

  return (
    <Component
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Component>
  );
}
