"use client";

import React, { useState, useCallback, useMemo } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  OnConnect,
} from "reactflow";
import "reactflow/dist/style.css";

import { TopNavigation } from "./components/TopNavigation";
import { LeftSidebar } from "./components/LeftSidebar";
import { RightSidebar } from "./components/RightSidebar";
import { AllBlocks } from "./components/AllBlocks";

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

const nodeTypes = {};
const edgeTypes = {};

export default function BuilderPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const onConnect: OnConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  };

  const onAddNode = (type: string) => {
    const id = `${type}-${+new Date()}`;
    const newNode: Node = {
      id,
      type: "default",
      position: { x: 250, y: 5 },
      data: { label: React.createElement(AllBlocks[type as keyof typeof AllBlocks]) },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const memoizedNodeTypes = useMemo(() => nodeTypes, []);
  const memoizedEdgeTypes = useMemo(() => edgeTypes, []);

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation />
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar onAddNode={onAddNode} />
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            fitView
            nodeTypes={memoizedNodeTypes}
            edgeTypes={memoizedEdgeTypes}
          >
            <Background />
            <MiniMap />
            <Controls />
          </ReactFlow>
        </div>
        <RightSidebar selectedNode={selectedNode} />
      </div>
    </div>
  );
}
