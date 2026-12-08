import type { MetadataRoute } from 'next';
import { PUBLIC_PATHS, SITE_URL } from '@/lib/site';

// output: 'export' exige declararlo: se genera una sola vez, en el build.
export const dynamic = 'force-static';

/**
 * Sitemap de las páginas públicas, en /youtube-playlist-analyzer/sitemap.xml.
 * Los rastreadores lo encuentran por el robots.txt de la raíz del dominio,
 * que publica el repositorio herramientaswebsencillas.github.io. Sin
 * lastModified: la fecha del build no dice cuándo cambió cada página.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
