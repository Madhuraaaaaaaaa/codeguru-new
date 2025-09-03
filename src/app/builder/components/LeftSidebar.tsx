"use client";

import { AllBlocks } from "./AllBlocks";

const blocks = Object.keys(AllBlocks);

function DraggableBlock({ id }: { id: string }) {
  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("application/reactflow", id);
        event.dataTransfer.effectAllowed = "move";
      }}
      className="cursor-move select-none rounded-md p-3 mb-3 bg-white/80 backdrop-blur-md shadow-md flex items-center space-x-3"
    >
      <span className="font-semibold">{id}</span>
    </div>
  );
}

export function LeftSidebar({ onAddNode }: { onAddNode: (type: string) => void }) {
  return (
    <aside className="w-60 bg-white/70 backdrop-blur-md p-4 overflow-y-auto shadow-inner">
      <h2 className="text-lg font-semibold mb-4">Components</h2>
      {blocks.map((block) => (
        <DraggableBlock key={block} id={block} />
      ))}
    </aside>
  );
}
