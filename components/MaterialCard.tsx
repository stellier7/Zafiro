"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

interface MaterialCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
}

export function MaterialCard({ title, description, href }: MaterialCardProps) {
  const [isInView, setIsInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    const currentCard = cardRef.current;
    if (currentCard) {
      observer.observe(currentCard);
    }

    return () => {
      if (currentCard) {
        observer.unobserve(currentCard);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative overflow-hidden bg-charcoal-deep border-2 border-stone/30 hover:border-stone/60 transition-all duration-300"
    >
      {/* Image with material reveal */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        {/* PENDING: Real material images */}
        <div 
          className={`w-full h-full bg-stone/10 transition-transform duration-[3000ms] ease-in-out ${
            isInView ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <h3 className="font-display text-2xl md:text-3xl font-medium text-white mb-3">
          {title}
        </h3>
        <p className="text-stone text-base md:text-lg leading-relaxed mb-6">
          {description}
        </p>
        <Button 
          href={href}
          variant="outline"
          className="w-full group-hover:bg-sapphire group-hover:border-sapphire group-hover:text-white"
        >
          Explorar colección
        </Button>
      </div>
    </div>
  );
}
