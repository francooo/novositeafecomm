import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Artigos do blog: um arquivo .md por artigo em src/content/blog.
 * O nome do arquivo vira o endereço: quanto-custa-loja-virtual.md → /blog/quanto-custa-loja-virtual
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    /** Título do artigo (H1). */
    title: z.string(),
    /** <title> da página (≤ 60 caracteres). Se vazio, usa o título + marca. */
    seoTitle: z.string().max(60).optional(),
    /** meta description (≤ 155 caracteres). */
    description: z.string().max(160),
    /** Palavra-chave principal do artigo. */
    keyword: z.string(),
    /** Data de publicação (AAAA-MM-DD). */
    date: z.coerce.date(),
    /** Data da última revisão relevante (AAAA-MM-DD). */
    updated: z.coerce.date().optional(),
    /** Caminho do serviço relacionado, ex.: /servicos/desenvolvimento */
    service: z.string().startsWith('/servicos/'),
    /** Artigos ainda não publicados ficam fora do site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
