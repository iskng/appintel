import { frontmatterSchema, defineDocs, defineConfig } from 'fumadocs-mdx/config';
import { z } from 'zod';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: frontmatterSchema.extend({
      module: z.number().optional(),
      page: z.number().optional(),
      section: z.string().optional(),
      topic: z.string().optional(),
    }),
  },
});

export default defineConfig();
