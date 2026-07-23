"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { products } from "@/data/products";

type FilterType = "all" | "marble" | "color" | "matte" | "glossy" | "floor" | "wall";

const filters: { id: FilterType; label: string }[] = [
  { id: "all", label: "Más buscados" },
  { id: "marble", label: "Mármol" },
  { id: "color", label: "Combinaciones de color" },
  { id: "matte", label: "Mate" },
  { id: "glossy", label: "Brillante" },
  { id: "floor", label: "Piso" },
  { id: "wall", label: "Pared" },
];

export function ProductGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  // Simple filter logic - in production, this would be more sophisticated
  const filteredProducts = products.filter((product) => {
    if (activeFilter === "all") return product.featured;
    if (activeFilter === "marble") return product.collection.toLowerCase().includes("marmol");
    if (activeFilter === "matte") return product.finish.some(f => f.toLowerCase().includes("mate"));
    if (activeFilter === "glossy") return product.finish.some(f => f.toLowerCase().includes("brillante") || f.toLowerCase().includes("pulido"));
    if (activeFilter === "floor") return product.applications.some(a => a.toLowerCase().includes("piso"));
    if (activeFilter === "wall") return product.applications.some(a => a.toLowerCase().includes("pared"));
    return true;
  });

  return (
    <section 
      ref={ref}
      id="products"
      className="py-24 md:py-40 bg-white relative"
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-3 justify-center mb-16 md:mb-24"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`
                relative px-6 py-3 text-sm font-medium tracking-[-0.01em] rounded-full transition-all duration-300
                ${activeFilter === filter.id
                  ? "bg-charcoal text-white shadow-lg"
                  : "bg-off-white text-slate hover:bg-stone-light/30 hover:text-charcoal"
                }
              `}
            >
              {filter.label}
              {activeFilter === filter.id && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-charcoal rounded-full -z-10"
                  transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Show count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-center mt-12 text-sm text-slate-light"
        >
          {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <div className="bg-white rounded-[24px] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-stone-light/15 via-white to-stone/5">
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-32 h-32 bg-charcoal/5 rounded-[28px]" />
          </motion.div>

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-charcoal/5 to-transparent"
          />

          {/* New badge */}
          {product.new && (
            <div className="absolute top-4 right-4 px-4 py-1.5 bg-charcoal/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
              Nuevo
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-2">
          <h3 className="font-display text-xl font-medium text-charcoal tracking-tight">
            {product.name}
          </h3>
          
          <p className="text-sm text-slate-light">
            {product.collection}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
