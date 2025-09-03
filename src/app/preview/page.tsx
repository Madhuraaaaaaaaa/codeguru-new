"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Code, Save, Eye, Download, Menu, ArrowLeft, Sun, Moon } from "lucide-react";

export default function PreviewPage() {
  const [projectName, setProjectName] = useState("My Project");
  const [darkMode, setDarkMode] = useState(true);
  const [lightBg, setLightBg] = useState(true);

  const handleBackToBuilder = () => {
    window.location.href = "/builder";
  };

  const handleDeploy = () => {
    alert("Deploying project...");
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleLightBg = () => {
    setLightBg(!lightBg);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className={`flex flex-col h-screen text-gray-900 dark:text-gray-100 ${
        lightBg
          ? "bg-gradient-to-b from-blue-50 via-blue-100 to-blue-200"
          : "bg-gradient-to-b from-sky-50 via-sky-100 to-sky-200"
      }`}>
        {/* Top Bar */}
        <nav className="h-16 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-b border-blue-200/50 flex items-center justify-between px-6 shadow-sm">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleBackToBuilder} className="flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" />
              Back to Builder
            </Button>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-48 h-8 text-sm bg-white/50 dark:bg-gray-700 border border-blue-200 focus:border-blue-400 focus:ring-blue-400/20 rounded-md px-2"
              placeholder="Project name"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" onClick={handleDeploy} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-200">
              <Download className="w-4 h-4 mr-2" />
              Deploy
            </Button>
            <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-md p-1">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={toggleLightBg} className="text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-md p-1">
              Light
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-md p-1">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </nav>

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left: Code Editor */}
          <div className="w-1/2 bg-blue-50 dark:bg-gray-800 p-4 overflow-auto rounded-r-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Code Editor</h2>
            <pre className="bg-gray-200 dark:bg-gray-900 rounded-md p-4 h-full overflow-auto font-mono text-sm">
{`// Example React component
import React from 'react';

export default function App() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Hello from Code Guru Preview!</h1>
      <p>This is a live preview of your generated frontend.</p>
    </div>
  );
}
`}
            </pre>
          </div>

          {/* Right: Live Preview in Device Mockup */}
          <div className="w-1/2 bg-blue-50 dark:bg-gray-900 p-4 flex flex-col items-center justify-center rounded-l-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Live Preview</h2>
            <div className="w-[375px] h-[667px] bg-black rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-20 h-1.5 bg-gray-700 rounded-full"></div>
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gray-700 rounded-full"></div>
              <div className="absolute inset-0 bg-white dark:bg-gray-800 p-6 overflow-auto">
                <div className="text-gray-900 dark:text-gray-100">
                  <h1 className="text-2xl font-bold mb-2">Hello from Code Guru Preview!</h1>
                  <p>This is a live preview of your generated frontend.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
