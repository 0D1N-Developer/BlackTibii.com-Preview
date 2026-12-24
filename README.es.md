<p align="center">
  <img src="assets/banner.webp" alt="BlackTibii.com — plataforma oficial de un artista independiente: música, shows, merch y fans" width="100%">
</p>

<p align="center">
  <a href="README.md">Read in English</a> ·
  <a href="https://0d1n-developer.github.io/BlackTibii.com-Preview/">Vista previa estática en línea</a> ·
  <strong>blacktibii.com</strong> (próximamente)
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-8.3-777BB4?logo=php&logoColor=white" alt="PHP 8.3">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white" alt="MySQL 8">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript sin frameworks">
  <img src="https://img.shields.io/badge/Stripe-Checkout_%2B_webhooks-635BFF?logo=stripe&logoColor=white" alt="Stripe">
  <img src="https://img.shields.io/badge/PWA-instalable-5A0FC8?logo=pwa&logoColor=white" alt="PWA">
  <img src="https://img.shields.io/badge/Leaflet-mapas-199900?logo=leaflet&logoColor=white" alt="Leaflet">
  <img src="https://img.shields.io/badge/Chart.js-dashboards-FF6384?logo=chartdotjs&logoColor=white" alt="Chart.js">
  <img src="https://img.shields.io/badge/estado-pre--lanzamiento-D42426" alt="Pre-lanzamiento">
</p>

> **Este es un repositorio de vista previa.** BlackTibii.com se desarrolla en un **repositorio privado** por motivos de seguridad y confidencialidad, así que aquí no se publica código fuente. Este repo muestra qué hace la plataforma y cómo se construyó: capturas, arquitectura y puntos clave de ingeniería. Las cuentas de fans, donaciones, mensajes y estadísticas de las capturas son **datos de demostración ficticios**; la música, las fotos y el arte pertenecen a Black Tibii.

---

## ¿Qué es BlackTibii.com?

BlackTibii.com es el sitio oficial y la plataforma de fans de **Black Tibii**, músico independiente y bajista de Manzanillo, Colima, México. Es mucho más que una página de presentación: reúne la música, los shows, el merch y la historia del artista con una **comunidad de fans** que tiene su propio ranking, niveles, insignias, una tienda de cosméticos y un resumen anual.

| Área | Qué cubre |
|---|---|
| **Sitio público** | Lanzamientos con previews de 30 segundos, eventos con mapa, un feed estilo red social, tienda de merch, biografía, línea del tiempo y crew. |
| **Comunidad de fans** | Cuentas, perfiles, likes y comentarios, ranking Top Fans, 12 niveles de fan, 53 insignias, títulos mensuales y un *Wrapped* anual. |
| **Economía de fans** | Tres monedas (Tibii XP, Tibii Cents y Tibii Coins) y una tienda digital con más de 180 cosméticos de perfil. |
| **Donaciones** | Stripe Checkout con meta mensual, ranking de donadores, muro de agradecimiento y Tibii Coins como recompensa. |
| **Panel de administración** | Cada sección del sitio es editable, con 7 roles administrativos, permisos por módulo, moderación, analítica y un Security Center. |

## Capturas

> El sitio aparece con su **tema de temporada navideño** activo. Los colores y los temas de temporada se cambian desde el panel, sin tocar código.

### Sitio público

<p>
  <img src="assets/screenshots/web-home.webp" width="49%" alt="Inicio con carrusel principal">
  <img src="assets/screenshots/web-home-music.webp" width="49%" alt="Plataformas de música, redes sociales y galería">
</p>
<p>
  <img src="assets/screenshots/web-about.webp" width="49%" alt="Sobre mí con perfil y carrusel de fotos">
  <img src="assets/screenshots/web-about-bio.webp" width="49%" alt="Biografía con enlaces para escuchar y videos">
</p>
<p>
  <img src="assets/screenshots/web-about-crew.webp" width="49%" alt="Árbol del crew con roles">
  <img src="assets/screenshots/web-gallery.webp" width="49%" alt="Galería multimedia con fotos, videos y audio">
