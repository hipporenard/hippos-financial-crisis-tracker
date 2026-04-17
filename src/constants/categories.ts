import type { PredefinedCategory } from '../types/subscription'

export const CATEGORIES: PredefinedCategory[] = [
  'Entertainment',
  'Music',
  'AI Tools',
  'Productivity',
  'Cloud Storage',
  'Fitness',
  'News & Media',
  'Gaming',
  'Utilities',
  'Food & Groceries',
  'Finance',
  'Other',
]

export const CATEGORY_COLORS: Record<PredefinedCategory, string> = {
  'Entertainment':    '#FF6B6B',
  'Music':            '#FF9F43',
  'AI Tools':         '#54A0FF',
  'Productivity':     '#A29BFE',
  'Cloud Storage':    '#48DBFB',
  'Fitness':          '#1DD1A1',
  'News & Media':     '#FECA57',
  'Gaming':           '#FF6348',
  'Utilities':        '#8395A7',
  'Food & Groceries': '#FD79A8',
  'Finance':          '#6C5CE7',
  'Other':            '#636E72',
}

export const CATEGORY_ICONS: Record<PredefinedCategory, string> = {
  'Entertainment':    '🎬',
  'Music':            '🎵',
  'AI Tools':         '🤖',
  'Productivity':     '⚡',
  'Cloud Storage':    '☁️',
  'Fitness':          '💪',
  'News & Media':     '📰',
  'Gaming':           '🎮',
  'Utilities':        '🔧',
  'Food & Groceries': '🛒',
  'Finance':          '💰',
  'Other':            '📦',
}

// Palette for custom categories — cycles through these deterministically
const CUSTOM_PALETTE = [
  '#E17055', '#00B894', '#FDCB6E', '#E84393', '#74B9FF',
  '#55EFC4', '#FD79A8', '#A3CB38', '#FDA7DF', '#9980FA',
]

function hashString(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function getCategoryColor(cat: string): string {
  if (cat in CATEGORY_COLORS) return CATEGORY_COLORS[cat as PredefinedCategory]
  return CUSTOM_PALETTE[hashString(cat) % CUSTOM_PALETTE.length]
}

export function getCategoryIcon(cat: string): string {
  if (cat in CATEGORY_ICONS) return CATEGORY_ICONS[cat as PredefinedCategory]
  return '✨'
}
