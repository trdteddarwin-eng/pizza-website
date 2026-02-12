import { BRAND } from "@/lib/brand";
import { PizzaSlice } from "./PizzaLogo";

export function Footer() {
  return (
    <footer className="bg-dark-olive text-cream border-t border-cream/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top section — large brand mark */}
        <div className="py-16 md:py-20 border-b border-cream/[0.06] text-center">
          <div className="flex justify-center mb-5">
            <PizzaSlice size={36} className="text-red" />
          </div>
          <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-3">
            VIVA LA PIZZA
          </h3>
          <p className="text-cream/30 text-sm tracking-[0.2em] uppercase">
            {BRAND.tagline}
          </p>
        </div>

        {/* Middle section — 4 columns */}
        <div className="py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: About */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-5">
              Sobre Nosotros
            </h4>
            <p className="text-cream/40 text-sm leading-relaxed">
              Pizza artesanal horneada con pasión desde {BRAND.since}. Cuatro ubicaciones en Ciudad de Panamá.
            </p>
          </div>

          {/* Col 2: Locations */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-5">
              Ubicaciones
            </h4>
            <ul className="space-y-2.5">
              {BRAND.locations.map((loc) => (
                <li key={loc.name}>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream/40 text-sm hover:text-cream transition-colors duration-300"
                  >
                    {loc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-5">
              Contacto
            </h4>
            <ul className="space-y-2.5 text-cream/40 text-sm">
              <li>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="hover:text-cream transition-colors duration-300"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-cream transition-colors duration-300"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>Lun — Dom: 11:00 AM – 10:00 PM</li>
            </ul>
          </div>

          {/* Col 4: Social */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold mb-5">
              Síguenos
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/40 text-sm hover:text-cream transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span>Instagram</span>
                  <span className="text-cream/20">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/40 text-sm hover:text-cream transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span>Facebook</span>
                  <span className="text-cream/20">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/40 text-sm hover:text-cream transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span>WhatsApp</span>
                  <span className="text-cream/20">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-cream/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/25 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Viva la Pizza. Todos los derechos reservados.
          </p>
          <p className="text-cream/15 text-xs tracking-wide">
            Panamá 🇵🇦
          </p>
        </div>
      </div>
    </footer>
  );
}
