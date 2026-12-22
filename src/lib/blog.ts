import { getCollection, type CollectionEntry } from 'astro:content';
import { services, subServices, NUVEMSHOP_PATH } from '../data/services';
import type { IconName } from '../data/icons';

export type Post = CollectionEntry<'blog'>;

/** Artigos publicados, do mais recente para o mais antigo. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postPath = (post: Post) => `/blog/${post.id}`;

/** Minutos de leitura, a ~200 palavras por minuto. */
export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 200));

export const formatDate = (date: Date) =>
  date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export interface ServiceLink { href: string; title: string; text: string; icon: IconName }

/** Dados do serviço citado no frontmatter `service`, para o card no fim do artigo. */
export function serviceLink(path: string): ServiceLink {
  if (path === NUVEMSHOP_PATH) {
    return { href: path, title: 'Nuvemshop', text: 'Implementação, personalização e suporte para sua loja virtual.', icon: 'store' };
  }
  const all = [...services, ...Object.values(subServices)];
  const service = all.find((s) => s.path === path);
  if (!service) throw new Error(`Serviço não encontrado para o artigo do blog: ${path}`);
  return { href: service.path, title: service.title, text: service.seo.description, icon: service.icon };
}
