export type TechStack = 'TypeScript' | 'React' | 'Next.js' | 'Python' | 'FastAPI' | 'Go' | 'Rust' | 'TailwindCSS';
export type IDE = 'Cursor' | 'VSCode' | 'JetBrains' | 'Zed';

export interface FileNode {
  name: string;
  type: 'file' | 'directory';
  children?: FileNode[];
}

export interface Rule {
  id: string;
  title: string;
  description: string;
  content: string;
  stacks: TechStack[];
  ide: IDE[];
  author: string;
  fileStructure?: FileNode;
  trending?: boolean;
  official?: boolean;
}

export const RULES: Rule[] = [
  {
    id: 'nextjs-app-router-best-practices',
    title: 'Next.js 15+ App Router Expert',
    description: 'Expert rules for building scalable applications with Next.js 15, React 19, and Server Components.',
    stacks: ['Next.js', 'React', 'TypeScript', 'TailwindCSS'],
    ide: ['Cursor', 'VSCode'],
    author: 'antigravity',
    official: true,
    trending: true,
    content: `You are an expert Senior Full-Stack Developer specializing in Next.js 15, React 19, and TypeScript.
              
## Core Principles
- Favor Server Components for data fetching.
- Use 'use client' only when necessary (interactivity).
- Follow the App Router conventions strictly.
- Implement proper loading and error states for every route.
              
## Performance
- Optimize images with next/image.
- Use dynamic imports for heavy client components.
- Implement streaming with Suspense.`,
    fileStructure: {
      name: 'root',
      type: 'directory',
      children: [
        {
          name: 'app',
          type: 'directory',
          children: [
            { name: 'layout.tsx', type: 'file' },
            { name: 'page.tsx', type: 'file' },
            {
              name: 'components',
              type: 'directory',
              children: [
                { name: 'ui', type: 'directory' },
                { name: 'shared', type: 'directory' }
              ]
            },
            { name: 'lib', type: 'directory' }
          ]
        },
        { name: 'public', type: 'directory' },
        { name: 'package.json', type: 'file' }
      ]
    }
  },
  {
    id: 'fastapi-clean-architecture',
    title: 'FastAPI Production Ready',
    description: 'Rules for building robust APIs with FastAPI, Pydantic v2, and SQLAlchemy.',
    stacks: ['Python', 'FastAPI'],
    ide: ['Cursor', 'PyCharm', 'VSCode'] as any,
    author: 'pyexpert',
    content: `You are a Senior Backend Engineer specializing in Python and FastAPI.
              
## Standards
- Use Type Hints for everything.
- Follow PEP 8 style guide.
- Use Pydantic models for request/response validation.
- Implement structured logging.`,
    fileStructure: {
      name: 'app',
      type: 'directory',
      children: [
        { name: 'main.py', type: 'file' },
        { name: 'api', type: 'directory' },
        { name: 'core', type: 'directory' },
        { name: 'models', type: 'directory' },
        { name: 'schemas', type: 'directory' }
      ]
    }
  }
];
