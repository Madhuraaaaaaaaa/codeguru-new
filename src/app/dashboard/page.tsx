"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { ChevronDown, Edit, Eye, Trash2 } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Project Alpha",
    lastUpdated: "2024-04-20",
    status: "Draft",
  },
  {
    id: 2,
    name: "Project Beta",
    lastUpdated: "2024-04-18",
    status: "Published",
  },
  {
    id: 3,
    name: "Project Gamma",
    lastUpdated: "2024-04-15",
    status: "Draft",
  },
];

export default function DashboardPage() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-blue-100 to-blue-900 p-8">
      {/* Navbar */}
      <nav className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Code Guru
        </h1>
        <div className="flex items-center space-x-4">
          <input
            type="search"
            placeholder="Search projects..."
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-2 rounded-full bg-white/30 backdrop-blur-sm px-3 py-1"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=48&q=80"
                alt="Profile Avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-white font-semibold">User</span>
              <ChevronDown className="w-4 h-4 text-white" />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-10">
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Settings</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Create New Project Button */}
      <div className="mb-8">
        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
          + Create New Project
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="bg-white/30 backdrop-blur-sm rounded-lg shadow-lg border border-white/20"
          >
            <CardHeader>
              <CardTitle className="text-gray-900">{project.name}</CardTitle>
              <CardDescription className="text-gray-700">
                Last updated: {project.lastUpdated}
              </CardDescription>
              <span
                className={
                  project.status === "Published"
                    ? "inline-block px-2 py-1 rounded text-xs font-semibold bg-green-500 text-white"
                    : "inline-block px-2 py-1 rounded text-xs font-semibold bg-yellow-400 text-black"
                }
              >
                {project.status}
              </span>
            </CardHeader>
            <CardContent className="flex justify-between mt-4">
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center space-x-1 text-red-500 border-red-500 hover:bg-red-500 hover:text-white">
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
