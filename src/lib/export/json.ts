/**
 * Exportación a JSON con toda la información obtenida y procesada. Es el
 * único formato de exportación porque es el que se puede reimportar
 * (ver docs/adr/0005-exportacion-solo-json.md).
 */

import type { AnalysisResult } from '@/types';
import { countDuplicateItems } from '@/lib/analysis/duplicates';
import { buildFileName, downloadTextFile } from './download';

export function toJson(result: AnalysisResult): string {
  const payload = {
    generatedBy: 'YouTube Playlist Analyzer',
    schemaVersion: 1,
    playlist: result.info,
    analyzedAt: result.analyzedAt,
    totals: {
      items: result.videos.length,
      duplicateGroups: result.duplicates.length,
      duplicateItems: countDuplicateItems(result.duplicates),
      unavailable: result.unavailable.length,
    },
    duplicates: result.duplicates,
    unavailable: result.unavailable,
    videos: result.videos,
  };
  return JSON.stringify(payload, null, 2);
}

/** Descarga el análisis como archivo JSON. */
export function exportAnalysis(result: AnalysisResult): void {
  downloadTextFile(
    toJson(result),
    buildFileName(result.info.title, 'json'),
    'application/json',
  );
}
