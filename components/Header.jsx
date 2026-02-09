"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Search,
  Menu,
  ShoppingCart,
  MoreHorizontal,
  X,
  ChevronRight,
  ChevronDown,
  User,
  Globe
} from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Level 1 Accordion State
  const [openMobileSub, setOpenMobileSub] = useState(null);
  // Level 2 Accordion State (For nested items like "Skin Care Treatments")
  const [openNestedSub, setOpenNestedSub] = useState(null);

  // --- DATA ---

  const skinCareSubItems = [
    { title: "Skin Care Treatments", items: ["Acne Treatment", "Anti-Aging", "Brightening", "Laser Therapy", "Hydration", "Scar Removal", "Peeling", "Firming", "Detox", "Consultation"] },
    { title: "Skin Care Products", items: ["Cleansers", "Moisturizers", "Serums", "Sunscreen", "Toners", "Eye Cream", "Face Masks", "Exfoliators", "Night Cream", "Lip Care"] }
  ];

  const hairCareSubItems = [
    { title: "Hair Treatments", items: ["Hair Fall", "Dandruff", "Damage Repair", "Growth", "Volume"] },
    { title: "Hair Products", items: ["Shampoo", "Conditioner", "Hair Oil", "Serum", "Mask"] }
  ];

  const standardLinks = ["Product 1", "Product 2", "Product 3", "Product 4", "Product 5"];

  // Toggle Level 1 (e.g. Skin Care)
  const toggleMobileSub = (name) => {
    setOpenMobileSub(openMobileSub === name ? null : name);
    // Optional: Close nested when closing parent
    if (openMobileSub === name) setOpenNestedSub(null); 
  };

  // Toggle Level 2 (e.g. Skin Care Treatments)
  const toggleNestedSub = (name) => {
    setOpenNestedSub(openNestedSub === name ? null : name);
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 font-sans relative z-50">
      
      {/*TOP BAR (Desktop Only)*/}
      <div className="hidden lg:flex max-w-7xl mx-auto px-4 h-14 items-center justify-between border-b border-gray-100">
        <div className="flex items-center space-x-4 flex-1">
          <Facebook size={16} className="text-blue-500 hover:text-blue-600 cursor-pointer" />
          <Instagram size={16} className="text-pink-500 hover:text-pink-600 cursor-pointer" />
          <Youtube size={16} className="text-red-500 hover:text-red-600 cursor-pointer" />
          <X size={16} className="text-gray-800 hover:text-gray-900 cursor-pointer" />
          
        </div>
        
        {/* MIDDLE: Site Logo (Desktop) */}
        <div className="hidden md:flex flex-1 justify-center">
          <Link href="/" className="flex items-center">
              <Image 
                src={"https://bioxin.com/_next/image?url=%2Flogo.png&w=256&q=75"}
                alt="site logo"
                height={40}
                width={100}
                className="object-contain"
              />
          </Link>
         </div>
        
        {/* Right menu and search */}
        <div className="hidden md:flex flex-1 justify-end items-center space-x-6">
          <button className="text-black cursor-pointer">
            <Search size={20} />
          </button>

          <nav className="flex items-center space-x-6 text-xs font-bold text-gray-700 uppercase">
            <Link href="/about" className="cursor-pointer">About Us</Link>
            <Link href="/login" className="cursor-pointer">Login</Link>
            <Link href="/career" className="cursor-pointer" >Career</Link>
            
            {/* XL Only Menu Items */}
            <div className="hidden xl:flex items-center space-x-6">
              <Link href="/branches" className="hover:text-green-600 transition">Branches</Link>
              <div className="relative group cursor-pointer h-14 flex items-center">
                <Link href="/blog" className="hover:text-green-600 transition">Blog</Link>
                {/* Blog Dropdown */}
                <div className="absolute top-full right-0 w-32 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                  <Link href="/blog" className="block px-4 py-2 hover:bg-gray-50 text-gray-600 hover:text-black capitalize">Blog</Link>
                  <Link href="/vlog" className="block px-4 py-2 hover:bg-gray-50 text-gray-600 hover:text-black capitalize">Vlog</Link>
                </div>
              </div>
            </div>

            {/* Dots Menu (MD/LG) */}
            <div className="relative group xl:hidden h-14 flex items-center">
              <button className="flex items-center focus:outline-none hover:bg-gray-100 rounded-full p-1 cursor-pointer">
                <MoreHorizontal size={20} />
              </button>
              <div className="absolute right-0 top-full w-40 bg-white border border-gray-200 shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/branches" className="block px-4 py-2 hover:bg-gray-50 text-gray-700 capitalize">Branches</Link>
                <div className="relative group/nested">
                  <div className="flex justify-between items-center w-full px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700 capitalize">
                    <span>Blog</span> <ChevronRight size={14} />
                  </div>
                  <div className="absolute right-full top-0 w-32 bg-white border border-gray-200 shadow-lg py-2 opacity-0 invisible group-hover/nested:opacity-100 group-hover/nested:visible transition-all mr-1">
                    <Link href="/blog" className="block px-4 py-2 hover:bg-gray-50 text-gray-600">Blog</Link>
                    <Link href="/vlog" className="block px-4 py-2 hover:bg-gray-50 text-gray-600">Vlog</Link>
                  </div>
                </div>
              </div>
            </div>

          </nav>
        </div>
      </div>

      {/* BOTTOM BAR / MAIN NAV (Desktop Only) */}
      <div className="hidden lg:block bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
            <ul className="flex items-center space-x-1 h-full">
              
              {/* 1. Home */}
              <li>
                <Link href="/" className="px-3 py-4 block text-sm font-semiboldtransition cursor-pointer">Home</Link>
              </li>

              {/* 2. Skin Care (Mega Menu) */}
              <li className="group/main relative">
                <button className="flex items-center gap-1 px-3 py-4 text-sm font-semibold transition cursor-pointer">
                  Skin Care <ChevronDown size={14} className="mt-0.5" />
                </button>
                {/* Level 1 Dropdown */}
                <div className="absolute top-full left-0 w-64 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover/main:opacity-100 group-hover/main:visible transition-all duration-200">
                  {skinCareSubItems.map((sub, idx) => (
                    <div key={idx} className="group/sub relative">
                      <div className="flex justify-between items-center px-4 py-3 hover:bg-gray-50 cursor-pointer">
                        <span className="text-sm font-medium">{sub.title}</span>
                        <ChevronRight size={14} />
                      </div>
                      {/* Level 2: Wide Mega Dropdown */}
                      <div className="absolute left-full top-0 w-125 bg-white border border-gray-100 shadow-2xl p-6 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 flex gap-8">
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-yellow-500 uppercase tracking-wider mb-4">Skin Problem</h4>
                          <ul className="space-y-1">
                            {sub.items.map((item, i) => (
                              <li key={i}><Link href="#" className="block px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded transition">{item}</Link></li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-yellow-500 uppercase tracking-wider mb-4">Treatment Category</h4>
                          <ul className="space-y-1">
                            {sub.items.map((item, i) => (
                              <li key={i}><Link href="#" className="block px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded transition">{item}</Link></li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </li>

              {/* 3. Hair Care (Mega Menu) */}
              <li className="group/main relative">
                <button className="flex items-center gap-1 px-3 py-4 text-sm font-semibold transition cursor-pointer">
                  Hair Care <ChevronDown size={14} className="mt-0.5" />
                </button>
                <div className="absolute top-full left-0 w-64 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover/main:opacity-100 group-hover/main:visible transition-all duration-200">
                  {hairCareSubItems.map((sub, idx) => (
                      <div key={idx} className="group/sub relative">
                      <div className="flex justify-between items-center px-4 py-3 hover:bg-gray-50 cursor-pointer">
                        <span className="text-sm font-medium">{sub.title}</span>
                        <ChevronRight size={14} />
                      </div>
                      <div className="absolute left-full top-0 w-125 bg-white border border-gray-100 shadow-2xl p-6 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 flex gap-8">
                          <div className="flex-1">
                            <h4 className="text-xs font-bold text-yellow-500 uppercase tracking-wider mb-4">Concern</h4>
                            {standardLinks.map(l => <Link key={l} href="#" className="block px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded">{l}</Link>)}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xs font-bold text-yellow-500 uppercase tracking-wider mb-4">Solutions</h4>
                            {standardLinks.map(l => <Link key={l} href="#" className="block px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded">{l}</Link>)}
                          </div>
                      </div>
                      </div>
                  ))}
                </div>
              </li>

              {/* 4-7. Narrow Dropdowns */}
              {["Baby Care", "Supplements", "Smart Life Style", "Skin Care Brands"].map((name) => (
                <li key={name} className="group/main relative">
                  <button className="flex items-center gap-1 px-3 py-4 text-sm font-semibold transition cursor-pointer">
                    {name} <ChevronDown size={14} />
                  </button>
                  <div className="absolute top-full left-0 w-52 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover/main:opacity-100 group-hover/main:visible transition-all duration-200">
                    <ul className="py-2">
                      {standardLinks.map((item, i) => (
                        <li key={i}>
                          <Link href="#" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 transition">{item}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}

              {/* 8. Ingredients */}
              <li>
                <Link href="/ingredients" className="px-3 py-4 block text-sm font-semibold transition cursor-pointer
                ">Ingredients</Link>
              </li>
            </ul>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-6">
              <button className="text-gray-700 cursor-pointer"><User size={20} /></button>
              <div className="relative cursor-pointer group">
                <ShoppingCart size={20} className="text-gray-700 cursor-pointer" />
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </div>
              <button className="text-gray-700 cursor-pointer"><Globe size={20} /></button>
            </div>
        </div>
      </div>

      {/* MOBILE HEADER (Icons Layout) */}
      <div className="flex lg:hidden items-center justify-between px-4 h-16 border-b border-gray-100">
        {/* Left: Hamburger & Search */}
        <div className="flex items-center space-x-4 flex-1">
          <Menu size={26} className="cursor-pointer text-gray-800" onClick={() => setIsMobileMenuOpen(true)} />
          <Search size={22} className="cursor-pointer text-gray-800" />
        </div>
        
        {/* Middle: Logo */}
        <div className="flex justify-center cursor-pointer">
           <Image 
             src={"https://bioxin.com/_next/image?url=%2Flogo.png&w=256&q=75"}
             alt="site logo"
             height={35}
             width={90}
             className="object-contain"
           />
        </div>

        {/* Right: Cart & Globe */}
        <div className="flex items-center justify-end space-x-4 flex-1">
          <div className="relative">
            <ShoppingCart size={22} className="text-gray-800 cursor-pointer" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </div>
          <Globe size={22} className="text-gray-800 cursor-pointer" />
        </div>
      </div>

      {/* MOBILE SIDEBAR (Drawer) */}
      {/* Overlay */}
      <div className={`fixed inset-0 bg-black/50 z-60 transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} onClick={() => setIsMobileMenuOpen(false)} />
      
      {/* Drawer Content */}
      <div className={`fixed top-0 left-0 bottom-0 w-full bg-white z-70 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-gray-200 bg-gray-50">
          <X size={26} className="cursor-pointer text-gray-600" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="flex items-center space-x-4 ">
            <User size={22} className="text-gray-700 cursor-pointer" />
            <div className="relative">
              <ShoppingCart size={22} className="text-gray-700 cursor-pointer" />
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">0</span>
            </div>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <div className="overflow-y-auto h-[calc(100vh-64px)] pb-10">
          <nav className="p-2">
            <ul className="space-y-1">
              
              {/* Home */}
              <li className="border-b border-gray-50">
                 <Link href="/" className="block px-4 py-4 text-sm font-bold uppercase text-gray-800 hover:bg-gray-50 hover:text-blue-300">Home</Link>
              </li>

              {/* Skin Care Mobile */}
              <li className="border-b border-gray-50">
                <div className="flex justify-between items-center px-4 py-4 cursor-pointer hover:bg-gray-50" onClick={() => toggleMobileSub("Skin Care")}>
                  <span className={`text-sm font-bold uppercase ${openMobileSub === "Skin Care" ? "text-blue-300" : "text-gray-800"}`}>Skin Care</span>
                  <ChevronDown size={18} className={`transition-transform duration-200 ${openMobileSub === "Skin Care" ? "rotate-180" : ""}`} />
                </div>
                {openMobileSub === "Skin Care" && (
                  <ul className="bg-gray-50 ml-4  mb-2">
                    {skinCareSubItems.map((sub, i) => (
                      <li key={i}>
                        {/* Level 2 Toggle */}
                        <div 
                          className="flex justify-between items-center px-6 py-3 cursor-pointer border-b border-gray-200 hover:bg-gray-100"
                          onClick={() => toggleNestedSub(sub.title)}
                        >
                          <span className={`text-sm font-medium ${openNestedSub === sub.title ? "text-blue-300" : "text-gray-600"}`}>
                            {sub.title}
                          </span>
                          <ChevronDown size={14} className={`text-gray-500 transition-transform duration-200 ${openNestedSub === sub.title ? "rotate-180" : ""}`} />
                        </div>

                        {/* Level 3 Items */}
                        {openNestedSub === sub.title && (
                          <ul className="bg-gray-100 py-2">
                            {sub.items.map((item, j) => (
                              <li key={j}
                                className="border-b border-gray-200"
                              >
                                <Link href="#" className="block pl-10 pr-4 py-2 text-sm text-gray-500 hover:text-blue-300">
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Hair Care Mobile */}
              <li className="border-b border-gray-50">
                <div className="flex justify-between items-center px-4 py-4 cursor-pointer hover:bg-gray-50" onClick={() => toggleMobileSub("Hair Care")}>
                  <span className={`text-sm font-bold uppercase ${openMobileSub === "Hair Care" ? "text-blue-300" : "text-gray-800"}`}>Hair Care</span>
                  <ChevronDown size={18} className={`transition-transform duration-200 ${openMobileSub === "Hair Care" ? "rotate-180" : ""}`} />
                </div>
                {openMobileSub === "Hair Care" && (
                  <ul className="bg-gray-50 ml-4 mb-2">
                      {hairCareSubItems.map((sub, i) => (
                      <li key={i}>
                        {/* Level 2 Toggle */}
                        <div 
                          className="flex justify-between items-center px-6 py-3 cursor-pointer border-b border-gray-200 hover:bg-gray-100"
                          onClick={() => toggleNestedSub(sub.title)}
                        >
                          <span className={`text-sm font-medium ${openNestedSub === sub.title ? "text-blue-300" : "text-gray-600"}`}>
                            {sub.title}
                          </span>
                          <ChevronDown size={14} className={`text-gray-500 transition-transform duration-200 ${openNestedSub === sub.title ? "rotate-180" : ""}`} />
                        </div>

                        {/* Level 3 Items */}
                        {openNestedSub === sub.title && (
                          <ul className="bg-gray-100 py-2">
                            {sub.items.map((item, j) => (
                              <li key={j}
                                className="border-b border-gray-200"
                              >
                                <Link href="#" className="block pl-10 pr-4 py-2 text-sm text-gray-500 hover:text-blue-300">
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Other Dropdowns Mobile */}
              {["Baby Care", "Supplements", "Smart Life Style", "Skin Care Brands"].map((name) => (
                <li key={name} className="border-b border-gray-50">
                  <div className="flex justify-between items-center px-4 py-4 cursor-pointer hover:bg-gray-50 border-b border-gray-200" onClick={() => toggleMobileSub(name)}>
                    <span className={`text-sm font-bold uppercase ${openMobileSub === name ? "text-blue-300" : "text-gray-800"}`}>{name}</span>
                    <ChevronDown size={18} className={`transition-transform duration-200 ${openMobileSub === name ? "rotate-180" : ""}`} />
                  </div>
                  {openMobileSub === name && (
                    <ul className="bg-gray-50 ml-4 border-green-200 mb-2">
                        {standardLinks.map((link, i) => (
                        <li key={i}
                          className="border-b border-gray-200"
                        >
                           <Link href="#" className="block px-6 py-3 text-sm text-gray-600 hover:text-blue-300">{link}</Link>
                        </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}

              {/* Ingredients */}
              <li>
                 <Link href="/ingredients" className="block px-4 py-4 text-sm font-bold uppercase text-gray-800 hover:bg-gray-50">Ingredients</Link>
              </li>

            </ul>

            {/* Additional Links (About, Career etc) */}
            <div className="mt-6 pt-6 px-4 space-y-4 text-xs font-bold uppercase text-gray-500">
              <Link href="/about" className="block ">About Us</Link>
              <Link href="/branches" className="block 00">Branches</Link>
              <Link href="/career" className="block ">Career</Link>
              <Link href="/blog" className="block ">Blog</Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;