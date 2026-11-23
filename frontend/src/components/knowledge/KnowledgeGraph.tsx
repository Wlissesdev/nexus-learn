'use client';

import React, { useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Handle, 
  Position, 
  Node, 
  Edge, 
  NodeProps,
  BackgroundEdge
} from 'reactflow';
import 'reactflow/dist/style.css';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// --- Custom Node Component ---
const KnowledgeNode = ({ data }: NodeProps) => {
  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "px-4 py-2 rounded-xl border shadow-2xl backdrop-blur-xl transition-all",
        "bg-black/40 border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]",
        "text-slate-200 min-w-[150px] text-center"
      )}
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-cyan-500 border-none" />
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
          {data.category}
        </span>
        <span className="text-sm font-semibold">{data.label}</span>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-cyan-500 border-none" />
    </motion.div>
  );
};

const nodeTypes = {
  knowledge: KnowledgeNode,
};

// --- Initial Data ---
const initialNodes: Node[] = [
  { 
    id: '1', 
    type: 'knowledge', 
    data: { label: 'Next.js 14', category: 'Frontend' }, 
    position: { x: 250, y: 0 } 
  },
  { 
    id: '2', 
    type: 'knowledge', 
    data: { label: 'TypeScript', category: 'Language' }, 
    position: { x: 100, y: 100 } 
  },
  { 
    id: '3', 
    type: 'knowledge', 
    data: { label: 'Tailwind CSS', category: 'Styling' }, 
    position: { x: 400, y: 100 } 
  },
  { 
    id: '4', 
    type: 'knowledge', 
    data: { label: 'React Flow', category: 'Visualization' }, 
    position: { x: 250, y: 200 } 
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#22d3ee', strokeWidth: 2 } },
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#22d3ee', strokeWidth: 2 } },
  { id: 'e2-4', source: '2', target: '4', animated: true, style: { stroke: '#22d3ee', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: '#22d3ee', strokeWidth: 2 } },
];

export default function KnowledgeGraph() {
  return (
    <div className="w-full h-[calc(100vh-64px)] bg-transparent">
      <ReactFlow 
        nodes={initialNodes} 
        edges={initialEdges} 
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#333" gap={20} />
        <Controls className="bg-black/40 border-white/10 fill-white" />
      </ReactFlow>
    </div>
  );
}
