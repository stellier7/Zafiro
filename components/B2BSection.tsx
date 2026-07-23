"use client";

import { siteConfig } from "@/config/site";
import { Button } from "./Button";

export function B2BSection() {
  return (
    <section id="b2b" className="py-20 md:py-32 bg-charcoal-deep">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-white mb-4">
            Soluciones para proyectos profesionales
          </h2>
          <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto">
            Acompañamos arquitectos, constructores y distribuidores con soluciones integrales para proyectos de cualquier escala.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Service 1 */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-sapphire/20 flex items-center justify-center">
              <div className="w-6 h-6 bg-sapphire" />
            </div>
            <h3 className="font-display text-2xl text-white">Asesoría técnica especializada</h3>
            <p className="text-stone leading-relaxed">
              Nuestro equipo técnico ofrece recomendaciones precisas de materiales según las 
              características específicas de cada proyecto, considerando tráfico, exposición y uso.
            </p>
          </div>

          {/* Service 2 */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-sapphire/20 flex items-center justify-center">
              <div className="w-6 h-6 bg-sapphire" />
            </div>
            <h3 className="font-display text-2xl text-white">Compras por volumen</h3>
            <p className="text-stone leading-relaxed">
              Condiciones especiales para proyectos de gran escala. Cotizaciones personalizadas, 
              garantía de disponibilidad y logística coordinada según cronograma de obra.
            </p>
          </div>

          {/* Service 3 */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-sapphire/20 flex items-center justify-center">
              <div className="w-6 h-6 bg-sapphire" />
            </div>
            <h3 className="font-display text-2xl text-white">Catálogos técnicos completos</h3>
            <p className="text-stone leading-relaxed">
              Acceso a fichas técnicas detalladas, muestras físicas y especificaciones para 
              documentación de proyecto e integración BIM.
            </p>
          </div>

          {/* Service 4 */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-sapphire/20 flex items-center justify-center">
              <div className="w-6 h-6 bg-sapphire" />
            </div>
            <h3 className="font-display text-2xl text-white">Soporte post-venta</h3>
            <p className="text-stone leading-relaxed">
              Acompañamiento durante instalación y seguimiento técnico posterior. Garantizamos 
              el resultado final de cada proyecto.
            </p>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-stone/20">
          <p className="text-stone mb-6">
            ¿Tienes un proyecto en mente? Conversemos sobre cómo podemos apoyarte.
          </p>
          <Button 
            href={`mailto:${siteConfig.b2b.email}`}
            variant="primary"
          >
            Contactar equipo comercial
          </Button>
        </div>
      </div>
    </section>
  );
}
