/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GraduationCap, Trophy, Globe, PlaneTakeoff, HeartHandshake, CheckCircle2, ChevronRight, BookOpen } from "lucide-react";
import { ActiveTab } from "../types";
import { PREFERRED_COURSES } from "../data";

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
  setSearchFilter?: (course: string) => void;
}

export default function Hero({ setActiveTab, setSearchFilter }: HeroProps) {
  const [selectedCourse, setSelectedCourse] = useState("");

  const handleSearchClick = () => {
    if (selectedCourse && setSearchFilter) {
      setSearchFilter(selectedCourse);
    }
    setActiveTab("universities");
  };

  const keyFeats = [
    {
      title: "World’s Top Universities",
      desc: "Study at institutions rank higher than Oxford/Yale in modern engineering, computing, and medicine.",
      icon: Trophy,
      color: "text-amber-500 bg-amber-50"
    },
    {
      title: "Full Government Scholarships",
      desc: "Our students routinely secure full tution exemption, free housing, and monthly living stipends (CSC plan).",
      icon: GraduationCap,
      color: "text-rose-700 bg-rose-50"
    },
    {
      title: "Seamless Visa Delivery",
      desc: "Full guidance in acquiring JW202/JW201 letters, medical checks, and 100% Embassy approval guidance.",
      icon: PlaneTakeoff,
      color: "text-emerald-700 bg-emerald-50"
    }
  ];

  const valueProps = [
    "No IELTS/TOEFL required in top English-medium majors",
    "Internationally recognized degrees (WHO, PMDC, NMC and global equivalent list)",
    "Bilingual support & dual culture immersion advantage",
    "Modern, futuristic campuses with premium research equipment"
  ];

  return (
    <div className="bg-gradient-to-b from-stone-50 via-[#FCFCFA] to-[#FAF9F6]" id="hero-section">
      {/* Mini notification banner */}
      <div className="bg-[#4A0514] text-stone-100 py-2.5 px-4 text-center text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b border-[#30020B]" id="announcement-banner">
        <span className="bg-[#E5C158] text-stone-950 px-2 py-0.5 rounded text-[9px] font-black animate-pulse">HOT</span>
        🇨🇳 China autumn 2026 intake is filling fast — Secure your CSC Scholarship & JW202 within 45 days!
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text panel left */}
          <div className="lg:col-span-7 space-y-8" id="hero-left-col">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-3.5 py-1.5 rounded-full text-xs font-semibold text-amber-900 shadow-xs" id="achievement-badge">
              <BookOpen className="w-3.5 h-3.5 text-amber-700" />
              Over 1,200+ International Students Counselled Successfully!
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-stone-900 leading-[1.15]" id="hero-main-title">
              Study in <span className="text-[#6B0D23] font-serif font-extrabold relative">China</span>.<br />
              World-Class Degrees,<br />
              <span className="bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent font-serif font-black">
                Fully Funded.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 max-w-xl leading-relaxed font-normal" id="hero-subphrase">
              Navigate your admissions at Ivy-League equivalent Chinese Universities with <span className="font-semibold text-[#6B0D23]">Abroad University Dekho</span>. Acquire world-recognized MBBS, AI, and Business courses with minimal fees and complete visa placement guidance.
            </p>

            {/* Quick pre-select interactive action bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200/60 flex flex-col sm:flex-row gap-3 max-w-2xl" id="quick-action-bar">
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">What would you like to study?</label>
                <select
                  id="hero-course-select"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl text-stone-800 py-2.5 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/30 cursor-pointer"
                >
                  <option value="">Select Preferred Major...</option>
                  {PREFERRED_COURSES.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  id="hero-find-btn"
                  onClick={handleSearchClick}
                  className="w-full sm:w-auto bg-[#6B0D23] hover:bg-[#5A0A1E] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-1.5 h-[42px] cursor-pointer"
                >
                  Find Universities
                  <ChevronRight className="w-4 h-4 text-[#E5C158]" />
                </button>
              </div>
            </div>

            {/* Bullets feature list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="value-pros-list">
              {valueProps.map((prop, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-stone-700 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{prop}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Hero visual panel right */}
          <div className="lg:col-span-5 relative" id="hero-right-col">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-rose-900/10 rounded-3xl transform rotate-1 scale-102 z-0 blur-xl"></div>
            
            <div className="relative bg-[#FCFCFA] border border-stone-200/65 p-6 rounded-3xl shadow-sm z-10" id="visual-showcase-box">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                alt="Chinese University Imperial Campus"
                className="w-full h-60 object-cover rounded-2xl border border-stone-100"
                referrerPolicy="no-referrer"
              />
              
              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-center text-[10px] text-stone-400 font-mono tracking-wider border-b border-stone-100 pb-3">
                  <span>CAMPUS OF THE MONTH</span>
                  <span className="text-[#6B0D23] font-bold">TSINGHUA UNIV (BEIJING)</span>
                </div>
                
                <h3 className="text-lg font-serif text-stone-900 font-black leading-snug">Join 500k+ Global Thinkers in China</h3>
                <p className="text-xs text-stone-500 leading-relaxed font-normal">
                  With over 75 English-Medium MBBS centers & cutting-edge automated computer hubs, China has quickly set the milestone for international academic excellence.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-stone-100">
                  <div>
                    <span className="block text-xl font-bold font-serif text-[#6B0D23]">12th</span>
                    <span className="text-[9px] text-stone-400 uppercase tracking-widest font-bold">Tsinghua World Rank</span>
                  </div>
                  <div>
                    <span className="block text-xl font-bold font-serif text-amber-700">Free</span>
                    <span className="text-[9px] text-stone-400 uppercase tracking-widest font-bold">Dorm & Scholar Options</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    id="hero-action-consult"
                    onClick={() => setActiveTab("enquiry")}
                    className="w-full bg-stone-950 hover:bg-stone-900 text-[#E5C158] rounded-xl py-3.5 text-[10px] uppercase tracking-widest font-bold transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer border border-[#E5C158]/10"
                  >
                    <HeartHandshake className="w-4 h-4 text-[#E5C158]" />
                    Connect & Apply Free Today
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Triple pillars highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20" id="triple-pillars-grid">
          {keyFeats.map((feat, idx) => {
            const Icon = feat.icon;
            let iconColor = "text-amber-700 bg-amber-50/70 border border-amber-200/50";
            if (idx === 1) iconColor = "text-[#6B0D23] bg-rose-50/70 border border-rose-200/40";
            if (idx === 2) iconColor = "text-emerald-700 bg-emerald-50/70 border border-emerald-200/40";
            return (
              <div
                key={idx}
                className="bg-[#FCFCFA] border border-stone-200/60 hover:border-amber-500/30 p-6 rounded-2xl transition-all shadow-xs hover:shadow-sm hover:-translate-y-1 duration-300"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-wider font-bold text-stone-900 mb-2">{feat.title}</h3>
                <p className="text-xs text-stone-500 leading-relaxed font-normal">{feat.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
