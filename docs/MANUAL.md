# Manual de usuario

Guía para editar este sitio o replicar su estructura. El sitio tiene dos páginas:

- `/`: el currículum (About, Experience, Skills, Education, Recognition).
- `/photography/`: el anexo de fotografía.

Está hecho con React y Vite, con CSS simple y sin librerías de UI.

## 1. Requisitos

- [Node.js](https://nodejs.org) 20 o superior (incluye `npm`).
- Git, si vas a clonar el repositorio.

## 2. Instalar y ejecutar

```bash
git clone https://github.com/JorgeSaurio/sitio-jorgesaurio.git
cd sitio-jorgesaurio
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente `http://localhost:5173`). Los cambios se ven al guardar, sin recargar.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera el sitio final en `dist/` |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar |

## 3. Estructura

```
index.html                  Página del currículum (entrada)
photography/index.html      Página de fotografía (entrada)
public/                     Archivos que se copian tal cual (favicon, fotos)
  photos/                   Aquí van las fotos
src/
  data.js                   TODO el contenido del sitio
  styles.css                Todos los estilos
  App.jsx                   Página del currículum
  PhotographyPage.jsx       Página de fotografía
  main.jsx, photography.jsx Arrancan cada página
  mount.jsx                 Carga fuentes y estilos comunes
  components/
    Layout.jsx              Cabecera + contenido + pie (compartido)
    Header.jsx              Nombre, contacto y menú
    Section.jsx             Bloque con título
    ExperienceList.jsx      Lista de experiencia laboral
    DetailList.jsx          Lista simple (educación, reconocimientos)
    Gallery.jsx             Grilla de fotos
vite.config.js              Declara las dos páginas
```

Regla general: **para cambiar textos solo se edita `src/data.js`**. Los componentes no contienen contenido.

## 4. Editar el contenido

Todo está en `src/data.js`, agrupado por bloque. Los textos van entre comillas simples `'...'`. Si un texto lleva apóstrofo, usa el apóstrofo tipográfico `’` o cambia las comillas por backticks.

### Perfil (cabecera y About)

```js
export const profile = {
  name: 'Jorge Soto Retamal',
  role: 'Computer engineering student · Python developer, data and BI',
  location: 'Santiago, Chile',
  summary: ['Primer párrafo de About.', 'Segundo párrafo.'],
}
```

`summary` acepta tantos párrafos como quieras.

### Contacto

```js
export const contact = {
  email: 'correo@ejemplo.com',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/usuario' },
    { label: 'GitHub', url: 'https://github.com/usuario' },
  ],
}
```

Para agregar otro enlace, suma un objeto `{ label, url }` a `links`.

### Experiencia

Cada trabajo tiene `role`, `org` y `period`. Después puede llevar **una** de estas dos formas:

```js
// a) Viñetas directas
{
  role: 'Cargo',
  org: 'Empresa',
  period: '2022 to 2024',
  points: ['Logro uno.', 'Logro dos.'],
},

// b) Varios proyectos dentro del mismo trabajo
{
  role: 'Cargo',
  org: 'Empresa',
  period: '2023 to present',
  projects: [
    { name: 'Proyecto', period: '2023 to 2024', points: ['Logro.'] },
  ],
},
```

El orden en la lista es el orden en pantalla (lo más reciente primero).

### Habilidades

```js
{ group: 'Languages', items: 'Python, Java, SQL' },
```

### Educación y reconocimientos

```js
{
  title: 'Título o premio',
  org: 'Institución',      // opcional
  period: '2025',          // opcional
  detail: 'Una línea de detalle.',
},
```

### Idiomas

```js
export const languages = 'Spanish: native · English: intermediate'
```

## 5. Cargar fotos

1. Copia las imágenes en `public/photos/` (por ejemplo `public/photos/valparaiso.jpg`).
2. En `src/data.js`, edita la lista `photos`:

```js
export const photos = [
  {
    src: 'photos/valparaiso.jpg',     // sin barra inicial
    alt: 'Cerros de Valparaíso al atardecer',
    caption: 'Valparaíso, 2025',      // opcional; vacío = sin pie de foto
    width: 1600,                      // tamaño real en píxeles
    height: 2000,
  },
]
```

- Una entrada con `src: null` muestra un marco vacío. Bórrala si no la necesitas.
- `alt` describe la foto para lectores de pantalla. No la dejes vacía en fotos reales.
- `width` y `height` evitan que la página salte mientras carga. En Windows se ven en *Propiedades > Detalles* del archivo.
- La grilla recorta todas las fotos a proporción 4:5. Para cambiarla, edita `aspect-ratio` en `.gallery__item img` dentro de `src/styles.css`.
- Recomendado: exportar a unos 1600 px del lado largo, en JPG o WebP, bajo 500 KB cada una.

Las fotos se cargan solo cuando el visitante llega a ellas (`loading="lazy"`).

## 6. Agregar, quitar o reordenar bloques del currículum

Los bloques están en `src/App.jsx`. Cada uno es un `<Section>`:

```jsx
<Section id="awards" title="Awards">
  <DetailList items={awards} />
</Section>
```

Para agregar un bloque:

1. Crea los datos en `src/data.js`: `export const awards = [ ... ]`.
2. Impórtalos al inicio de `App.jsx`: `import { ..., awards } from './data.js'`.
3. Agrega el `<Section>` donde quieras que aparezca.
4. Agrega el enlace al menú en `navGroups`, dentro de `App.jsx`: `{ href: '#awards', label: 'Awards' }`. El `href` debe ser `#` más el `id` del Section.

Para quitar un bloque, borra su `<Section>` y su enlace en `navGroups`. Para reordenarlos, mueve los `<Section>` y los enlaces.

`DetailList` sirve para cualquier lista de `{ title, org, period, detail }`. Si un bloque necesita otra forma, crea un componente nuevo en `src/components/` siguiendo el estilo de los existentes.

## 7. Agregar una página nueva

Ejemplo: una página `/talks/`.

1. Copia `photography/index.html` a `talks/index.html` y cambia el `<title>`, la `description` y el script a `/src/talks.jsx`.
2. Crea `src/talks.jsx`:

   ```js
   import { mount } from './mount.jsx'
   import TalksPage from './TalksPage.jsx'

   mount(TalksPage)
   ```

3. Crea `src/TalksPage.jsx` copiando `PhotographyPage.jsx` y cambiando su contenido.
4. Registra la página en `vite.config.js`, dentro de `input`:

   ```js
   talks: resolve(import.meta.dirname, 'talks/index.html'),
   ```

5. Enlázala desde el menú en `App.jsx`: `` { href: `${import.meta.env.BASE_URL}talks/`, label: 'Talks' } ``.

## 8. Cambiar el aspecto

Todo está en `src/styles.css`. Los valores globales están al inicio, en `:root`:

| Variable | Uso |
| --- | --- |
| `--font-display` | Títulos (Source Serif 4) |
| `--font-body` | Texto (Public Sans) |
| `--color-bg`, `--color-text` | Fondo y texto |
| `--color-muted` | Texto secundario (fechas, etiquetas) |
| `--color-line` | Líneas divisorias |
| `--color-accent` | Enlaces |
| `--space-1` a `--space-5` | Escala de espacios |

Hay un segundo bloque `:root` dentro de `@media (prefers-color-scheme: dark)` con los colores del modo oscuro. Si cambias un color, cambia también su versión oscura.

Para cambiar fuentes: instala otra con `npm install @fontsource-variable/nombre`, cambia los `import` en `src/mount.jsx` y actualiza las variables `--font-*`.

Criterios que sigue el diseño, por si quieres mantenerlo coherente:

- Un solo color de acento. Sin gradientes, sombras de brillo ni efecto vidrio.
- Listas y filas en vez de tarjetas.
- Textos en *sentence case* (solo la primera letra en mayúscula), sin flechas en enlaces y sin frases de marketing.
- Contraste de texto de al menos 4.5:1 (WCAG AA).
- Foco visible al navegar con teclado y respeto por `prefers-reduced-motion`.

## 9. Publicar

```bash
npm run build
```

Sube el contenido de `dist/` a cualquier hosting estático. No necesita servidor ni configuración de rutas, porque cada página es un archivo HTML real.

- **Netlify / Vercel / Cloudflare Pages**: conecta el repositorio, comando `npm run build`, carpeta `dist`.
- **GitHub Pages en `usuario.github.io/repositorio/`**: el sitio vive en una subcarpeta. Agrega `base` en `vite.config.js`:

  ```js
  export default defineConfig({
    base: '/repositorio/',
    // ...
  })
  ```

  Los enlaces internos y las fotos usan `import.meta.env.BASE_URL`, así que se ajustan solos. Si agregas enlaces internos nuevos, úsalo también.

## 10. Problemas comunes

| Síntoma | Causa probable |
| --- | --- |
| Pantalla en blanco o con un error superpuesto | Error de sintaxis en `data.js` (falta una coma o una comilla). Revisa la terminal donde corre `npm run dev`. |
| Una foto no aparece | `src` con barra inicial (`/photos/...`) o nombre de archivo distinto (mayúsculas incluidas). |
| Un enlace del menú no baja a su bloque | El `href` no coincide con el `id` del `<Section>`. |
| `npm run dev` dice que hay otro proceso de Vite | Ya hay un servidor corriendo. Usa ese, ciérralo, o usa otro puerto: `npx vite --port 5174`. |
