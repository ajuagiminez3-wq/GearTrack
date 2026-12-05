export const money = (value) => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'}).format(Number(value || 0));
export function categoryIcon(name = '') {
  const s = name.toLowerCase();
  if (s.includes('camera')) return '📷';
  if (s.includes('lens')) return '🔍';
  if (s.includes('light')) return '💡';
  if (s.includes('audio') || s.includes('mic')) return '🎙️';
  if (s.includes('drone')) return '🚁';
  if (s.includes('tripod') || s.includes('support')) return '🎥';
  return '🎬';
}
