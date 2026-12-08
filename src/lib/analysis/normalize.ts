/**
 * Normalización de títulos y extracción/normalización de artistas para la
 * detección de duplicados.
 *
 * La lista de etiquetas de ruido vive en `TAG_KEYWORDS`, de modo que se puede
 * ajustar sin tocar el algoritmo.
 */

/**
 * Palabras/frases consideradas "ruido" de etiquetado. Se eliminan cuando
 * aparecen dentro de paréntesis/corchetes o como token final del título.
 */
const TAG_KEYWORDS = [
  'official video',
  'official audio',
  'official music video',
  'official lyric video',
  'official lyrics video',
  'lyric video',
  'lyrics',
  'letra',
  'con letra',
  'audio oficial',
  'video oficial',
  'música oficial',
  'musica oficial',
  'remastered',
  'remaster',
  'remasterizado',
  'remasterizada',
  'live',
  'en vivo',
  'en directo',
  'visualizer',
  'audio',
  'hd',
  'hq',
  'full hd',
  '4k',
  '8k',
  'mv',
];

/** Escapa una cadena para usarla literalmente dentro de un RegExp. */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const KEYWORD_ALTERNATION = TAG_KEYWORDS.map(escapeRegExp).join('|');

/** Grupos entre paréntesis/corchetes/llaves con una palabra clave. */
const TAG_GROUP_PATTERN = new RegExp(
  `[([{][^)\\]}]*\\b(?:${KEYWORD_ALTERNATION})\\b[^)\\]}]*[)\\]}]`,
  'gi',
);

/** Una palabra clave al final del título, con su separador previo. */
const TRAILING_TAG_PATTERN = new RegExp(
  `(?:\\s*[-|/–—]\\s*|\\s+)(?:${KEYWORD_ALTERNATION})\\s*$`,
  'i',
);

/**
 * Elimina tokens de ruido que aparecen al final del título (p. ej. "... HD",
 * "... Remastered"), incluyendo separadores previos como `-` o `|`.
 */
function stripTrailingTags(title: string): string {
  let current = title;
  let previous: string;
  do {
    previous = current;
    current = current.replace(TRAILING_TAG_PATTERN, '').trimEnd();
  } while (current !== previous);
  return current;
}

/**
 * Deja solo letras y números en minúsculas, sin acentos y con un espacio
 * entre palabras: la forma que se compara en la clave de duplicados.
 */
function toComparable(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/**
 * Normaliza un título de canción: elimina etiquetas, símbolos irrelevantes,
 * acentos y diferencias de mayúsculas/espaciado. El resultado se usa como
 * parte de la clave de agrupación de duplicados (no para mostrar).
 */
export function normalizeTitle(rawTitle: string): string {
  const withoutGroups = rawTitle.replace(TAG_GROUP_PATTERN, ' ');
  return toComparable(stripTrailingTags(withoutGroups));
}

/**
 * Normaliza un nombre de artista para compararlo: quita sufijos típicos
 * ("- Topic", "VEVO"), acentos, mayúsculas y símbolos.
 */
export function normalizeArtist(artist: string | null | undefined): string {
  if (!artist) return '';
  return toComparable(
    artist.replace(/\s*-\s*topic\s*$/i, '').replace(/vevo\s*$/i, ''),
  );
}

/* ------------------------------------------------------------------ */
/*  Extracción de artista + canción                                    */
/* ------------------------------------------------------------------ */

interface TrackMeta {
  /** Título de la canción (mejor estimación, en su forma original). */
  title: string;
  /** Artista (mejor estimación, en su forma original) o `null`. */
  artist: string | null;
}

const PROVIDED_BY = /provided to youtube by/i;
const MIDDLE_DOT = '·';

/**
 * Extrae canción + artista del bloque autogenerado de los Art Tracks:
 *   Provided to YouTube by <distribuidor>
 *
 *   <Canción> · <Artista> · <Artista 2>
 *
 *   <Álbum>
 */
function fromDescription(description?: string | null): TrackMeta | null {
  if (!description) return null;
  const lines = description.split('\n').map((l) => l.trim());
  const start = lines.findIndex((l) => PROVIDED_BY.test(l));
  if (start === -1) return null;

  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line) continue;
    if (line.includes(MIDDLE_DOT)) {
      const parts = line
        .split(MIDDLE_DOT)
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.length >= 2) {
        const [song, ...artists] = parts;
        return { title: song ?? '', artist: artists.join(', ') };
      }
    }
    // La primera línea no vacía no tiene el formato esperado: abandonamos.
    break;
  }
  return null;
}

/** Si el canal es "Artista - Topic", devuelve el artista (canción = título). */
function fromTopicChannel(
  title: string,
  channelTitle?: string | null,
): TrackMeta | null {
  if (!channelTitle) return null;
  const match = channelTitle.match(/^(.*?)\s*-\s*topic\s*$/i);
  if (!match || !match[1]) return null;
  return { title, artist: match[1].trim() };
}

/**
 * Interpreta el patrón "Artista - Canción". Conservador: ignora el caso en
 * que el lado derecho es sólo una etiqueta (p. ej. "Live", "Remastered").
 */
function fromTitlePattern(title: string): TrackMeta | null {
  const match = title.match(/^(.{1,80}?)\s+[-–—]\s+(.+)$/);
  if (!match || !match[1] || !match[2]) return null;
  const right = match[2].trim();
  const rightNorm = normalizeTitle(right);
  // Evita partir "X - Live" / "X - Remastered" tomando la etiqueta como canción.
  if (!rightNorm) return null;
  if (TAG_KEYWORDS.includes(rightNorm)) return null;
  return { artist: match[1].trim(), title: right };
}

/**
 * Determina canción + artista combinando, por prioridad de fiabilidad:
 *   1) Bloque "Provided to YouTube by" de la descripción (música oficial).
 *   2) Canal "Artista - Topic".
 *   3) Patrón "Artista - Canción" en el título.
 *   4) Fallback: el canal como artista y el título tal cual.
 */
export function deriveTrackMeta(input: {
  title: string;
  channelTitle?: string | null;
  description?: string | null;
}): TrackMeta {
  const title = input.title ?? '';
  return (
    fromDescription(input.description) ??
    fromTopicChannel(title, input.channelTitle) ??
    fromTitlePattern(title) ?? {
      title,
      artist: input.channelTitle ?? null,
    }
  );
}

/** Títulos con los que YouTube sustituye a los videos eliminados o privados. */
const PLACEHOLDER_TITLES = new Set(['deleted video', 'private video']);

/** Indica si un título es un placeholder sin información real del video. */
export function isPlaceholderTitle(title: string): boolean {
  return PLACEHOLDER_TITLES.has(title.trim().toLowerCase());
}

/** Construye la clave de duplicados a partir de título y artista normalizados. */
export function buildDedupKey(
  normalizedTitle: string,
  normalizedArtist: string,
): string {
  return normalizedArtist
    ? `${normalizedTitle}|@|${normalizedArtist}`
    : normalizedTitle;
}
