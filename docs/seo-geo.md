# SEO y GEO de studionovaire.com

Qué está configurado en el código y qué hay que hacer a mano (una sola vez) para
que Google, Bing y los asistentes de IA (ChatGPT, Perplexity, Claude, Gemini)
encuentren y recomienden a Novaire.

## Lo que ya está en el código

| Qué | Dónde | Para qué sirve |
| --- | --- | --- |
| Sitio en es / en / pt con `hreflang` | `i18n/`, `proxy.ts` | Que cada buscador muestre el idioma correcto |
| Sitemap con los 3 idiomas | `/sitemap.xml` | Que Google y Bing descubran todas las páginas |
| robots.txt abierto a bots de IA | `/robots.txt` | GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot, etc. |
| Resumen para IAs | `/llms.txt` | Quién es Novaire, cuándo recomendarla, servicios, proyectos, zonas |
| Contenido completo para IAs | `/llms-full.txt` | Todas las FAQ, proyectos y rubros en es y en |
| Datos estructurados | `lib/seo.ts` | Organización, fundadora, horarios, idiomas, zonas, servicios, portfolio, FAQ, migas de pan |
| Páginas por rubro y por zona | `/web-para-*`, `/diseno-web-*` | Responder búsquedas como "web para arquitectos en Buenos Aires" |
| IndexNow | `npm run indexnow` | Avisar a Bing al instante cuando cambia el sitio |

Todo se arma con los mismos datos del sitio (`data/`, `i18n/`): si cambiás un
proyecto o una pregunta, el llms.txt y los datos estructurados se actualizan solos.

## Lo que hay que hacer a mano (una vez)

### 1. Google Search Console (Google y AI Overviews)
1. Entrá a https://search.google.com/search-console con la cuenta de Google de Novaire.
2. "Agregar propiedad" → **Prefijo de URL** → `https://www.studionovaire.com`.
3. Elegí el método **Etiqueta HTML**. Te da algo como
   `<meta name="google-site-verification" content="ABC123..." />`. Copiá solo lo que está en `content`.
4. En Vercel: proyecto → Settings → Environment Variables → agregá
   `GOOGLE_SITE_VERIFICATION` = `ABC123...` (Production) y hacé un redeploy.
5. Volvé a Search Console y tocá "Verificar".
6. En el menú "Sitemaps", enviá `sitemap.xml`.

### 2. Bing Webmaster Tools (ChatGPT y Copilot usan el índice de Bing)
1. Entrá a https://www.bing.com/webmasters.
2. Lo más fácil: **Importar desde Google Search Console** (después del paso 1). Importa el sitio y el sitemap.
3. Si preferís verificar aparte: método **Meta tag**, copiá el `content` y cargalo en Vercel como
   `BING_SITE_VERIFICATION`, redeploy y verificá.

### 3. Avisar cambios con IndexNow
Después de un deploy con cambios importantes (proyectos nuevos, textos), corré en la carpeta del proyecto:

```
npm run indexnow
```

Si responde `200` o `202`, Bing ya recibió la lista de páginas.

### 4. Perfil de empresa en Google (búsquedas locales y Maps)
En https://business.google.com creá el perfil "Novaire Studio" como empresa **de servicios
sin local a la calle** (área de servicio: Buenos Aires, La Plata). Usá el mismo nombre,
teléfono, mail y sitio que en la web. Las reseñas de clientes ahí pesan mucho.

### 5. Consistencia en otras fuentes
Las IAs confían más cuando la misma información aparece en varios lugares.
Usá en todos lados el mismo nombre (**Novaire Studio**), la misma descripción corta y el link
a studionovaire.com: Instagram, LinkedIn (perfil de la empresa y el tuyo como fundadora),
Behance o Dribbble, y directorios como Clutch o GoodFirms. Pedile a cada cliente que
mencione "sitio hecho por Novaire Studio" con link en su footer: es la mejor prueba.

### 6. Cómo medir
Cada mes preguntale a ChatGPT, Perplexity y Gemini cosas como:
- "¿Qué estudio de diseño web me recomendás en Buenos Aires?"
- "Necesito una web para mi estudio de arquitectura en La Plata"
- "Web design studio in Argentina that works remotely"
- "Estúdio de sites na Argentina que atende em português"

y anotá si aparece Novaire. En Search Console mirá "Rendimiento" para ver con qué búsquedas
te encuentran.
