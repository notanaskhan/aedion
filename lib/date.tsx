export function daysSince(iso: string): number {
    const d = new Date(iso).getTime();
    return Math.max(0, Math.floor((Date.now() - d) / (1000 * 60 * 60 * 24)));
  }
  