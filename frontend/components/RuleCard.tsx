"use client";

import React from 'react';
import { Rule } from '../lib/rules';
import FileStructureView from './FileStructureView';

interface RuleCardProps {
  rule: Rule;
}

export default function RuleCard({ rule }: RuleCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-blue-400/30">
      {/* Background Glow */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/5 blur-[80px] transition-all duration-500 group-hover:bg-blue-500/10" />
      
      <div className="relative mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{rule.title}</h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{rule.description}</p>
        </div>
        <div className="flex gap-1">
          {rule.official && (
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              Official
            </span>
          )}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {rule.stacks.map(stack => (
          <span key={stack} className="rounded-md border border-zinc-100 bg-zinc-50 px-2 py-1 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300">
            {stack}
          </span>
        ))}
      </div>

      <div className="relative mt-auto">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Suggested Structure</span>
          <button className="text-[10px] font-medium text-blue-500 hover:underline dark:text-blue-400">
            Expand
          </button>
        </div>
        <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-800/50 dark:bg-zinc-950/30">
          {rule.fileStructure ? (
            <FileStructureView node={rule.fileStructure} />
          ) : (
            <p className="text-xs italic text-zinc-400">No structure defined</p>
          )}
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-center rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white">
        View Rule Content
      </button>
    </div>
  );
}