</p>
<p>
  <img src="assets/screenshots/web-releases.webp" width="49%" alt="Lanzamientos: álbumes, EP y sencillos">
  <img src="assets/screenshots/web-release.webp" width="49%" alt="Página de álbum con tracklist y previews de audio">
</p>
<p>
  <img src="assets/screenshots/web-events.webp" width="49%" alt="Eventos con filtros, flyers y mapa de shows anteriores">
  <img src="assets/screenshots/web-feed.webp" width="49%" alt="Feed con los fans más interactivos y las publicaciones populares">
</p>
<p>
  <img src="assets/screenshots/web-store.webp" width="49%" alt="Tienda de merch con filtros y calificaciones">
  <img src="assets/screenshots/web-product.webp" width="49%" alt="Producto con tallas y reseñas">
</p>
<p>
  <img src="assets/screenshots/web-donations.webp" width="49%" alt="Donaciones con Stripe, meta mensual y recompensa en Tibii Coins">
  <img src="assets/screenshots/web-login.webp" width="49%" alt="Inicio de sesión">
</p>

### Comunidad de fans

<p>
  <img src="assets/screenshots/web-topfans.webp" width="49%" alt="Podio de Top Fans">
  <img src="assets/screenshots/web-topfans-ranking.webp" width="49%" alt="Ranking Top 50 con niveles y XP">
</p>
<p>
  <img src="assets/screenshots/web-topfans-donors.webp" width="49%" alt="Ranking de donadores y títulos del mes">
  <img src="assets/screenshots/web-topfans-titles.webp" width="49%" alt="Muro de títulos especiales del mes">
</p>
<p>
  <img src="assets/screenshots/fan-profile.webp" width="49%" alt="Perfil del fan con estadísticas, canje de Tibii Cents e insignias">
  <img src="assets/screenshots/web-public-profile.webp" width="49%" alt="Perfil público con insignias y legado">
</p>
<p>
  <img src="assets/screenshots/fan-merch-digital.webp" width="49%" alt="Merch digital: marcos, portadas, fondos, títulos y efectos de nombre">
  <img src="assets/screenshots/fan-wrapped.webp" width="49%" alt="Black Tibii Wrapped: el resumen anual del fan">
</p>

### Panel de administración

<p>
  <img src="assets/screenshots/admin-dashboard.webp" width="49%" alt="Dashboard con visitas, clics y conversión">
  <img src="assets/screenshots/admin-users.webp" width="49%" alt="Gestión de usuarios con roles, niveles, XP y Coins">
</p>
<p>
  <img src="assets/screenshots/admin-roles.webp" width="49%" alt="Roles administrativos y matriz de permisos">
  <img src="assets/screenshots/admin-security.webp" width="49%" alt="Security Center: intentos de inicio de sesión, bloqueos y sesiones activas">
</p>
<p>
  <img src="assets/screenshots/admin-appearance.webp" width="49%" alt="Apariencia del sitio: colores, temas y temas de temporada">
  <img src="assets/screenshots/admin-approvals.webp" width="49%" alt="Centro de aprobaciones de fotos de perfil y cambios de nombre">
</p>
<p>
  <img src="assets/screenshots/admin-releases.webp" width="49%" alt="Gestión de lanzamientos con orden por arrastre">
  <img src="assets/screenshots/admin-events.webp" width="49%" alt="Gestión de eventos">
</p>
<p>
  <img src="assets/screenshots/admin-merch-digital.webp" width="49%" alt="Catálogo del merch digital">
  <img src="assets/screenshots/admin-economy.webp" width="49%" alt="Configuración de la economía de Tibii Cents">
</p>
<p>
  <img src="assets/screenshots/admin-coins.webp" width="49%" alt="Otorgar Tibii Coins y movimientos recientes">
  <img src="assets/screenshots/admin-suggestions.webp" width="49%" alt="Sugerencias de fans con estado y respuesta">
</p>
<p>
  <img src="assets/screenshots/admin-seo.webp" width="49%" alt="SEO por página con vista previa en buscadores y redes">
</p>

### Móvil

