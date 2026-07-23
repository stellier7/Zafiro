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
      className="py-24 md:py-32 lg:py-40 bg-off-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-24 space-y-6"
        >
          <span className="inline-block text-sm font-medium text-slate-light uppercase tracking-wider px-4 py-2 bg-white rounded-full shadow-sm">
            Acabados destacados
          </span>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal leading-[1.05] max-w-3xl mx-auto">
            Materiales seleccionados
            <br className="hidden md:block" />
            por su excepcionalidad
          </h2>
        </motion.div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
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
          transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <a
            href="/catalogo"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-charcoal rounded-[16px] font-medium shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            Ver catálogo completo
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1] 
      }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-white rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Badge for new products */}
        {product.new && (
          <div className="absolute top-6 right-6 z-10 px-3 py-1 bg-charcoal text-white text-xs font-medium rounded-full">
            Nuevo
          </div>
        )}

        {/* Image with depth */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-stone-light via-white to-stone">
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={isHovered ? { scale: 1.08 } : { scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-center space-y-3">
              <div className="w-24 h-24 mx-auto bg-charcoal/5 rounded-[20px]" />
              <p className="text-xs text-slate-light font-medium">Material preview</p>
            </div>
          </motion.div>

          {/* Gradient overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-charcoal/10 to-transparent"
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-wider text-slate font-medium">
              {product.collection}
            </div>
            
            <h3 className="font-display text-xl md:text-2xl font-medium text-charcoal tracking-tight">
              {product.name}
            </h3>
            
            <p className="text-slate-light text-sm leading-relaxed line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* Specs - minimal design */}
          <div className="space-y-2 pt-2 border-t border-stone-light/30">
            <div className="flex justify-between text-xs">
              <span className="text-slate-light">Tamaños</span>
              <span className="text-slate font-medium">{product.sizes[0]}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-light">Acabado</span>
              <span className="text-slate font-medium">{product.finish[0]}</span>
            </div>
          </div>

          {/* CTA */}
          <a
            href={`https://wa.me/50412345678?text=${encodeURIComponent(`Hola, me interesa ${product.name}`)}`}
            className="block w-full text-center px-6 py-3 bg-charcoal text-white rounded-[12px] text-sm font-medium hover:bg-slate-dark transition-colors duration-300"
          >
            Solicitar cotización
          </a>
        </div>
      </div>
    </motion.div>
  );
}
