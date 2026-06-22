/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Search, MapPin, Award, GraduationCap, Coins, BookOpen, Sparkles, School, ChevronRight, Check } from "lucide-react";
import { University } from "../types";
import { UNIVERSITIES, PREFERRED_COURSES } from "../data";

interface UniversityListProps {
  onSelectUniversity: (uni: University) => void;
  preselectedCourse?: string;
}

export default function UniversityList({ onSelectUniversity, preselectedCourse = "" }: UniversityListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(preselectedCourse);
  const [onlyScholarships, setOnlyScholarships] = useState(false);

  const filteredUniversities = useMemo(() => {
    return UNIVERSITIES.filter((uni) => {
      const matchesSearch =
        uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        uni.chineseName.includes(searchQuery) ||
        uni.englishLocation.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCourse =
        !selectedCourse ||
        uni.popularCourses.some((c) =>
          c.toLowerCase().includes(selectedCourse.toLowerCase()) ||
          selectedCourse.toLowerCase().includes(c.toLowerCase())
        );

      const matchesScholarship = !onlyScholarships || uni.scholarshipAvailable;

      return matchesSearch && matchesCourse && matchesScholarship;
    });
  }, [searchQuery, selectedCourse, onlyScholarships]);

  return (
    <div className="bg-[#FAF9F6] py-16 border-t border-stone-200/50" id="university-directory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] uppercase tracking-widest text-[#6B0D23] font-bold bg-rose-50/70 px-3.5 py-1.5 rounded-full border border-rose-200/40">
            Admissions Open (Autumn 2026)
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-950 font-extrabold mt-4 leading-normal">
            China's Elite Universities
          </h2>
          <p className="text-[#6B0D23]/70 text-xs sm:text-sm mt-2 font-normal leading-relaxed">
            Explore state-backed institutions offering English-taught medicine, software engineering, and fast-track business streams. Check QS records, tuition estimates, and available scholarship programs.
          </p>
        </div>

        {/* Filter / Search Panel styled beautifully */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200/65 shadow-xs mb-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center font-sans">
          
          {/* Keyword search bar */}
          <div className="col-span-1 md:col-span-5 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="uni-search-input"
              type="text"
              placeholder="Search by university name, city or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 text-stone-850 text-xs pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25 transition-all text-xs"
            />
          </div>

          {/* Select Course Dropdown */}
          <div className="col-span-1 md:col-span-4">
            <select
              id="uni-course-filter"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full bg-stone-50 text-stone-850 text-xs px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25 focus:border-transparent cursor-pointer"
            >
              <option value="">Filter by Preferred Major...</option>
              {PREFERRED_COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          {/* Checkbox for State Gov Scholarship */}
          <div className="col-span-1 md:col-span-3 flex items-center gap-2.5 px-2">
            <input
              id="uni-scholarship-toggle"
              type="checkbox"
              checked={onlyScholarships}
              onChange={(e) => setOnlyScholarships(e.target.checked)}
              className="w-4 h-4 text-[#6B0D23] border-stone-300 rounded focus:ring-[#6B0D23]"
            />
            <label htmlFor="uni-scholarship-toggle" className="text-xs font-semibold text-stone-600 cursor-pointer select-none">
              Scholarship Guaranteed Program
            </label>
          </div>

        </div>

        {/* Empty state when no matches matches query */}
        {filteredUniversities.length === 0 && (
          <div className="bg-white border rounded-2xl p-12 text-center" id="uni-empty-state">
            <School className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <p className="text-stone-800 font-bold">No Universities Match Your Filter</p>
            <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto">
              Try updating your search phrase, clearing the course selector, or looking for universities that might not offer full scholarships.
            </p>
            <button
              id="reset-filter-btn"
              onClick={() => {
                setSearchQuery("");
                setSelectedCourse("");
                setOnlyScholarships(false);
              }}
              className="mt-4 text-xs font-bold text-rose-800 hover:underline"
            >
              Clear Search Filters
            </button>
          </div>
        )}

        {/* University grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredUniversities.map((uni) => (
            <div
              key={uni.id}
              id={`uni-card-${uni.id}`}
              className="bg-[#FCFCFA] rounded-3xl overflow-hidden border border-stone-200/55 flex flex-col hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image banner with floating badges */}
              <div className="relative h-48 bg-stone-100">
                <img
                  src={uni.imageUrl}
                  alt={uni.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-900/10 to-transparent"></div>
                
                {/* Chinese Characters overlay Badge */}
                <div className="absolute top-3 left-3 bg-[#6B0D23]/95 text-[#E5C158] text-[11px] px-2.5 py-1 rounded-lg font-serif font-semibold border border-[#E5C158]/20 shadow-xs">
                  {uni.chineseName}
                </div>

                {/* World Rank Badge */}
                <div className="absolute top-3 right-3 bg-stone-950/80 backdrop-blur-md text-stone-100 text-[10px] px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 border border-stone-800">
                  <Award className="w-3.5 h-3.5 text-amber-450" />
                  QS Rank: #{uni.worldRanking}
                </div>

                {/* Location overlay label */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-stone-100 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  {uni.englishLocation}, China
                </div>
              </div>

              {/* Card body content */}
              <div className="p-5 flex-1 flex flex-col justify-between font-sans">
                <div>
                  <h3 className="text-lg font-serif font-extrabold text-stone-900 tracking-tight leading-snug">
                    {uni.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                    <span>Est. {uni.established}</span>
                    <span>•</span>
                    <span className="text-amber-700 font-semibold">National Rank: #{uni.chinaRanking}</span>
                  </div>

                  <p className="text-xs text-stone-500 mt-3 line-clamp-3 leading-relaxed font-normal">
                    {uni.description}
                  </p>

                  <div className="mt-4 border-t border-b border-stone-200/50 py-3.5 my-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-stone-500">
                      <span className="flex items-center gap-1 font-medium">
                        <Coins className="w-3.5 h-3.5 text-amber-700" /> Average Tuition:
                      </span>
                      <span className="font-bold text-stone-800">{uni.tuitionRange}</span>
                    </div>

                    <div className="flex justify-between text-xs text-stone-500">
                      <span className="flex items-center gap-1 font-medium">
                        <GraduationCap className="w-3.5 h-3.5 text-[#6B0D23]" /> Scholarship Scheme:
                      </span>
                      <span className="font-bold text-[#6B0D23]">
                        {uni.scholarshipAvailable ? "Available ✔" : "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Highlight courses of index tag lists */}
                  <div className="space-y-1.5 mb-4">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-stone-400 block mb-1">Popular Majors:</span>
                    <div className="flex flex-wrap gap-1">
                      {uni.popularCourses.map((course) => (
                        <span key={course} className="bg-[#6B0D23]/5 text-[#6B0D23] text-[9px] uppercase tracking-wider px-2 py-1 rounded-lg font-bold border border-[#6B0D23]/5">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action CTA triggers */}
                <div className="pt-2">
                  {uni.scholarshipAvailable && (
                    <div className="bg-amber-50/60 border border-amber-200/40 rounded-xl p-2.5 mb-3 text-[11px] text-amber-950 leading-relaxed font-normal">
                      <span className="font-bold flex items-center gap-1 text-amber-900">
                        <Sparkles className="w-3 h-3 text-amber-600" /> Global Scholarship Details:
                      </span>
                      {uni.scholarshipDetails}
                    </div>
                  )}

                  <button
                    id={`apply-uni-${uni.id}`}
                    onClick={() => onSelectUniversity(uni)}
                    className="w-full bg-[#6B0D23] hover:bg-[#5A0A1E] text-white hover:text-[#E5C158] font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition duration-300 flex items-center justify-center gap-1 shadow-xs cursor-pointer border-b border-[#4A0514]"
                  >
                    Check Eligibility & Get Admission
                    <ChevronRight className="w-3.5 h-3.5 text-[#E5C158]" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
