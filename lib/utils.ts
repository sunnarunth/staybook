export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export const SECTION_ICONS = [
  { value: 'wifi', label: 'WiFi', color: 'teal' },
  { value: 'thermometer', label: 'Heating', color: 'amber' },
  { value: 'waves', label: 'Hot Tub', color: 'blue' },
  { value: 'map-pin', label: 'Location', color: 'coral' },
  { value: 'star', label: 'Highlights', color: 'purple' },
  { value: 'phone', label: 'Contact', color: 'pink' },
  { value: 'key', label: 'Check-in', color: 'green' },
  { value: 'utensils', label: 'Kitchen', color: 'orange' },
  { value: 'car', label: 'Parking', color: 'gray' },
  { value: 'trash-2', label: 'Bins', color: 'gray' },
  { value: 'moon', label: 'Night Tips', color: 'purple' },
  { value: 'sun', label: 'Daytime', color: 'amber' },
]

export const COLOR_MAP: Record<string, { bg: string; text: string; icon: string }> = {
  teal:   { bg: 'bg-teal-100',   text: 'text-teal-800',   icon: 'text-teal-700' },
  amber:  { bg: 'bg-amber-100',  text: 'text-amber-800',  icon: 'text-amber-700' },
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-800',   icon: 'text-blue-700' },
  coral:  { bg: 'bg-orange-100', text: 'text-orange-800', icon: 'text-orange-700' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-800', icon: 'text-purple-700' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-800',   icon: 'text-pink-700' },
  green:  { bg: 'bg-green-100',  text: 'text-green-800',  icon: 'text-green-700' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-800', icon: 'text-orange-700' },
  gray:   { bg: 'bg-gray-100',   text: 'text-gray-800',   icon: 'text-gray-700' },
}
