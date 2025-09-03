"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  Layout, 
  Type, 
  Image, 
  Play, 
  MousePointer, 
  Mail, 
  CreditCard, 
  MessageCircle, 
  BarChart3, 
  Calendar, 
  Users,
  Navigation,
  AlignJustify,
  Sidebar as SidebarIcon,
  Sparkles,
  Square,
  Video,
  ShoppingCart,
  Share2,
  Database,
  Settings
} from 'lucide-react';

const componentCategories = [
  {
    name: 'Layout',
    icon: Layout,
    color: 'from-blue-500 to-cyan-500',
    components: [
      { name: 'Header', icon: AlignJustify, description: 'Top navigation bar' },
      { name: 'Navigation', icon: Navigation, description: 'Menu navigation' },
      { name: 'Footer', icon: Square, description: 'Bottom section' },
      { name: 'Sidebar', icon: SidebarIcon, description: 'Side panel' },
      { name: 'Container', icon: Layout, description: 'Content wrapper' }
    ]
  },
  {
    name: 'Content',
    icon: Type,
    color: 'from-green-500 to-emerald-500',
    components: [
      { name: 'Hero Section', icon: Sparkles, description: 'Main banner area' },
      { name: 'Text Block', icon: Type, description: 'Rich text content' },
      { name: 'Image', icon: Image, description: 'Single image' },
      { name: 'Video Player', icon: Video, description: 'Embedded video' },
      { name: 'Gallery', icon: Image, description: 'Image collection' }
    ]
  },
  {
    name: 'Interactive',
    icon: MousePointer,
    color: 'from-purple-500 to-pink-500',
    components: [
      { name: 'Button', icon: MousePointer, description: 'Call to action' },
      { name: 'Contact Form', icon: Mail, description: 'Form fields' },
      { name: 'Modal', icon: Square, description: 'Popup dialog' },
      { name: 'Tabs', icon: Layout, description: 'Tabbed content' },
      { name: 'Accordion', icon: Layout, description: 'Collapsible sections' }
    ]
  },
  {
    name: 'E-Commerce',
    icon: ShoppingCart,
    color: 'from-orange-500 to-red-500',
    components: [
      { name: 'Pricing Table', icon: CreditCard, description: 'Pricing plans' },
      { name: 'Checkout Form', icon: CreditCard, description: 'Payment form' },
      { name: 'Product Card', icon: ShoppingCart, description: 'Product display' },
      { name: 'Cart', icon: ShoppingCart, description: 'Shopping cart' }
    ]
  },
  {
    name: 'Social',
    icon: Share2,
    color: 'from-teal-500 to-blue-500',
    components: [
      { name: 'Comments', icon: MessageCircle, description: 'Comment section' },
      { name: 'Social Share', icon: Share2, description: 'Share buttons' },
      { name: 'Testimonials', icon: Users, description: 'Customer reviews' },
      { name: 'Team Members', icon: Users, description: 'Team showcase' }
    ]
  },
  {
    name: 'Data',
    icon: BarChart3,
    color: 'from-indigo-500 to-purple-500',
    components: [
      { name: 'Charts', icon: BarChart3, description: 'Data visualization' },
      { name: 'Calendar', icon: Calendar, description: 'Date picker' },
      { name: 'Table', icon: Database, description: 'Data table' },
      { name: 'Stats', icon: BarChart3, description: 'Key metrics' }
    ]
  },
  {
    name: 'Utility',
    icon: Settings,
    color: 'from-gray-500 to-slate-500',
    components: [
      { name: 'Divider', icon: Layout, description: 'Section separator' },
      { name: 'Spacer', icon: Square, description: 'Empty space' },
      { name: 'Embed', icon: Play, description: 'Custom code' }
    ]
  }
];

export default function PreviewPage() {
  const [activeCategory, setActiveCategory] = useState('Layout');

  const handleDragStart = (e: React.DragEvent, componentName: string) => {
    e.dataTransfer.setData('text/plain', componentName);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="flex h-screen">
      {/* Left Sidebar: Component Library */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-3">Components</h2>
          {/* Category tabs */}
          <div className="space-y-1">
            {componentCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all ${
                  activeCategory === category.name
                    ? 'bg-gradient-to-r ' + category.color + ' text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Components list */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {componentCategories
              .find(cat => cat.name === activeCategory)
              ?.components.map((component) => (
                <Card
                  key={component.name}
                  draggable
                  onDragStart={(e) => handleDragStart(e, component.name)}
                  className="p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-all border border-gray-200 hover:border-purple-300 group"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${
                      componentCategories.find(cat => cat.name === activeCategory)?.color
                    } text-white group-hover:scale-110 transition-transform`}>
                      <component.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{component.name}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">{component.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        </ScrollArea>
      </div>

      {/* Center Canvas */}
      <div className="flex-1 bg-gray-50 p-6 overflow-auto relative">
        <div className="border border-dashed border-gray-300 rounded-lg h-full bg-white shadow-inner">
          <p className="text-gray-400 text-center mt-20">Drag components here to build your UI</p>
        </div>
      </div>

      {/* Right Sidebar: Properties Panel */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Properties</h3>
        <p className="text-gray-500 text-sm">Select a component to edit its properties</p>
        {/* Tabs for Style, Content, Advanced can be added here */}
      </div>
    </div>
  );
}
