import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: `Página no encontrada · ${SITE_NAME}`,
};

/** Página 404 en español; GitHub Pages la sirve con el código 404. */
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-ink">
        Error 404
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight">
        No encontramos esta página
      </h1>
      <p className="mt-3 text-sm text-muted">
        Es posible que la dirección tenga un error o que la página ya no exista.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-ink"
      >
        Ir al analizador
      </Link>
    </div>
  );
}
