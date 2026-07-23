"use client";

import { useState, useEffect, useRef } from "react";
import { Product } from "@/data/products";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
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
      className="group relative overflow-hidden bg-charcoal-deep"
    >
      {/* Badge for new/featured */}
      {product.new && (
        <div className="absolute top-4 right-4 z-10 bg-sapphire text-white text-xs uppercase tracking-wider px-3 py-1 font-medium">
          Nuevo
        </div>
      )}

      {/* Image with material reveal */}
      <div className="relative h-64 overflow-hidden">
        {/* PENDING: Real product images */}
        <div 
          className={`w-full h-full bg-stone/10 transition-transform duration-[3000ms] ease-in-out ${
            isInView ? 'scale-110' : 'scale-100'
          }`}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="text-xs uppercase tracking-wider text-sapphire mb-2 font-medium">
          {product.collection}
        </div>
        
        <h3 className="font-display text-xl md:text-2xl font-medium text-white mb-2">
          {product.name}
        </h3>
        
        <p className="text-stone text-sm md:text-base mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Specs */}
        <div className="space-y-2 mb-6 text-sm text-stone">
          <div className="flex justify-between">
            <span>Tamaños:</span>
            <span className="text-white">{product.sizes.join(", ")}</span>
          </div>
          <div className="flex justify-between">
            <span>Acabado:</span>
            <span className="text-white">{product.finish.join(", ")}</span>
          </div>
          <div className="flex justify-between">
            <span>Aplicaciones:</span>
            <span className="text-white">{product.applications.join(", ")}</span>
          </div>
        </div>

        <WhatsAppButton 
          message={`Hola, me interesa el producto ${product.name}`}
          variant="primary"
          className="w-full"
        >
          Solicitar cotización
        </WhatsAppButton>
      </div>
    </div>
  );
}
