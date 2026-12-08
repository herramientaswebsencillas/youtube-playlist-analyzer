/**
 * Tipos que describen (parcialmente) las respuestas crudas de la
 * YouTube Data API v3. Sólo se modelan los campos que la app consume.
 * Referencia: https://developers.google.com/youtube/v3/docs
 */

interface YtThumbnail {
  url: string;
}

export interface YtThumbnails {
  default?: YtThumbnail;
  medium?: YtThumbnail;
  high?: YtThumbnail;
  standard?: YtThumbnail;
  maxres?: YtThumbnail;
}

export interface YtErrorBody {
  error?: {
    message?: string;
    errors?: { reason?: string }[];
  };
}

/* ---- playlists.list ---- */

interface YtPlaylist {
  snippet?: {
    title?: string;
    channelTitle?: string;
  };
  contentDetails?: {
    itemCount?: number;
  };
}

export interface YtPlaylistListResponse extends YtErrorBody {
  items?: YtPlaylist[];
}

/* ---- playlistItems.list ---- */

export interface YtPlaylistItem {
  snippet?: {
    title?: string;
    videoOwnerChannelTitle?: string;
    position?: number;
    resourceId?: { videoId?: string };
    thumbnails?: YtThumbnails;
  };
  contentDetails?: {
    videoId?: string;
  };
  status?: {
    privacyStatus?: string;
  };
}

export interface YtPlaylistItemsResponse extends YtErrorBody {
  items?: YtPlaylistItem[];
  nextPageToken?: string;
}

/* ---- videos.list ---- */

export interface YtVideo {
  id: string;
  snippet?: {
    description?: string;
    channelTitle?: string;
  };
  status?: {
    uploadStatus?: string;
    privacyStatus?: string;
  };
}

export interface YtVideosResponse extends YtErrorBody {
  items?: YtVideo[];
}
