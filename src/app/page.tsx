import { AnalyzerApp } from '@/components/AnalyzerApp';
import {
  REPO_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  pageMetadata,
} from '@/lib/site';

export const metadata = pageMetadata({
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  path: '/',
});

/** Datos estructurados (schema.org) para que los buscadores sepan qué es. */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any',
  inLanguage: 'es',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  codeRepository: REPO_URL,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Datos fijos del sitio, sin entrada del usuario; `<` se escapa
        // igualmente para que el JSON no pueda cerrar la etiqueta.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c'),
        }}
      />
      <AnalyzerApp />
    </>
  );
}
