import Link from 'next/link';
import { REPO_URL } from '@/lib/site';

/**
 * Marco común de las páginas informativas: navegación de vuelta al
 * analizador y pie con los demás enlaces. El grupo `(info)` no aparece en
 * la URL.
 */
export default function InfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <nav className="mb-8 flex items-center justify-between text-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-medium text-brand-ink transition hover:text-brand"
        >
          <span aria-hidden>←</span> Volver al analizador
        </Link>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-muted transition hover:text-ink"
        >
          Ver en GitHub
        </a>
      </nav>

      {children}

      <footer className="mt-12 border-t border-line pt-6 text-xs text-muted">
        <Link href="/" className="font-medium text-brand-ink hover:text-brand">
          Analizar una playlist
        </Link>
        <span className="mx-2">·</span>
        <Link href="/acerca-de" className="hover:text-ink">
          Acerca de
        </Link>
        <span className="mx-2">·</span>
        <Link href="/privacidad" className="hover:text-ink">
          Privacidad
        </Link>
        <span className="mx-2">·</span>
        <Link href="/terminos" className="hover:text-ink">
          Términos de uso
        </Link>
        <span className="mx-2">·</span>
        Procesamiento 100% en el navegador.
      </footer>
    </div>
  );
}
