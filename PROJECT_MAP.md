# PROJECT_MAP.md — Mapa del proyecto

> **Regla:** Leer este archivo ANTES de cualquier búsqueda en el proyecto. Si un cambio agrega, mueve, renombra o elimina archivos/carpetas (o cambia el propósito de algo listado aquí), actualizar este mapa en el mismo turno.
>
> Última actualización: 2026-12-23

## Qué es este proyecto

Sitio de documentación y portfolio **Beasty Components** (marca de bauflow) hecho con **Astro 5**. Documenta 3 assets de Unity: **Beasty Save System**, **Beasty Visual Novel** y **Beasty Console**; además presenta **Firepole** (app de Windows en GitHub, sin docs aquí). Bilingüe EN/ES (inglés es el idioma canónico; español es traducción humanizada). Se publica en GitHub Pages (`https://bauflowbeasty.github.io`) vía GitHub Actions. Búsqueda con Pagefind (se indexa en el build).

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo (localhost:4321) |
| `npm run build` | Build a `dist/` + índice Pagefind |
| `npm run preview` | Previsualizar el build |
| `npm run doc:links` | Verificar enlaces internos rotos (lee `dist/`: ejecutar DESPUÉS del build) |
| `npm run doc:index` | Regenerar `docs/DOC-INDEX.md` (índice de páginas y símbolos) |
| `npm run doc:sync` | Informar de qué documentación se ha quedado atrás respecto al proyecto Unity |
| `npm run doc:shots` | Regenerar `docs/SCREENSHOTS.md` (guion de capturas) desde las páginas + `docs/screenshots.json` |
| `npm run doc:pdf` | Generar los PDF de docs básicas por asset (lee `dist/`: ejecutar DESPUÉS del build) y copiarlos al proyecto Unity |
| `npm test` | Tests unitarios (`node --test tests/unit/`), incluida la guardia de contenido |
| `npm run test:dist` | Tests sobre el HTML generado (`tests/dist/`): ejecutar DESPUÉS del build |
| `npm run ui:check` | Revisión en navegador real del sitio construido (desbordes, errores JS, movimiento reducido) + capturas en `dist-shots/`: ejecutar DESPUÉS del build |
| `npm run content:baseline` | Regenerar la línea base de contenido (`tests/fixtures/content-baseline.json`) tras un cambio de texto INTENCIONADO |

## Estructura

