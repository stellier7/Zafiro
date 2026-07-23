"use client";

import { getWhatsAppUrl } from "@/lib/utils";

interface WhatsAppButtonProps {
  message?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

export function WhatsAppButton({ 
  message, 
  children, 
  variant = "primary",
  className = ""
}: WhatsAppButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 font-medium transition-all duration-300 rounded-sm text-base";
  
  const variants = {
    primary: "bg-sapphire text-white hover:bg-opacity-90",
    secondary: "bg-stone text-charcoal-deep hover:bg-opacity-90",
    outline: "border-2 border-stone text-stone hover:bg-graphite hover:border-white hover:text-white"
  };

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
