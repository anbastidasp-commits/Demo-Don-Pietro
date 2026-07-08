# Don Pietro Pizzería — Landing Page

Landing page premium (estilo *awwwards*, inspirada en la plantilla **Pizzaro**) para
Don Pietro Pizzería (Huancayo, Perú). Hecha con **Next.js 16 + TypeScript + Tailwind v4**,
animaciones con **Framer Motion + GSAP** y smooth scroll con **Lenis**.

## Cómo correr

```bash
npm install        # solo la primera vez
npm run dev        # desarrollo -> http://localhost:3000
npm run build      # build de producción
npm start          # servir el build
```

## Dónde editar el contenido

**Casi todo el texto, precios, datos y rutas de imagen están en un solo archivo:**

```
src/lib/content.ts
```

Busca los comentarios `// TODO reemplazar` para los datos de muestra que conviene
actualizar antes de publicar:

| Dato | Estado |
|------|--------|
| Teléfono, email, dirección, redes | ✅ reales (del brief) |
| **WhatsApp** (`contact.whatsapp`) | ⚠️ placeholder `51999999999` → pon el celular real con código país |
| **Precios / nombres de platos** | ⚠️ representativos → pon la carta real |
| **Enlace a la carta** (`site.menuPdf`) | ⚠️ placeholder → pon el link de Google Drive |
| **Horarios** (`hours`) | ⚠️ placeholder → pon los reales |
| **Reseñas** (`testimonials`) | ⚠️ placeholder → pon reseñas reales (Facebook/TripAdvisor) |
| **Cifras** (años, pizzas, etc.) | ⚠️ placeholder en `about.stats` |

## Imágenes

Están en `public/images/` con **nombres fijos** (`hero-1.jpg`, `signature-margherita.jpg`, …).
Para reemplazar una foto, simplemente **sobrescribe el archivo con el mismo nombre**.

- Son fotos de **Wikimedia Commons** (demostración). Los créditos/licencias están en
  `public/images/CREDITS.md`. **Para uso comercial real**, reemplázalas por fotos propias de
  Don Pietro (lo ideal) o respeta la atribución de cada licencia.
- Regenerar desde Commons: `python scripts/download-commons.py --force`
- Generar con **IA (Gemini)**: requiere `GEMINI_API_KEY` con *billing* habilitado en
  Google AI Studio. Con la cuota activa: `python scripts/generate-images.py`
  (el plan gratuito tiene cuota 0 para imágenes).

> Si una imagen falta, el sitio muestra un bloque de marca elegante en su lugar
> (nunca se rompe el diseño) — ver `src/components/ui/Media.tsx`.

## Estructura

```
src/
  app/            layout (fuentes + SEO), page (ensambla secciones), globals.css (tokens)
  components/
    providers/    SmoothScroll (Lenis+GSAP), Cursor, Preloader
    layout/       Navbar, Footer
    sections/     Hero, Marquee, About, Menu, Signature, Services, Gallery, Testimonials, Contact
    ui/           Button, Reveal, SplitText, Badge, Counter, Media, icons
  lib/            content.ts (datos), utils.ts
public/images/    fotos + CREDITS.md
scripts/          generadores/descargadores de imágenes
```

## Animaciones

Smooth scroll (Lenis), cursor personalizado, preloader de entrada, reveals por scroll,
parallax (hero/galería/about), **scroll horizontal fijado** en platillos estrella (GSAP),
contadores animados, marquees infinitos y carrusel de reseñas. Respeta
`prefers-reduced-motion`.

## Checklist antes de publicar

- [ ] Completar los `// TODO` de `src/lib/content.ts`
- [ ] Reemplazar fotos por imágenes propias de Don Pietro
- [ ] Configurar el WhatsApp real y el enlace de la carta
- [ ] Revisar en móvil (menú hamburguesa, swipe en platillos estrella)
- [ ] (Opcional) Rotar la `GEMINI_API_KEY` y favicon/logo propio