```
astro.config.mjs          → Config Astro: site URL, Shiki con un solo tema oscuro (github-dark-default), plugin rehype-callouts
package.json              → Deps: astro 5, fuentes (Unbounded, Manrope, JetBrains Mono), pagefind, puppeteer-core
tsconfig.json             → Config TypeScript
HOW-TO-ADD-PROJECT.md     → Guía manual: cómo agregar un producto nuevo al sitio
FLUJO-DE-TRABAJO.md       → Guía para Álvaro: cómo se mantiene la doc entre los dos proyectos (referencia humana)
PROJECT_MAP.md            → Este archivo (sí se versiona en el repo)
CLAUDE.md                 → Reglas para Claude (solo local: está en .gitignore, no se sube al repo)

.claude/                  → (solo local: está en .gitignore, no se sube al repo)
├── settings.json         → Config del proyecto: hook PostToolUse que recuerda actualizar este mapa
├── settings.local.json   → Permisos locales (no se commitea)
├── hooks/project-map-reminder.mjs → Script del hook (detecta cambios estructurales)
├── skills/sync-docs/SKILL.md → Comando /sync-docs: actualizar las docs desde el proyecto Unity
└── skills/release/SKILL.md   → Comando /release: publicar una versión de un asset (changelog + números)

.github/workflows/deploy.yml  → CI: build + deploy a GitHub Pages

src/
├── content.config.ts     → Define la colección de contenido `docs` (schema del frontmatter)
├── content/docs/
│   ├── en/               → Docs en inglés (canónico) — 3 productos, 94 páginas
│   │   ├── beasty-save-system/    → getting-started/, guides/, advanced/, reference/, faq, troubleshooting, changelog, index
│   │   ├── beasty-visual-novel/   → getting-started/, authoring/, scripting/, world/, production/, reference/, faq, troubleshooting, changelog, index
│   │   │                            (1.1.0: authoring/screen-effects; world/layered-expressions, wardrobe,
│   │   │                            notifications-and-walkthrough, phone-screens)
│   │   └── beasty-console/   → guides/, reference/, getting-started, faq, changelog, index
│   └── es/               → Espejo 1:1 de en/ en español (mismas rutas y nombres de archivo)
├── data/
│   ├── products.ts       → Fuente de verdad de los productos: nombres, descripciones, links de tienda (+ widgetId),
│   │                       plataformas, destacado (`featured`), docs opcionales. Orden del array = orden del catálogo
│   ├── platforms.ts      → Plataformas posibles (Unity, Android, iOS, PC) y su orden en los filtros
│   ├── stores.ts         → Tiendas posibles (Asset Store, itch.io, Google Play, App Store, Steam, GitHub) y si tienen widget
│   ├── covers.ts         → getCover(id): portada de src/assets/covers/<id>.* (solo Vite)
│   ├── screenshots.ts    → getScreenshot(id, nombre, idioma): capturas de src/assets/screenshots/ (solo Vite)
│   ├── sidebars.ts       → Estructura de navegación lateral de las docs (por producto, EN y ES)
│   └── ui-strings.ts     → Strings de UI traducidos (labels, botones, textos fijos EN/ES); t() y tf() con {variables}
├── layouts/
│   ├── BaseLayout.astro  → Layout raíz: <head>, fuentes, theme-init, header/footer
│   └── DocLayout.astro   → Layout de páginas de docs: sidebar + contenido + TOC + CTA compra
├── pages/
│   ├── index.astro           → Portada EN (usa LandingPage.astro)
│   ├── contact.astro         → Página de contacto EN (usa ContactPage.astro)
│   ├── docs/[...slug].astro  → Ruta dinámica de todas las docs EN
│   ├── projects/[id].astro   → Página generada /projects/<id>/ para cada producto SIN docsEntry (hoy: firepole)
│   └── es/                   → index.astro + contact.astro + docs/[...slug].astro + projects/[id].astro (equivalentes ES)
├── components/
│   ├── LandingPage.astro     → Portada: HomeIntro → FeaturedProject → ProjectCatalog (filtros) → EcosystemNote — EN/ES
│   ├── ContactPage.astro     → Página de contacto: formulario de soporte vía Web3Forms — compartida EN/ES
│   ├── ProjectPage.astro     → Página de proyecto sin docs: cabecera roja (portada, versión, plataformas, tiendas), descripción,
│   │                           «Dónde conseguirlo» y «Otros proyectos»
│   ├── ScreenshotGallery.astro → Capturas de la página de proyecto (campo `screenshots` del producto)
│   ├── Header.astro / Footer.astro → Cabecera: logo · Proyectos · Contacto · búsqueda · idioma · tema. Pie con tagline
│   ├── ProjectsMenu.astro    → Desplegable «Proyectos» (<details>, funciona sin JS) con miniatura de cada proyecto
│   ├── SiteSearch.astro      → Búsqueda global Pagefind en un diálogo: Ctrl/⌘ K; carga Pagefind al abrirse por 1.ª vez
│   ├── DocSidebar.astro      → Sidebar de docs: ProjectSwitcher + grupos (hover con barra roja, página activa marcada)
│   ├── ProjectSwitcher.astro → Selector de proyecto del lateral (<details>, se despliega en el propio lateral)
│   ├── TableOfContents.astro → TOC de la página actual
│   ├── BuyCta.astro / StoreButtons.astro → Botones de compra: una pastilla con logo por tienda (negras dentro de .on-brand)
│   ├── StoreLogo.astro       → Logo monocromo de cada tienda (Simple Icons, CC0) o bolsa genérica
│   ├── WhereToGet.astro      → «Dónde conseguirlo» (solo en el índice de cada proyecto): widgets con permiso + resto de tiendas;
│   │                           fuera de Pagefind y del PDF (build-pdf.mjs la elimina)
│   ├── StoreWidget.astro     → Widget oficial de una tienda tras una fachada local (enlace sin JS; iframe al pulsar)
│   ├── Cover.astro           → Portada 315:250 de un proyecto (thumb/card/hero) o marcador con la inicial si no hay imagen
│   ├── PlatformBadges.astro  → Etiquetas de plataforma (Unity, Android, iOS, PC)
│   ├── ProjectCard.astro     → Tarjeta del catálogo (portada, nombre, lema, plataformas) con inclinación 3D «modo juego»
│   ├── ProjectCatalog.astro  → Rejilla de tarjetas + filtros por plataforma generados de los datos (ocultos sin JS o
│   │                           con una sola plataforma); el destacado se oculta en «Todo»
│   ├── LangSwitch.astro / ThemeToggle.astro → Cambio idioma / tema claro-oscuro
│   ├── HomeIntro.astro       → Entrada de la portada: textos hero.* y dos botones (sin maqueta de código)
│   ├── FeaturedProject.astro → Proyecto destacado: bloque rojo de marca, portada grande, «NUEVO · vX», tiendas, foco de luz
│   └── EcosystemNote.astro   → «Cómo encajan»: textos ecosystem.* + diagrama visual con portadas y flechas (incluye/opcional)
├── styles/
│   ├── tokens.css        → Design tokens (paleta «Rojo protagonista», espaciado, tipografía, easing) — base del
│   │                       sistema visual; el contraste AA lo vigila tests/unit/contrast.test.mjs
│   ├── motion.css        → Keyframes «modo juego» (rise, pop, slam, spin-in, wiggle, squash), utilidad .reveal
│   │                       y la regla global de prefers-reduced-motion
│   ├── base.css / typography.css → Reset + tipografía global
│   ├── landing.css       → Ritmo vertical entre las secciones de la portada
│   └── doc.css           → Docs «Limpia»: rombo rojo en h2, enlaces, código inline, bloques de código oscuros con
│                           cabecera, callouts nota/advertencia, paginador, «Otros proyectos»
├── lib/                  → Lógica pura, sin Astro (la prueban los tests con Node):
│   ├── catalog.ts        → getFeatured, platformFilters, isCardVisible, projectHref
│   ├── widgets.ts        → URLs y tamaños de los widgets de Asset Store e itch.io por tema
│   └── consent.ts        → Permiso del visitante para cargar widgets (localStorage, nunca lanza)
├── scripts/theme-init.js → Anti-flash de tema (se ejecuta inline antes del render)
├── scripts/details-dismiss.ts → Cierra los <details data-dismiss> con Esc / clic fuera (menús desplegables)
├── scripts/store-widgets.ts → Carga los widgets con permiso (recordar/retirar), variante clara/oscura según el tema
├── scripts/code-blocks.ts → Cabecera con lenguaje + botón Copiar en los bloques de código de las docs
├── plugins/rehype-callouts.mjs → En el build: > **Note**/**Nota** → callout--note; **Warning**/**Advertencia**/**Important** → callout--warn
├── scripts/juice.ts      → Efectos de puntero: attachTilt (inclinación 3D), attachSpotlight, tiltAngles
└── assets/               → logo-on-dark.svg, logo-on-light.svg
    ├── covers/           → Portada de cada proyecto: <id del producto>.png
    └── screenshots/      → Capturas de las páginas de proyecto: <id>/<nombre>-<en|es>.png

public/
└── docs-images/          → Capturas usadas en las docs, por producto (beasty-save-system/, beasty-visual-novel/, beasty-console/)

scripts/
├── check-links.mjs       → Chequeo de enlaces internos (lee dist/)
├── doc-index.mjs         → Genera docs/DOC-INDEX.md a partir de las páginas EN
├── sync-check.mjs        → Informa de desincronización con el proyecto Unity (changelogs + Plastic)
├── screenshots.mjs       → GENERA docs/SCREENSHOTS.md cruzando las páginas con docs/screenshots.json
├── build-pdf.mjs         → GENERA un PDF de docs básicas por asset desde dist/ (npm run doc:pdf, tras build)
│                           y lo copia a Assets/BeastyComponents/<asset>/ del proyecto Unity
├── content-baseline.mjs  → Línea base del contenido (ui-strings, textos de products.ts, huella de docs) para
│                           la guardia de contenido; `npm run content:baseline` la regenera
├── ui-check.mjs          → `npm run ui:check` (tras build): abre dist/ en Chrome a 375/768/1280 y en tema
│                           claro/oscuro; falla si hay scroll horizontal, errores JS o animaciones con
│                           movimiento reducido; capturas en dist-shots/ (ignorado). Opciones: --consent,
│                           --routes a/,b/ (sin barra inicial en Git Bash)
└── lib/
    ├── chrome.mjs        → findChrome(): Chrome/Edge del sistema o BEASTY_CHROME (lo usan PDF y ui-check)
    └── serve-dist.mjs    → serveDist(dir): servidor estático mínimo para revisar dist/

tests/
├── unit/                 → Tests `node --test` (lógica pura; Node 24 importa .ts directamente)
│   └── content-guard.test.mjs → Falla si cambia cualquier texto existente (rework visual = sin cambios de contenido)
├── dist/                 → Tests sobre dist/ tras el build; helpers.mjs: page(ruta), count(html, re)
└── fixtures/content-baseline.json → GENERADO por content:baseline

docs/  (documentación INTERNA del repo, no se publica)
├── changelogs/           → Copia EXACTA de los changelogs de los assets (SaveSystem, VN, Console): registra lo
│                           ya documentado; lo que está en Unity y no aquí lo marca `doc:sync` como pendiente
├── DOC-INDEX.md          → GENERADO: página → secciones, y símbolo → páginas que lo documentan
├── sync-state.json       → Config de sync-check.mjs: ruta del proyecto Unity, cm.exe, assets
├── specs/2026-07-13-portada-marca-y-humanizacion-es-design.md → Spec de la portada/marca y la
│                           humanización ES: referencia viva de la terminología ES unificada
├── specs/2026-11-01-rework-visual-design.md → Spec del rework visual (paleta «Rojo protagonista»,
│                           movimiento «modo juego», portada destacado+catálogo, widgets de tienda,
│                           escalado a muchos proyectos). Maquetas en .superpowers/ (local, ignorado)
├── plans/2026-11-01-rework-visual.md → Plan de implementación del rework visual (12 tareas, rama Develop)
├── GUIA-ESTILO-DOCS.md   → Norma de estilo/estructura para toda página nueva o edición de prosa (EN canónico)
├── screenshots.json      → Catálogo de capturas: por imagen, prioridad, desde qué vista se toma y qué debe verse
├── SCREENSHOTS.md        → GENERADO (`npm run doc:shots`): guion de las 192 capturas, por producto y página
├── SCREENSHOTS-PENDIENTES.md → GENERADO (mismo comando): solo las capturas por hacer — las ⬜ pendientes
│                           y las 🔁 a rehacer (fichas con campo `rehacer` en screenshots.json: PNG tomado
│                           pero desactualizado; el campo se quita al sustituir el PNG)
└── GUIA-CAPTURAS.pdf     → Guía paso a paso (ES) para el colaborador externo que toma las capturas:
                            clonar, normas, flujo con doc:shots y entrega. Para enviar tal cual.

dist/                     → Salida del build (generado, no editar)
dist-pdf/                 → Salida de `npm run doc:pdf` (generado, no se commitea)
```

