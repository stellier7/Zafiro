// Collection data for Zafiro
// PENDING: Real collection data and images arriving this week

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string; // PLACEHOLDER URLs - will be replaced with real images
  slug: string;
  featured?: boolean;
}

export const collections: Collection[] = [
  {
    id: "marmol",
    name: "Mármol",
    description: "Elegancia atemporal en cada veta. Colecciones que capturan la sofisticación del mármol natural con la durabilidad de la cerámica contemporánea.",
    image: "/placeholder-marble.jpg",
    slug: "marmol",
    featured: true
  },
  {
    id: "piedra-natural",
    name: "Piedra Natural",
    description: "La textura de la naturaleza llevada al interior. Acabados que evocan paisajes naturales con la calidez de la piedra auténtica.",
    image: "/placeholder-stone.jpg",
    slug: "piedra-natural",
    featured: true
  },
  {
    id: "madera",
    name: "Madera",
    description: "Calidez orgánica sin compromiso. La belleza de la madera natural en formatos resistentes que transforman cualquier espacio.",
    image: "/placeholder-wood.jpg",
    slug: "madera",
    featured: true
  },
  {
    id: "cemento",
    name: "Cemento",
    description: "Modernidad industrial refinada. Superficies urbanas que dialogan entre lo crudo y lo sofisticado.",
    image: "/placeholder-concrete.jpg",
    slug: "cemento"
  },
  {
    id: "minimalista",
    name: "Minimalista",
    description: "Pureza en cada línea. Acabados neutros y contemporáneos donde menos es exponencialmente más.",
    image: "/placeholder-minimal.jpg",
    slug: "minimalista"
  },
  {
    id: "clasico",
    name: "Clásico",
    description: "Herencia y permanencia. Diseños que honran la tradición con proporciones perfectas y detalles cuidados.",
    image: "/placeholder-classic.jpg",
    slug: "clasico"
  },
  {
    id: "exterior",
    name: "Exterior",
    description: "Resistencia que inspira. Materiales diseñados para exteriores que unifican arquitectura y paisaje.",
    image: "/placeholder-exterior.jpg",
    slug: "exterior"
  },
  {
    id: "banos",
    name: "Baños",
    description: "Santuarios de bienestar. Colecciones completas que transforman el baño en una experiencia sensorial.",
    image: "/placeholder-bathroom.jpg",
    slug: "banos",
    featured: true
  },
  {
    id: "cocinas",
    name: "Cocinas",
    description: "Donde funcionalidad encuentra belleza. Acabados pensados para el corazón del hogar.",
    image: "/placeholder-kitchen.jpg",
    slug: "cocinas"
  }
];

export const getFeaturedCollections = () => collections.filter(c => c.featured);
export const getCollectionBySlug = (slug: string) => collections.find(c => c.slug === slug);
