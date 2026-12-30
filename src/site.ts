export const name = 'Wenjie Yang';

export const sections = [
  { slug: 'essays', label: '随笔' },
  { slug: 'science', label: '科学技术' },
  { slug: 'running', label: '跑步' },
  { slug: 'travel', label: '旅行' },
  { slug: 'love', label: '爱' },
] as const;

export type Section = (typeof sections)[number];

export function sitePath(path = '') {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path;
}
