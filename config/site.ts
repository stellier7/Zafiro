// Site configuration for Zafiro
// PENDING: Real values arriving this week

export const siteConfig = {
  name: "Zafiro",
  description: "Acabados arquitectónicos de lujo en Honduras",
  
  // PENDING: Real WhatsApp number
  whatsapp: {
    number: "+50412345678", // PLACEHOLDER
    message: "Hola, me interesa información sobre los productos de Zafiro"
  },
  
  // PENDING: Real showroom details
  showroom: {
    name: "Showroom Zafiro",
    address: "Calle Principal, Tegucigalpa, Honduras", // PLACEHOLDER
    hours: {
      weekdays: "Lunes a Viernes: 8:00 AM - 6:00 PM",
      saturday: "Sábado: 9:00 AM - 5:00 PM", 
      sunday: "Domingo: Cerrado"
    },
    // PENDING: Real coordinates
    coordinates: {
      lat: 14.0723, // PLACEHOLDER - Tegucigalpa approximate
      lng: -87.1921
    },
    phone: "+504 1234-5678", // PLACEHOLDER
    email: "info@zafiro.hn" // PLACEHOLDER
  },
  
  social: {
    // PENDING: Real social media handles
    instagram: "https://instagram.com/zafiro.hn",
    facebook: "https://facebook.com/zafiro.hn"
  },
  
  // B2B Contact
  b2b: {
    email: "comercial@zafiro.hn", // PLACEHOLDER
    phone: "+504 1234-5679" // PLACEHOLDER
  }
} as const;

export type SiteConfig = typeof siteConfig;
