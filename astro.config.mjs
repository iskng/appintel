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
        {
          label: 'Module 3: Context Engineering Fundamentals',
          autogenerate: { directory: 'module-03' },
        },
        {
          label: 'Module 4: Advanced Context Management',
          autogenerate: { directory: 'module-04' },
        },
        {
          label: 'Module 5: Output Validation and Iteration',
          autogenerate: { directory: 'module-05' },
        },
        {
          label: 'Module 6: Git Workflows for ASD',
          autogenerate: { directory: 'module-06' },
        },
        {
          label: 'Module 7: Security, IP, and Compliance',
          autogenerate: { directory: 'module-07' },
        },
        {
          label: 'Module 8: Code Review and QA',
          autogenerate: { directory: 'module-08' },
        },
        {
          label: 'Module 9: Working with Existing Codebases',
          autogenerate: { directory: 'module-09' },
        },
        {
          label: 'Module 10: MCP Servers',
          autogenerate: { directory: 'module-10' },
        },
        {
          label: 'Module 11: Agent Skills and Automation',
          autogenerate: { directory: 'module-11' },
        },
        {
          label: 'Module 12: Judgment and Personal Workflow',
          autogenerate: { directory: 'module-12' },
        },
      ],
      customCss: [
        // Add any custom CSS here if needed
      ],
    }),
  ],
});
