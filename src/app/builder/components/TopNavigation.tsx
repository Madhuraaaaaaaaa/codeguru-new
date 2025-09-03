"use client";

import { Button } from "@/components/ui/button";

export function TopNavigation() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md shadow-md">
      <div className="text-2xl font-bold text-gray-900">Code Guru</div>
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Project Name"
          className="px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
          Save
        </Button>
        <Button variant="outline">Preview</Button>
        <Button variant="outline">Generate Code</Button>
      </div>
    </nav>
  );
}
