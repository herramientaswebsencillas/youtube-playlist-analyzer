/**
 * Datos públicos del sitio, compartidos por los metadatos, el sitemap y las
 * páginas. La ruta de `SITE_URL` coincide con `basePath` en next.config.mjs:
 * si cambia el nombre del repositorio o el dominio, actualiza ambos.
 */

import type { Metadata } from 'next';

export const SITE_NAME = 'YouTube Playlist Analyzer';

/** URL pública del sitio, sin barra final. */
export const SITE_URL =
  'https://herramientaswebsencillas.github.io/youtube-playlist-analyzer';

export const SITE_DESCRIPTION =
  'Analiza playlists públicas de YouTube y YouTube Music: detecta canciones duplicadas y videos no disponibles.';

export const REPO_URL =
  'https://github.com/herramientaswebsencillas/youtube-playlist-analyzer';

/** Rutas públicas, con la barra final que usa el sitio (`trailingSlash`). */
export const PUBLIC_PATHS = [
  '/',
  '/acerca-de/',
  '/privacidad/',
  '/terminos/',
] as const;

/**
 * Imagen al compartir un enlace (public/opengraph-image.png). Es un archivo
 * estático con extensión para que GitHub Pages la sirva como `image/png`.
 */
const SHARE_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: detecta canciones duplicadas y videos no disponibles en playlists de YouTube`,
};

/**
 * Metadatos de una página: título, descripción, URL canónica, Open Graph y
 * tarjeta de X. Se definen en cada página porque Next.js no combina
 * `openGraph` campo a campo con el del layout: la página que lo define
 * reemplaza el objeto completo. Las rutas se resuelven contra
 * `metadataBase` (layout raíz).
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: (typeof PUBLIC_PATHS)[number];
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'es',
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
