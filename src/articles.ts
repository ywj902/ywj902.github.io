import type { MarkdownInstance } from 'astro';
import { sections, sitePath, type Section } from './site';

type Article = MarkdownInstance<{ title: string; date: string; section: Section['slug'] }>;
const files = import.meta.glob<Article>('./posts/*.md', { eager: true });

export const articles = Object.entries(files).map(([path, article]) => {
  const slug = path.slice('./posts/'.length, -3);
  const { title, date, section } = article.frontmatter;
  const category = sections.find(item => item.slug === section);
  if (!category || !title || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`请检查 ${path} 的文件名、title、date 和 section，格式见 HANDOFF.md。`);
  }
  return { slug, title, date, category, href: sitePath('posts/' + slug + '/'), Content: article.Content };
}).sort((a, b) => b.date.localeCompare(a.date));
