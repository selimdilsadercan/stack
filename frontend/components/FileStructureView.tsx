"use client";

import React from 'react';
import { FileNode } from '../lib/rules';

interface FileStructureViewProps {
  node: FileNode;
  depth?: number;
}

export default function FileStructureView({ node, depth = 0 }: FileStructureViewProps) {
  return (
    <div className="font-mono text-sm">
      <div 
        className="flex items-center gap-2 py-0.5 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded px-1 transition-colors"
        style={{ paddingLeft: `${depth * 1.25}rem` }}
      >
        <span className="text-zinc-400 dark:text-zinc-500">
          {node.type === 'directory' ? '📂' : '📄'}
        </span>
        <span className={`${node.type === 'directory' ? 'font-semibold text-zinc-700 dark:text-zinc-300' : 'text-zinc-600 dark:text-zinc-400'}`}>
          {node.name}
        </span>
      </div>
      {node.children && node.children.map((child, index) => (
        <FileStructureView key={`${child.name}-${index}`} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}
