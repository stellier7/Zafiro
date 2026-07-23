// Utility functions for Zafiro

import React from "react";
import { siteConfig } from "@/config/site";

// Generate WhatsApp URL
export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || siteConfig.whatsapp.message);
  const number = siteConfig.whatsapp.number.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${message}`;
}

// Generate Google Maps URL
export function getMapUrl(): string {
  const { lat, lng } = siteConfig.showroom.coordinates;
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

// Format phone number for display
export function formatPhone(phone: string): string {
  return phone;
}

// Intersection Observer hook for scroll animations
export function useInView(ref: React.RefObject<HTMLElement>, threshold = 0.1) {
  const [isInView, setIsInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, threshold]);

  return isInView;
}
