import {
  site,
  contact,
  socials,
  hours,
  footer,
  whatsappUrl,
} from "@/lib/content";
import { Phone, Mail, MapPin } from "@/components/ui/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contacto" className="grain relative overflow-hidden bg-primary text-white">
      {/* Borde superior tipo damero italiano (rojo/crema) */}
      <div
        className="checkerboard absolute inset-x-0 top-0 h-7 bg-cream"
        aria-hidden
      />

      <div className="container-px pb-10 pt-24 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
          {/* Marca + redes */}
          <div>
            <div className="mb-4 inline-flex rounded-2xl bg-cream p-3 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/logo.png"
                alt="Don Pietro Pizzería"
                className="h-16 w-auto"
              />
            </div>
            <p className="font-display text-3xl font-extrabold">
              {site.fullName}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
              {site.tagline}. Hecha con cariño en {site.city}.
            </p>
            <div className="mt-7 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-xs font-semibold transition-colors hover:bg-white hover:text-primary"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          {/* Páginas */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Páginas
            </p>
            <ul className="space-y-2.5">
              {footer.mainPages.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13px] text-white/85 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mb-4 mt-7 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Legal
            </p>
            <ul className="space-y-2.5">
              {footer.legalPages.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[13px] text-white/85 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Horarios */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Horarios
            </p>
            <ul className="space-y-2.5">
              {hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between gap-4 text-[13px] text-white/85"
                >
                  <span className="font-semibold text-white">{h.day}</span>
                  <span className="tabular-nums">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Contacto
            </p>
            <ul className="space-y-3 text-[13px] text-white/85">
              <li>
                <a
                  href={contact.phoneTel}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {contact.phoneLabel}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{contact.address}</span>
                </a>
              </li>
            </ul>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-[6px] bg-white px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-primary transition-transform hover:-translate-y-0.5"
            >
              Pedir por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-7 text-xs text-white/70 sm:flex-row">
          <p>
            © {year} {footer.copyright}. Todos los derechos reservados.
          </p>
          <p>Hecho con cariño en {site.city}.</p>
        </div>
      </div>
    </footer>
  );
}
