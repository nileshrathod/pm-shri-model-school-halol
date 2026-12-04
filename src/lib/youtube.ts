export interface ParsedYouTubeUrl {
  valid: boolean;
  videoId: string;
  embedUrl: string;
  thumbnailUrl: string;
  watchUrl: string;
}

const VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

export function extractYouTubeVideoId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    return '';
  }

  if (VIDEO_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const candidate = url.pathname.split('/').filter(Boolean)[0] ?? '';
      return VIDEO_ID_REGEX.test(candidate) ? candidate : '';
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v') ?? '';
      if (VIDEO_ID_REGEX.test(vParam)) {
        return vParam;
      }

      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live')) {
        const candidate = parts[1] ?? '';
        return VIDEO_ID_REGEX.test(candidate) ? candidate : '';
      }
    }
  } catch {
    return '';
  }

  return '';
}

export function parseYouTubeUrl(input: string): ParsedYouTubeUrl {
  const videoId = extractYouTubeVideoId(input);
  if (!videoId) {
    return {
      valid: false,
      videoId: '',
      embedUrl: '',
      thumbnailUrl: '',
      watchUrl: '',
    };
  }

  return {
    valid: true,
    videoId,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
    thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
  };
}
