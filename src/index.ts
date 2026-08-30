export interface SlugifyOptions {
  lowercase?: boolean;
  separator?: string;
}

export function slugify(str: string, options: SlugifyOptions = {}): string {
  const { lowercase = true, separator = '-' } = options;
  if (!str) return '';

  let normalized = str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (lowercase) normalized = normalized.toLowerCase();

  return normalized
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .replace(/[\s_]+/g, separator)
    .replace(new RegExp(`\\${separator}+`, 'g'), separator)
    .replace(new RegExp(`^\\${separator}|\\${separator}$`, 'g'), '');
}