<p>
  <img src="assets/screenshots/mobile-home.webp" width="24%" alt="Inicio en móvil">
  <img src="assets/screenshots/mobile-release.webp" width="24%" alt="Álbum en móvil">
  <img src="assets/screenshots/mobile-topfans.webp" width="24%" alt="Top Fans en móvil">
  <img src="assets/screenshots/mobile-profile.webp" width="24%" alt="Perfil del fan en móvil">
</p>
<p>
  <img src="assets/screenshots/mobile-merch-digital.webp" width="24%" alt="Merch digital en móvil">
  <img src="assets/screenshots/mobile-donations.webp" width="24%" alt="Donaciones en móvil">
  <img src="assets/screenshots/mobile-admin.webp" width="24%" alt="Panel de administración en móvil">
  <img src="assets/screenshots/mobile-admin-notifications.webp" width="24%" alt="Notificaciones del panel en móvil">
</p>

## Funciones

**Música y contenido**

- Lanzamientos (álbumes, EP y sencillos) con reproductor de tracklist. Los visitantes escuchan **previews de 30 segundos**; los audios completos se guardan fuera de la carpeta pública.
- Eventos con filtros avanzados, flyers, **mapa con Leaflet** de los shows anteriores, botones de "Me interesa / Voy a asistir", recordatorios por correo y aviso el día del show.
- Feed estilo red social con carruseles de fotos, videos, colaboradores, likes, comentarios con likes y rankings de los fans más activos y de las publicaciones más populares.
- Galería multimedia, biografía, línea del tiempo y árbol del crew, más una tienda de merch con tallas, stock y reseñas.

**Comunidad de fans**

- Cuentas con verificación de correo, perfiles públicos y notificaciones. El sitio se puede **instalar como app (PWA)**.
- Ranking Top Fans por XP con podio, 12 niveles de fan, 53 insignias, 11 títulos especiales mensuales e historial diario de posiciones.
- **Black Tibii Wrapped**: un resumen anual de la actividad de cada fan que se puede compartir como imagen.

**Economía de fans**

| Moneda | Cómo se gana | Para qué sirve |
|---|---|---|
| **Tibii XP** | Likes, comentarios aprobados y reseñas | La posición en el ranking Top Fans |
| **Tibii Cents** | Actividad en el sitio (likes, comentarios, reseñas) | Se canjean por Tibii Coins, con límites diarios configurables |
| **Tibii Coins** | Donaciones (1 Coin por cada $3 MXN más un bonus de hasta +40 %), recompensas y canjes | La tienda digital: más de 180 marcos de avatar, portadas, fondos, tarjetas, títulos y efectos de nombre |

**Panel de administración**

- Cada sección pública se administra desde el panel, con orden por arrastre y un buscador en el menú lateral.
- **7 roles administrativos** (Super Admin, Admin Junior, Moderador, Manager de Tienda, de Eventos y de Contenido, y Analista) con permisos de ver y editar sobre 19 módulos.
- Moderación: centro de aprobaciones de fotos de perfil y cambios de nombre, y un filtro automático con más de 600 palabras prohibidas.
- Dashboard de analítica (visitas, clics en redes y plataformas de música, compartidos, conversión), Activity Log, SEO por página y apariencia del sitio con temas de temporada.

## Arquitectura

```mermaid
flowchart LR
    U[Navegador / PWA instalada] -->|HTTPS| AP[Apache<br/>cabeceras de seguridad y CSP]
    AP --> APP[PHP 8.3 sin framework<br/>páginas renderizadas en servidor + JS sin frameworks]
    APP --> DB[(MySQL 8<br/>78 tablas)]
    APP --> FS[Archivos subidos y audio privado]
    APP <-->|Checkout, webhooks firmados| ST[Stripe]
    APP -->|Verificación, recordatorios, códigos, respaldos| SMTP[Correo con PHPMailer]
    APP -->|Previews de 30 segundos| CC[CloudConvert]
    T[Tareas periódicas<br/>recordatorios, títulos mensuales, historial del ranking, respaldos] --> APP
```

