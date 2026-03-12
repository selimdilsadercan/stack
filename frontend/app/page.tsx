"use client";

import React, { useState, useMemo } from 'react';
import { RULES, Rule, FileNode, TechStack, IDE } from '../lib/rules';
import Sidebar from '../components/Sidebar';

// --- Main Page Component ---

export default function Home() {
  const [selectedStack, setSelectedStack] = useState<TechStack | 'All'>('All');
  const [selectedIDE, setSelectedIDE] = useState<IDE | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRules = useMemo(() => {
    return RULES.filter(rule => {
      const matchStack = selectedStack === 'All' || rule.stacks.includes(selectedStack as TechStack);
      const matchIDE = selectedIDE === 'All' || rule.ide.includes(selectedIDE as IDE);
      const matchSearch = rule.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          rule.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStack && matchIDE && matchSearch;
    });
  }, [selectedStack, selectedIDE, searchQuery]);

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black font-[family-name:var(--font-geist-sans)]">
      <Sidebar 
        selectedStack={selectedStack} 
        setSelectedStack={setSelectedStack} 
        selectedIDE={selectedIDE} 
        setSelectedIDE={setSelectedIDE} 
      />

      <main className="flex-1 ml-64 p-12">
        <div className="max-w-7xl mx-auto">
          {/* Header Area */}
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                The Rules <span className="text-blue-600 dark:text-blue-500">Directory</span>
              </h1>
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Optimized project rules and file structures for your favorite tech stacks and IDEs.
              </p>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-zinc-400 group-focus-within:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                type="text" 
                placeholder="Search rules..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 pl-11 pr-4 py-3.5 rounded-2xl border border-zinc-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all dark:bg-zinc-900 dark:border-zinc-800 dark:text-white"
              />
            </div>
          </div>

          {/* Grid Layout */}
          {filteredRules.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredRules.map(rule => (
                <RuleCard key={rule.id} rule={rule} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 text-center">
              <div className="h-16 w-16 mb-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-2xl">🔍</div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">No rules found</h3>
              <p className="mt-2 text-zinc-500 dark:text-zinc-400">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// --- Local Components (Moved to bottom) ---

const FileTree = ({ node, depth = 0 }: { node: FileNode; depth?: number }) => (
  <div className="font-mono text-[13px] leading-relaxed">
    <div 
      className="flex items-center gap-2 py-0.5 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded px-1 transition-colors cursor-default group/line"
      style={{ paddingLeft: `${depth * 1}rem` }}
    >
      <span className="text-zinc-400 dark:text-zinc-500 group-hover/line:text-blue-500 transition-colors">
        {node.type === 'directory' ? '📂' : '📄'}
      </span>
      <span className={`${node.type === 'directory' ? 'font-semibold text-zinc-700 dark:text-zinc-300' : 'text-zinc-500 dark:text-zinc-400'}`}>
        {node.name}
      </span>
    </div>
    {node.children && node.children.map((child, index) => (
      <FileTree key={`${child.name}-${index}`} node={child} depth={depth + 1} />
    ))}
  </div>
);

const RuleCard = ({ rule }: { rule: Rule }) => (
  <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 transition-all duration-500 hover:border-blue-500/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:border-zinc-800 dark:bg-zinc-900/40 dark:backdrop-blur-sm dark:hover:border-blue-400/30">
    <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-blue-500/5 blur-[100px] transition-all duration-700 group-hover:bg-blue-500/10 group-hover:blur-[80px]" />
    
    <div className="relative mb-5 flex items-start justify-between">
      <div className="space-y-1">
        <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {rule.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 line-clamp-2">
          {rule.description}
        </p>
      </div>
      {rule.official && (
        <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <span className="h-1 w-1 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
          Official
        </span>
      )}
    </div>

    <div className="mb-8 flex flex-wrap gap-2 text-zinc-600 dark:text-zinc-300">
      {rule.stacks.map(stack => (
        <span key={stack} className="rounded-lg border border-zinc-100 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold dark:border-zinc-800 dark:bg-zinc-800/50">
          {stack}
        </span>
      ))}
    </div>

    <div className="relative mt-auto">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">File Structure</span>
        <div className="h-px flex-1 mx-4 bg-gradient-to-r from-zinc-100 to-transparent dark:from-zinc-800" />
      </div>
      <div className="max-h-[160px] overflow-y-auto rounded-2xl bg-zinc-50/50 p-4 dark:bg-zinc-950/40 custom-scrollbar scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
        {rule.fileStructure ? (
          <FileTree node={rule.fileStructure} />
        ) : (
          <p className="text-xs italic text-zinc-400 py-2">Standard flat structure</p>
        )}
      </div>
    </div>

    <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/20 active:scale-[0.98]">
      Get Rules Content
    </button>
  </div>
);
