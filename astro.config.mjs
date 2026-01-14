import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Agentic Software Development',
      description: 'A comprehensive guide to working effectively with AI coding agents',
      social: {
        github: 'https://github.com/your-username/appintel',
      },
      sidebar: [
        {
          label: 'Module 1: Introduction to ASD',
          autogenerate: { directory: 'module-01' },
        },
        {
          label: 'Module 2: The Agent Mental Model',
          autogenerate: { directory: 'module-02' },
        },
      ],
      customCss: [
        // Add any custom CSS here if needed
      ],
    }),
  ],
});
