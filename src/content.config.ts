import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumen: z.string(),
      anio: z.number().optional(),
      orden: z.number(),
      destacado: z.boolean().default(false),
      imagen: image().optional(),
      demo: z.url().optional(),
      github: z.url().optional(),
      tags: z.array(z.string()),
      en: z.object({ titulo: z.string(), resumen: z.string(), texto: z.array(z.string()).default([]) }),
    }),
});

const arte = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/arte' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string(),
      en: z.object({ titulo: z.string(), descripcion: z.string() }),
      orden: z.number(),
      imagen: image(),
      categoria: z.enum(['recreacion', 'original']),
      anio: z.number().optional(),
      motor: z.string().optional(), // p. ej. Cycles o Eevee
      // ruta en /public a un .webm, .mp4, .webp animado o .gif
      animacion: z.string().optional(),
    }),
});

export const collections = { proyectos, arte };