- **Sin framework, a propósito:** PHP 8.3 con consultas preparadas de `mysqli` y helpers pequeños por responsabilidad (sesiones, CSRF, límites de intentos, subidas, notificaciones, economía). Composer solo se usa para Stripe y PHPMailer.
- **Interfaz renderizada en el servidor** con JavaScript sin frameworks para la interactividad: likes y comentarios por AJAX, filtros, carruseles, reproductor de audio, dashboards con Chart.js y mapas con Leaflet.
- **Temas:** todos los colores son variables CSS guardadas en la base de datos y editables desde el panel, así que un tema de temporada cambia todo el sitio a la vez.

## Puntos clave de ingeniería

**Seguridad**

- La sesión se revalida contra la base de datos en cada petición: se cierra si la cuenta se elimina, si cambia la contraseña, si un admin fuerza el cierre o tras una hora de inactividad. El rol siempre se lee de la base de datos.
- Tokens CSRF en todos los formularios, consultas preparadas en todo el código, límites de intentos en dos niveles y bloqueo de cuenta tras varios intentos fallidos.
- Cabeceras de seguridad con Content Security Policy, HSTS, `X-Frame-Options` y un `Permissions-Policy` restrictivo, además de cookies de sesión seguras, HttpOnly y SameSite.
- Las subidas se validan por su tipo MIME real y se recodifican para quitar metadatos. Los audios completos viven fuera de la carpeta pública.
- En producción, el usuario de la base de datos solo tiene permisos sobre los datos (no puede cambiar el esquema).
- Un Security Center (intentos de inicio de sesión, bloqueos, sesiones activas con cierre remoto) y un Activity Log de cada acción administrativa.
- Reglas antiabuso: un compartido cuenta una vez por persona, contenido y día, y solo si el contenido existe.
- Varias rondas de revisiones de seguridad y pruebas de penetración internas.

**Pagos (Stripe)**

- Donaciones con Stripe Checkout en MXN, confirmadas solo por **webhooks firmados**.
- Procesamiento idempotente: un reintento de Stripe nunca duplica una donación ni sus Coins.
- Reembolsos y contracargos se aplican solos: baja el monto de la donación, se retiran los Coins en proporción y se revocan las insignias de donador que ya no corresponden.
- Todo el flujo se probó de punta a punta en el modo de prueba de Stripe, incluidos reembolsos parciales y totales.

**Rendimiento**

- Caché de miniaturas generadas bajo demanda, carga diferida de imágenes y fuentes web que no bloquean el pintado.
- Service worker para la PWA instalable.

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Backend | PHP 8.3 (sin framework), `mysqli` |
| Base de datos | MySQL 8 |
| Frontend | HTML, CSS (variables), JavaScript sin frameworks, Chart.js, Leaflet, html2canvas |
| Pagos | Stripe Checkout y webhooks (stripe-php) |
| Correo | PHPMailer por SMTP |
| Multimedia | CloudConvert (ffmpeg) para los previews de audio, GD para imágenes |
| App | PWA con manifiesto web y service worker |

## Lenguajes y herramientas

| | |
|---|---|
| **Lenguajes** | PHP, JavaScript, SQL (MySQL), HTML, CSS |
| **Editor** | Visual Studio Code |
| **Entorno local** | Laragon en Windows con Apache, PHP 8.3 y MySQL 8 |
| **Herramientas** | Git y GitHub, Composer, Stripe CLI, Microsoft Edge (headless) para revisiones visuales |

### Cómo se usó la IA

Usé asistentes de IA como herramientas de desarrollo, bajo mi dirección:

- **Claude** (Anthropic), con Claude Code: escribir y revisar código, revisiones de seguridad, documentación y revisiones visuales.

El producto, las decisiones de diseño y la responsabilidad del software son míos. Las herramientas de IA no tienen acceso al sitio en producción ni a los datos de sus usuarios.

## Estado

BlackTibii.com está en su **etapa final antes del lanzamiento**. Estará disponible en **blacktibii.com**.

## Autor

Diseñado y desarrollado por **Luis Esteban Alcaraz** ([0D1N Software](https://github.com/0D1N-Developer)), Manzanillo, Colima, México. También es el músico detrás de Black Tibii.

## Licencia

© 2026 Luis Esteban Alcaraz. Todos los derechos reservados. Las capturas, imágenes, arte musical y textos de este repositorio no se pueden copiar, modificar ni redistribuir sin permiso por escrito. Consulta [LICENSE](LICENSE).
