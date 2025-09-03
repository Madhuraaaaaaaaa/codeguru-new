"use client";

import React from "react";

export const AllBlocks = {
  Header: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px] flex items-center justify-center">
      <h1 className="text-xl font-semibold">Page Header Section</h1>
    </div>
  ),
  Navigation: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[80px] flex items-center justify-center">
      <nav className="flex space-x-4 text-gray-700">
        <a href="#" className="hover:text-blue-600 cursor-pointer">Home</a>
        <a href="#" className="hover:text-blue-600 cursor-pointer">About</a>
        <a href="#" className="hover:text-blue-600 cursor-pointer">Services</a>
        <a href="#" className="hover:text-blue-600 cursor-pointer">Contact</a>
      </nav>
    </div>
  ),
  Footer: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[80px] text-center text-gray-600">
      Page Footer Section © 2024
    </div>
  ),
  Sidebar: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px] flex items-center justify-center">
      Side Navigation Panel
    </div>
  ),
  Container: ({ children }: { children?: React.ReactNode }) => (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      {children || "Content Wrapper Container"}
    </div>
  ),
  ColumnLayout: ({ children }: { children?: React.ReactNode }) => (
    <div className="grid grid-cols-2 gap-4 min-h-[120px]">{children || "Multi-column layout"}</div>
  ),
  HeroSection: () => (
    <div className="p-8 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow-lg min-h-[160px] flex flex-col justify-center">
      <h2 className="text-3xl font-bold mb-2">Main Hero Banner</h2>
      <p className="text-lg max-w-xl">Create stunning hero sections easily.</p>
    </div>
  ),
  TextBlock: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[80px] flex items-center justify-center">
      <p className="text-gray-800 text-base">Sample Text</p>
    </div>
  ),
  Image: () => (
    <div className="w-full h-48 bg-gray-300 rounded-lg shadow-inner flex items-center justify-center text-gray-600">
      Image Placeholder
    </div>
  ),
  VideoPlayer: () => (
    <div className="w-full h-48 bg-black rounded-lg shadow-lg flex items-center justify-center text-white">
      Video Playback Component
    </div>
  ),
  AudioPlayer: () => (
    <div className="p-4 bg-gray-200 rounded-lg shadow-inner text-center min-h-[80px]">
      Audio Playback Component
    </div>
  ),
  ImageGallery: () => (
    <div className="grid grid-cols-3 gap-2 min-h-[120px]">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-24 bg-gray-300 rounded-lg shadow-inner" />
      ))}
    </div>
  ),
  Testimonial: () => (
    <blockquote className="p-6 bg-white rounded-lg shadow-md border border-gray-300 italic text-gray-700 min-h-[120px]">
      Customer testimonial goes here.
    </blockquote>
  ),
  FAQSection: () => (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Frequently Asked Questions
    </div>
  ),
  Button: () => (
    <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition min-h-[40px]">
      Button
    </button>
  ),
  ContactForm: () => (
    <form className="space-y-4 p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[160px]">
      <input
        type="text"
        placeholder="Name"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <textarea
        placeholder="Message"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Submit
      </button>
    </form>
  ),
  Card: () => (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Content Card
    </div>
  ),
  ModalDialog: () => (
    <div className="p-6 bg-white rounded-lg shadow-lg border border-gray-300 min-h-[120px]">
      Popup Modal Window
    </div>
  ),
  TabContainer: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Tabbed Content Switcher
    </div>
  ),
  Accordion: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Collapsible Content Sections
    </div>
  ),
  SearchBar: () => (
    <input
      type="search"
      placeholder="Search..."
      className="w-full p-2 border border-gray-300 rounded-md min-h-[40px]"
    />
  ),
  StarRating: () => (
    <div className="flex space-x-1 text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-5 h-5 fill-current"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.462a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.462a1 1 0 00-1.175 0l-3.39 2.462c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
        </svg>
      ))}
    </div>
  ),
  ProductCard: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Product Display Card
    </div>
  ),
  ShoppingCart: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Shopping Cart Widget
    </div>
  ),
  PricingTable: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Subscription Pricing Plans
    </div>
  ),
  CheckoutForm: () => (
    <form className="p-4 bg-white rounded-lg shadow-md border border-gray-300 space-y-4 min-h-[160px]">
      <input
        type="text"
        placeholder="Card Number"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <input
        type="text"
        placeholder="Expiration Date"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <input
        type="text"
        placeholder="CVV"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Checkout
      </button>
    </form>
  ),
  SocialMedia: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Social Media Links
    </div>
  ),
  Comments: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      User Comments Section
    </div>
  ),
  LikeButton: () => (
    <button className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition min-h-[40px]">
      Like
    </button>
  ),
  ShareButton: () => (
    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition min-h-[40px]">
      Share
    </button>
  ),
  BarChart: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Data Visualization Chart (Bar)
    </div>
  ),
  PieChart: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Circular Data Chart (Pie)
    </div>
  ),
  Statistics: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Key Metrics Display
    </div>
  ),
  ProgressBar: () => (
    <div className="w-full bg-gray-200 rounded-full h-4">
      <div className="bg-blue-600 h-4 rounded-full" style={{ width: "60%" }}></div>
    </div>
  ),
  Calendar: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Date Picker Calendar
    </div>
  ),
  Map: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Interactive Map
    </div>
  ),
  ContactInfo: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Contact Information Display
    </div>
  ),
  Newsletter: () => (
    <form className="p-4 bg-white rounded-lg shadow-md border border-gray-300 space-y-4 min-h-[160px]">
      <input
        type="email"
        placeholder="Email subscription"
        className="w-full p-2 border border-gray-300 rounded-md"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Subscribe
      </button>
    </form>
  ),
  TeamMembers: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Team Member Showcase
    </div>
  ),
  CountdownTimer: () => (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Event Countdown Timer
    </div>
  ),
  Breadcrumbs: () => (
    <nav className="p-4 bg-white rounded-lg shadow-md border border-gray-300 min-h-[120px]">
      Navigation Breadcrumbs
    </nav>
  ),
};