## Relación con el proyecto Unity

**Este repositorio es la única copia de la documentación** (desde 2026-07-21). El proyecto Unity real,
`E:\Beasty\BeastyVisualNovel`, ya no guarda documentación: su carpeta `Documentation/` se vació y solo
queda un `README.md` que apunta aquí. Antes había un árbol canónico duplicado ahí, y las dos copias se
desincronizaron en silencio en ambos sentidos.

Lo que sigue viviendo en el proyecto Unity, en `Assets/BeastyComponents/<asset>/` (es lo que viaja dentro
del `.unitypackage`):

| Archivo | Papel |
|---|---|
| `<Asset>_CHANGELOG.md` | **Canal de traspaso**: lo que se anota ahí (con detalle mientras la versión está `unreleased`) es lo que hay que documentar aquí. Tras documentarlo se copia tal cual a `docs/changelogs/`. Las páginas `<producto>/changelog.md` (EN + ES) llevan solo un **resumen** New/Improved/Fixed (ver `docs/GUIA-ESTILO-DOCS.md`); al publicar, `/release` sustituye el detalle del canónico por ese resumen. |
| `README.md` | Presentación corta del paquete. |
| `<Asset>_LICENSE.md` | Licencia. |

El proyecto Unity tiene además su propio mapa de código, `docs/codemap/CODEMAP.md` (autogenerado, un archivo
por ensamblado), útil para localizar el código detrás de un cambio. Está bajo **Plastic SCM**, no git.

