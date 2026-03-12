"use client";

import React from 'react';
import { TechStack, IDE } from '../lib/rules';

interface SidebarProps {
  selectedStack: TechStack | 'All';
  setSelectedStack: (stack: TechStack | 'All') => void;
  selectedIDE: IDE | 'All';
  setSelectedIDE: (ide: IDE | 'All') => void;
}

const STACKS: (TechStack | 'All')[] = ['All', 'TypeScript', 'React', 'Next.js', 'Python', 'FastAPI', 'Go', 'Rust', 'TailwindCSS'];
const IDES: (IDE | 'All')[] = ['All', 'Cursor', 'VSCode', 'JetBrains', 'Zed'];

export default function Sidebar({ selectedStack, setSelectedStack, selectedIDE, setSelectedIDE }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-black/50 backdrop-blur-xl">
      <div className="mb-8 flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20" />
        <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white font-[family-name:var(--font-geist-sans)]">RuleStore</h1>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Tech Stack</h2>
          <nav className="space-y-1">
            {STACKS.map((stack) => (
              <button
                key={stack}
                onClick={() => setSelectedStack(stack)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-all duration-200 ${
                  selectedStack === stack
                    ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
                }`}
              >
                {stack}
              </button>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">IDE Support</h2>
          <nav className="space-y-1">
            {IDES.map((ide) => (
              <button
                key={ide}
                onClick={() => setSelectedIDE(ide)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-all duration-200 ${
                  selectedIDE === ide
                    ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
                }`}
              >
                {ide}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
