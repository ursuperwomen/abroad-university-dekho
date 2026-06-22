/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Compass, FileText, Landmark, Users, MessageSquareCode, School, Menu, X, ShieldAlert } from "lucide-react";
import { ActiveTab } from "../types";

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  enquiryCount: number;
}

export default function Navbar({ activeTab, setActiveTab, enquiryCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home" as ActiveTab, name: "Home", icon: Compass },
    { id: "universities" as ActiveTab, name: "Chinese Universities", icon: Landmark },
    { id: "visa-guidance" as ActiveTab, name: "Visa Guide & Blogs", icon: FileText },
    { id: "testimonials" as ActiveTab, name: "Student Testimonials", icon: Users },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FCFCFA]/95 backdrop-blur-md border-b border-stone-200/65 shadow-xs" id="nav-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Brand */}
          <div className="flex items-center cursor-pointer" onClick={() => setActiveTab("home")} id="brand-logo">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-11 h-11 bg-[#6B0D23] rounded-xl flex items-center justify-center text-[#E5C158] font-serif font-black shadow-sm border border-[#E5C158]/25">
                AUD
              </div>
              <div className="flex flex-col">
                <span className="text-[#6B0D23] font-serif tracking-tight text-xl font-bold leading-none">
                  Abroad University
                </span>
                <span className="text-amber-700 uppercase tracking-widest text-[10px] font-bold leading-tight flex items-center gap-1 mt-0.5">
                  Dekho <span className="text-[#6B0D23]">|</span> China Portal
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-1.5 font-sans" id="desktop-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all ${
                    isActive
                      ? "bg-[#6B0D23]/5 text-[#6B0D23] font-bold border-b-2 border-[#6B0D23]"
                      : "text-stone-600 hover:text-[#6B0D23] hover:bg-stone-50"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#6B0D23]" : "text-stone-400"}`} />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Desktop Action Handles */}
          <div className="hidden md:flex items-center gap-3 font-sans" id="desktop-actions">
            {/* Counselor login mock */}
            <button
              id="counselor-desk-btn"
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all border ${
                activeTab === "dashboard"
                  ? "bg-stone-900 text-[#E5C158] border-stone-900"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200 border-transparent hover:text-[#6B0D23]"
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Counselor Desk
              {enquiryCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[9px] text-white font-bold leading-none animate-pulse">
                  {enquiryCount}
                </span>
              )}
            </button>

            <button
              id="apply-top-cta"
              onClick={() => setActiveTab("enquiry")}
              className="bg-gradient-to-r from-[#6B0D23] to-[#800C2C] hover:from-[#5A0A1E] hover:to-[#6B0D23] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition duration-300 shadow-sm border-b border-[#4A0514] flex items-center gap-1.5 cursor-pointer"
            >
              <MessageSquareCode className="w-4 h-4 text-[#E5C158]" />
              Apply Now
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center md:hidden" id="mobile-trigger">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-600 hover:text-[#6B0D23] p-2 rounded-lg hover:bg-stone-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FCFCFA] border-t border-stone-200/60 px-4 pt-2 pb-6 space-y-2 animate-fadeIn" id="mobile-menu-panel">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left text-xs uppercase tracking-wider font-semibold transition-all ${
                  isActive
                    ? "bg-[#6B0D23]/5 text-[#6B0D23] font-bold"
                    : "text-stone-600 hover:bg-stone-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#6B0D23]" : "text-stone-400"}`} />
                {item.name}
              </button>
            );
          })}
          <hr className="border-stone-150 my-2" />
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={() => {
                setActiveTab("dashboard");
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-stone-100 text-stone-700 border border-stone-200"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
              Counselor ({enquiryCount})
            </button>
            <button
              onClick={() => {
                setActiveTab("enquiry");
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-[#6B0D23] text-white"
            >
              <MessageSquareCode className="w-3.5 h-3.5 text-[#E5C158]" />
              Enquire Free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
