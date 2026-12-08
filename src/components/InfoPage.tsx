/**
 * Piezas compartidas por las páginas informativas («Acerca de», «Privacidad»
 * y «Términos de uso»). La navegación y el pie están en
 * `src/app/(info)/layout.tsx`.
 */

/** Encabezado de página: antetítulo, título y un texto opcional debajo. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-ink">
        {eyebrow}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {children}
    </header>
  );
}

/** Texto de «Última actualización» para avisos y términos. */
export function LastUpdated({ date }: { date: string }) {
  return (
    <p className="mt-3 text-xs text-muted">Última actualización: {date}</p>
  );
}

/** Sección con título y párrafos de texto corrido. */
export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 font-display text-xl font-semibold">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

/** Enlace a otro sitio, abierto en una pestaña nueva. */
export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-brand-ink underline-offset-2 hover:underline"
    >
      {children}
    </a>
  );
}
