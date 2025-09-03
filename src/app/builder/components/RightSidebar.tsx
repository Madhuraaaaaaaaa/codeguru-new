"use client";

import { useState, useEffect } from "react";
import { Node } from "reactflow";

interface RightSidebarProps {
  selectedNode: Node | null;
}

export function RightSidebar({ selectedNode }: RightSidebarProps) {
  const [properties, setProperties] = useState<{ [key: string]: any }>({});

  useEffect(() => {
    // Reset properties when selected node changes
    setProperties({});
  }, [selectedNode]);

  if (!selectedNode) {
    return (
      <aside className="w-72 bg-white/70 backdrop-blur-md p-4 overflow-y-auto shadow-inner">
        <h2 className="text-lg font-semibold mb-4">Properties</h2>
        <p className="text-gray-600">Select a node to edit its properties.</p>
      </aside>
    );
  }

  // For demo, show dummy properties
  return (
    <aside className="w-72 bg-white/70 backdrop-blur-md p-4 overflow-y-auto shadow-inner">
      <h2 className="text-lg font-semibold mb-4">Properties</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Text</label>
          <input
            type="text"
            value={properties.text || ""}
            onChange={(e) => setProperties({ ...properties, text: e.target.value })}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
          <input
            type="color"
            value={properties.color || "#000000"}
            onChange={(e) => setProperties({ ...properties, color: e.target.value })}
            className="w-full h-8 p-0 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Padding</label>
          <input
            type="number"
            value={properties.padding || 0}
            onChange={(e) => setProperties({ ...properties, padding: Number(e.target.value) })}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Alignment</label>
          <select
            value={properties.alignment || "left"}
            onChange={(e) => setProperties({ ...properties, alignment: e.target.value })}
            className="w-full border border-gray-300 rounded-md p-2"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
