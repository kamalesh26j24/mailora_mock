export function formatShortTimestamp(date: Date = new Date()): string {
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function estimateReadTime(text: string): string {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  if (words === 0) return '0 sec';
  const seconds = Math.max(10, Math.round((words / 200) * 60));
  return seconds < 60 ? `${seconds} sec` : `${Math.ceil(seconds / 60)} min`;
}