### Flujo de actualización

1. Álvaro cambia código en el proyecto Unity y anota el cambio en el `CHANGELOG` del asset.
2. Aquí se ejecuta el comando **`/sync-docs`** (`.claude/skills/sync-docs/SKILL.md`), que detecta lo
   pendiente con `npm run doc:sync`, localiza las páginas con `docs/DOC-INDEX.md`, edita EN + ES, y
   verifica con build + `doc:links` + `doc:index`.
3. Al publicar una versión: comando **`/release`** (`.claude/skills/release/SKILL.md`). Cada asset se
   versiona por separado; el sitio describe siempre la última versión (no hay docs versionadas); al publicar
   se elimina la sección `### Pre-release changes` del changelog. El número de versión vive en 4 sitios
   (changelog y README del asset en Unity, `products.ts`, páginas de changelog) y `npm run doc:sync`
   comprueba que coinciden.

Convención que sigue el contenido migrado del árbol antiguo (la migración one-shot ya se retiró):
H1 → `title`, enlaces relativos → rutas absolutas, imágenes → `/docs-images/<producto>/`.

## Reglas clave del proyecto

- **EN es canónico**: todo cambio de contenido se hace primero en `src/content/docs/en/` y luego se refleja en `es/` (misma ruta de archivo).
- **Un producto nuevo** requiere: `src/data/products.ts` (con `platforms`, tiendas y, si tiene docs, `docsEntry`) y su portada en `src/assets/covers/<id>.png`; si tiene docs, además contenido en `en/` y `es/` y su menú en `src/data/sidebars.ts`. Sin docs, su página `/projects/<id>/` se genera sola. Ver `HOW-TO-ADD-PROJECT.md`.
- **La navegación lateral NO se genera sola**: agregar una página nueva exige registrarla en `src/data/sidebars.ts` (EN y ES).
- **Para saber qué página documenta algo, usar `docs/DOC-INDEX.md`**, no abrir las 94 páginas: su índice
  inverso va de símbolo (`MigratedFrom`, `BeastySaveLog`…) a página. Son 65 KB: buscar con Grep, no leerlo
  entero. Regenerarlo con `npm run doc:index` después de tocar contenido.
- **Capturas**: cada imagen enlazada en una página tiene su ficha en `docs/screenshots.json` (prioridad,
  vista de Unity desde la que se toma, y qué estado hay que montar antes de disparar). Al documentar algo
  que se ve mejor en imagen se enlaza la captura en EN y ES aunque el PNG no exista todavía — se oculta
  sola al renderizar — y se regenera el guion con `npm run doc:shots`.
- **Terminología ES**: unificada según spec `docs/specs/2026-07-13-portada-marca-y-humanizacion-es-design.md` (p. ej. «cifrado», no «encriptación»).
