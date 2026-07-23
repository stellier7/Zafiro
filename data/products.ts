// Product data for Zafiro
// PENDING: Real product data and images arriving this week

export interface Product {
  id: string;
  name: string;
  collection: string; // Collection slug
  description: string;
  image: string; // PLACEHOLDER URLs
  sizes: string[]; // e.g. ["60x60cm", "60x120cm"]
  finish: string[]; // e.g. ["Mate", "Brillante", "Satinado"]
  applications: string[]; // e.g. ["Piso", "Pared", "Exterior"]
  technical: {
    material: string;
    thickness: string;
    resistance: string;
    absorption: string;
  };
  featured?: boolean;
  new?: boolean;
}

export const products: Product[] = [
  // Mármol Collection
  {
    id: "carrara-elegance",
    name: "Carrara Elegance",
    collection: "marmol",
    description: "Inspirado en el mármol de Carrara italiano, con vetas grises sutiles sobre fondo blanco luminoso.",
    image: "/placeholder-carrara.jpg",
    sizes: ["60x60cm", "60x120cm", "80x80cm"],
    finish: ["Pulido", "Mate"],
    applications: ["Piso", "Pared", "Encimera"],
    technical: {
      material: "Porcelanato",
      thickness: "10mm",
      resistance: "Clase 5",
      absorption: "< 0.5%"
    },
    featured: true
  },
  {
    id: "calacatta-luxe",
    name: "Calacatta Luxe",
    collection: "marmol",
    description: "Dramáticas vetas doradas sobre blanco puro. El lujo del Calacatta en formato técnico.",
    image: "/placeholder-calacatta.jpg",
    sizes: ["60x120cm", "120x120cm"],
    finish: ["Pulido"],
    applications: ["Pared", "Encimera"],
    technical: {
      material: "Porcelanato",
      thickness: "12mm",
      resistance: "Clase 5",
      absorption: "< 0.5%"
    },
    new: true
  },
  
  // Madera Collection
  {
    id: "roble-nordico",
    name: "Roble Nórdico",
    collection: "madera",
    description: "Madera clara con vetas naturales. Calidez escandinava en cerámica de alta resistencia.",
    image: "/placeholder-oak.jpg",
    sizes: ["20x120cm", "30x120cm"],
    finish: ["Mate"],
    applications: ["Piso", "Pared"],
    technical: {
      material: "Cerámica esmaltada",
      thickness: "10mm",
      resistance: "Clase 4",
      absorption: "< 3%"
    },
    featured: true
  },
  {
    id: "nogal-profundo",
    name: "Nogal Profundo",
    collection: "madera",
    description: "Tonos ricos y oscuros del nogal americano. Sofisticación natural.",
    image: "/placeholder-walnut.jpg",
    sizes: ["20x120cm", "30x120cm"],
    finish: ["Mate", "Satinado"],
    applications: ["Piso", "Pared"],
    technical: {
      material: "Cerámica esmaltada",
      thickness: "10mm",
      resistance: "Clase 4",
      absorption: "< 3%"
    }
  },
  
  // Cemento Collection
  {
    id: "cemento-urbano",
    name: "Cemento Urbano",
    collection: "cemento",
    description: "Gris medio con textura industrial sutil. Modernidad sin fecha de caducidad.",
    image: "/placeholder-concrete.jpg",
    sizes: ["60x60cm", "60x120cm", "80x80cm"],
    finish: ["Mate"],
    applications: ["Piso", "Pared", "Exterior"],
    technical: {
      material: "Porcelanato",
      thickness: "10mm",
      resistance: "Clase 5",
      absorption: "< 0.5%"
    },
    featured: true,
    new: true
  },
  
  // Piedra Natural Collection
  {
    id: "travertino-crema",
    name: "Travertino Crema",
    collection: "piedra-natural",
    description: "Piedra travertino con cálidos tonos crema y textura natural característica.",
    image: "/placeholder-travertine.jpg",
    sizes: ["40x60cm", "60x60cm"],
    finish: ["Natural", "Relleno"],
    applications: ["Piso", "Pared", "Exterior"],
    technical: {
      material: "Cerámica",
      thickness: "10mm",
      resistance: "Clase 4",
      absorption: "< 3%"
    }
  },
  {
    id: "pizarra-negra",
    name: "Pizarra Negra",
    collection: "piedra-natural",
    description: "Negro profundo con vetas y textura de pizarra auténtica. Drama natural.",
    image: "/placeholder-slate.jpg",
    sizes: ["30x60cm", "60x60cm"],
    finish: ["Natural"],
    applications: ["Piso", "Pared", "Exterior"],
    technical: {
      material: "Porcelanato",
      thickness: "10mm",
      resistance: "Clase 5",
      absorption: "< 0.5%"
    },
    featured: true
  },
  
  // Baños Collection
  {
    id: "spa-serenity",
    name: "Spa Serenity",
    collection: "banos",
    description: "Blanco suave con textura sutil. Diseñado para crear santuarios de calma.",
    image: "/placeholder-spa.jpg",
    sizes: ["30x90cm", "60x120cm"],
    finish: ["Mate", "Satinado"],
    applications: ["Pared", "Piso"],
    technical: {
      material: "Porcelanato",
      thickness: "10mm",
      resistance: "Clase 4",
      absorption: "< 0.5%"
    },
    new: true
  },
  
  // Cocinas Collection
  {
    id: "metro-blanco",
    name: "Metro Blanco",
    collection: "cocinas",
    description: "Clásico azulejo metro en blanco brillante. Atemporal y versátil.",
    image: "/placeholder-metro.jpg",
    sizes: ["10x20cm", "10x30cm"],
    finish: ["Brillante"],
    applications: ["Pared"],
    technical: {
      material: "Cerámica esmaltada",
      thickness: "8mm",
      resistance: "Clase 3",
      absorption: "< 10%"
    }
  },
  
  // Minimalista Collection
  {
    id: "pure-white",
    name: "Pure White",
    collection: "minimalista",
    description: "Blanco absoluto sin vetas. La base perfecta para espacios minimalistas.",
    image: "/placeholder-white.jpg",
    sizes: ["60x60cm", "60x120cm", "120x120cm"],
    finish: ["Mate", "Pulido"],
    applications: ["Piso", "Pared"],
    technical: {
      material: "Porcelanato",
      thickness: "10mm",
      resistance: "Clase 5",
      absorption: "< 0.5%"
    },
    featured: true
  }
];

export const getFeaturedProducts = () => products.filter(p => p.featured);
export const getNewProducts = () => products.filter(p => p.new);
export const getProductsByCollection = (collectionSlug: string) => 
  products.filter(p => p.collection === collectionSlug);
