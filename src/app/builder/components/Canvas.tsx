"use client";

import { useDrop } from "react-dnd/dist/hooks";
import { useState, useRef, useEffect } from "react";

interface Block {
  id: string;
  type: string;
  content?: string;
  style?: React.CSSProperties;
}

export function Canvas({
  selectedElement,
  onSelectElement,
  onAddBlock,
}: {
  selectedElement: string | null;
  onSelectElement: (id: string | null) => void;
  onAddBlock: (block: Block) => void;
}) {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const dropRef = useRef<HTMLElement | null>(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "block",
    drop: (item: { id: string }) => {
      const newBlock: Block = {
        id: `${item.id}-${Date.now()}`,
        type: item.id,
        content: item.id === "text" ? "Sample Text" : undefined,
        style: {},
      };
      setBlocks((prev) => [...prev, newBlock]);
      onAddBlock(newBlock);
    },
    collect: (monitor: any) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  useEffect(() => {
    if (dropRef.current) {
      drop(dropRef.current);
    }
  }, [drop]);

  return (
    <main
      ref={dropRef}
      className="flex-1 bg-gradient-to-br from-gray-100 to-gray-200 p-8 rounded-3xl shadow-inner border border-gray-300 relative overflow-auto"
      style={{ minHeight: "calc(100vh - 96px)" }}
    >
      <div className="grid grid-cols-12 gap-6 h-full">
        {blocks.map((block) => (
          <div
            key={block.id}
            onClick={() => onSelectElement(block.id)}
            className={`col-span-3 p-6 rounded-xl cursor-pointer transition-shadow duration-300 ${
              selectedElement === block.id ? "ring-4 ring-blue-500 shadow-lg" : "shadow-md"
            } bg-white`}
            style={block.style}
          >
            {block.type === "text" && (
              <p className="text-gray-900 font-sans text-base">{block.content}</p>
            )}
            {block.type === "button" && (
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-md hover:from-blue-700 hover:to-blue-800 transition">
                Button
              </button>
            )}
            {block.type === "image" && (
              <div className="w-full h-28 bg-gray-300 flex items-center justify-center rounded-lg shadow-inner">
                Image Placeholder
              </div>
            )}
            {block.type === "form" && (
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Input"
                  className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-md hover:from-blue-700 hover:to-blue-800 transition"
                >
                  Submit
                </button>
              </form>
            )}
            {block.type === "container" && (
              <div className="border border-gray-400 rounded-lg p-6 shadow-inner bg-white">
                Container
              </div>
            )}
          </div>
        ))}
      </div>
      {isOver && (
        <div className="absolute inset-0 bg-blue-300 bg-opacity-30 pointer-events-none rounded-3xl shadow-lg" />
      )}
    </main>
  );
}
