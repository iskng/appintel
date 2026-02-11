// source.config.ts
import { frontmatterSchema, defineDocs, defineConfig } from "fumadocs-mdx/config";
import { z } from "zod";
var docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: frontmatterSchema.extend({
      module: z.number().optional(),
      page: z.number().optional(),
      section: z.string().optional(),
      topic: z.string().optional()
    })
  }
});
var source_config_default = defineConfig();
export {
  source_config_default as default,
  docs
};
