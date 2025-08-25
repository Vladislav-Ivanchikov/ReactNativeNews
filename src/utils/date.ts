export function formatDateTime(iso: string | undefined) {
  try {
    const date = new Date(iso || '');
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  } catch {
    console.error('Data formatting date is invalid:', iso);
    return iso;
  }
}
