export function formatIndex(n: number): string {
  return String(n).padStart(2, '0');
}

export function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//, '');
}
