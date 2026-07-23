"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { getFeaturedProducts } from "@/data/products";

export function ProductCatalog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const featured = getFeaturedProducts();

  return (
    <section 
      ref={ref}
      id="catalog"
      className="py-32 md:py-48 bg-off-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-32 space-y-8"
        >
          <span className="inline-block text-xs font-medium text-slate-light uppercase tracking-[0.2em] px-5 py-2.5 bg-white rounded-full shadow-sm">
            Destacados
          </span>
          
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-[-0.02em] text-charcoal leading-[1] max-w-3xl mx-auto">
            Materiales excepcionales
          </h2>
        </motion.div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-16">
          {featured.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <a
            href="/catalogo"
            className="inline-flex items-center gap-2.5 px-10 py-5 bg-white text-charcoal text-[15px] font-medium tracking-[-0.01em] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 rounded-full"
          >
            Catálogo completo
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({ 
  product, 
  index, 
  isInView 
}: { 
  product: any; 
  index: number; 
  isInView: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1] 
      }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-white rounded-[28px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
        {/* Badge */}
        {product.new && (
          <div className="absolute top-6 right-6 z-10 px-4 py-1.5 bg-charcoal text-white text-xs font-medium rounded-full">
            Nuevo
          </div>
        )}

        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-stone-light/20 via-white to-stone/10">
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={isHovered ? { scale: 1.08 } : { scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-28 h-28 bg-charcoal/5 rounded-[24px]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-charcoal/5 to-transparent"
          />
        </div>

        {/* Content - minimal */}
        <div className="p-7 space-y-5">
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-[0.15em] text-slate font-medium">
              {product.collection}
            </div>
            
            <h3 className="font-display text-xl md:text-2xl font-medium text-charcoal tracking-tight">
              {product.name}
            </h3>
          </div>

          {/* Specs - ultra minimal */}
          <div className="flex gap-4 text-xs text-slate-light pt-3 border-t border-stone-light/20">
            <span>{product.sizes[0]}</span>
            <span>•</span>
            <span>{product.finish[0]}</span>
          </div>

          {/* CTA */}
          <a
            href={`https://wa.me/50412345678?text=${encodeURIComponent(`Info: ${product.name}`)}`}
            className="block w-full text-center px-6 py-4 bg-charcoal text-white text-sm font-medium tracking-[-0.01em] hover:bg-slate-dark transition-colors duration-300 rounded-full"
          >
            Cotizar
          </a>
        </div>
      </div>
    </motion.div>
  );
}
