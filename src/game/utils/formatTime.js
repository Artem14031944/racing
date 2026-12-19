export function formatTime(seconds) {
  const totalSeconds = Math.floor(seconds);
  const ms = Math.floor((seconds - totalSeconds) * 100);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const msStr = ms.toString().padStart(2, '0');
  const secsStr = secs.toString().padStart(2, '0');
  const minutesStr = minutes.toString().padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${minutesStr}:${secsStr}.${msStr}`;
  }

  return `${minutesStr}:${secsStr}.${msStr}`;
}