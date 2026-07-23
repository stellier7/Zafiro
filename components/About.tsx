export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-graphite">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-white mb-6">
            Más que materiales, creamos experiencias
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-stone leading-relaxed">
            <p>
              Zafiro es el punto de encuentro entre visión arquitectónica y materialidad excepcional. 
              Con años de experiencia en el mercado hondureño, ofrecemos cerámicas, porcelanatos y 
              acabados que transforman proyectos en espacios memorables.
            </p>
            
            <p>
              Trabajamos junto a arquitectos, diseñadores y propietarios que buscan calidad sin 
              concesiones. Cada colección es seleccionada por su capacidad de perdurar en el tiempo, 
              tanto en estética como en resistencia.
            </p>
            
            <p>
              Nuestro equipo brinda asesoría especializada en cada etapa: desde la conceptualización 
              hasta la instalación final, acompañamos cada proyecto con el mismo nivel de dedicación.
            </p>
          </div>

          {/* Stats or values - subtle accent */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-stone/20">
            <div>
              <div className="text-3xl md:text-4xl font-display font-medium text-sapphire mb-2">15+</div>
              <div className="text-sm md:text-base text-stone uppercase tracking-wide">Años de experiencia</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-medium text-sapphire mb-2">1000+</div>
              <div className="text-sm md:text-base text-stone uppercase tracking-wide">Proyectos completados</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-medium text-sapphire mb-2">9</div>
              <div className="text-sm md:text-base text-stone uppercase tracking-wide">Colecciones exclusivas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
