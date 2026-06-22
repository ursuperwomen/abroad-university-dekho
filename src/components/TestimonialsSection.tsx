/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MessageSquare, Star, Globe2, Quote, Compass, FileText, ChevronRight } from "lucide-react";
import { Testimonial } from "../types";
import { TESTIMONIALS } from "../data";

interface TestimonialsSectionProps {
  onGoToEnquiry: () => void;
}

export default function TestimonialsSection({ onGoToEnquiry }: TestimonialsSectionProps) {
  const [selectedStudent, setSelectedStudent] = useState<Testimonial | null>(null);

  return (
    <div className="bg-gradient-to-tr from-stone-50 via-white to-stone-100/20 py-16" id="testimonials-hub">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#6B0D23] font-bold bg-[#6B0D23]/5 px-3.5 py-1.5 rounded-full border border-[#6B0D23]/15">
            Alumni Success Logs
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold mt-4 tracking-tight">
            Real Stories, Real Triumph
          </h2>
          <p className="text-stone-500 text-sm mt-3 leading-relaxed">
            Read from world-class doctors, engineering graduates, and corporate planners who transitioned seamlessly to Chinese university systems with our aid.
          </p>
        </div>

        {/* Dynamic stories presentation panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Selected testimonial or detail expansion */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/60 p-6 sm:p-10 shadow-xs space-y-6 relative overflow-hidden" id="active-story-panel">
            {/* Ambient golden vector element */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#E5C158]/10 to-transparent rounded-bl-full z-0"></div>
            
            <div className="relative z-10 space-y-5">
              <Quote className="w-12 h-12 text-[#6B0D23]/10 absolute -top-4 -left-2" />
              
              {/* Star rating list */}
              <div className="flex gap-1">
                {Array.from({ length: selectedStudent?.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#E5C158] fill-[#E5C158]" />
                ))}
              </div>

              {/* Story body */}
              <p className="text-stone-800 font-serif text-lg leading-relaxed font-semibold italic">
                "{selectedStudent ? selectedStudent.quote : TESTIMONIALS[0].quote}"
              </p>

              <div className="text-stone-600 text-sm leading-relaxed space-y-3 font-normal">
                <p>
                  {selectedStudent ? selectedStudent.story : TESTIMONIALS[0].story}
                </p>
              </div>

              {/* Bio signature row */}
              <div className="flex items-center gap-4 border-t border-stone-100 pt-5">
                <img
                  src={selectedStudent ? selectedStudent.avatarUrl : TESTIMONIALS[0].avatarUrl}
                  alt={selectedStudent ? selectedStudent.studentName : TESTIMONIALS[0].studentName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#6B0D23] shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif font-black text-stone-900 text-base">
                    {selectedStudent ? selectedStudent.studentName : TESTIMONIALS[0].studentName}
                  </h4>
                  <div className="flex flex-wrap items-center gap-1 text-xs text-stone-500">
                    <span className="font-bold text-[#6B0D23]">{selectedStudent ? selectedStudent.country : TESTIMONIALS[0].country}</span>
                    <span>•</span>
                    <span>{selectedStudent ? selectedStudent.course : TESTIMONIALS[0].course}</span>
                    <span>•</span>
                    <span className="bg-stone-100 px-1.5 py-0.5 rounded text-[10px] uppercase font-mono">{selectedStudent ? selectedStudent.batch : TESTIMONIALS[0].batch}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Testimonials Side Selector list */}
          <div className="lg:col-span-5 space-y-4" id="testimonials-selectors-column">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-1">Select Student Story to Expand:</span>
            
            <div className="space-y-3">
              {TESTIMONIALS.map((student) => {
                const isActive = selectedStudent ? selectedStudent.id === student.id : TESTIMONIALS[0].id === student.id;
                return (
                  <div
                    key={student.id}
                    id={`student-select-${student.id}`}
                    onClick={() => setSelectedStudent(student)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
                      isActive
                        ? "bg-[#6B0D23] text-white border-[#4A0514] shadow-xs scale-[1.01]"
                        : "bg-white text-stone-800 border-stone-200/60 hover:bg-stone-50"
                    }`}
                  >
                    <img
                      src={student.avatarUrl}
                      alt={student.studentName}
                      className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <h4 className={`text-sm font-bold truncate ${isActive ? 'text-white font-serif' : 'text-stone-900'}`}>{student.studentName}</h4>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${isActive ? 'bg-[#4A0514] text-[#E5C158]' : 'bg-stone-100 text-stone-500'}`}>
                          {student.country}
                        </span>
                      </div>
                      <p className={`text-xs truncate ${isActive ? 'text-stone-200 font-medium' : 'text-stone-400'}`}>{student.university}</p>
                      <p className={`text-[10px] italic truncate ${isActive ? 'text-[#E5C158]' : 'text-[#6B0D23]'} mt-1`}>"{student.quote}"</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* General Admission consult card */}
            <div className="bg-stone-950 text-stone-100 rounded-3xl p-6 shadow-xs border border-stone-900 flex flex-col justify-between" id="consultation-push-card">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#E5C158]">Want to join these success records?</h4>
                <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                  Apply today to let our advisers structure your research target letters and guide you to top stipends for Autumn 2026.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-900">
                <button
                  id="testimonial-apply-btn"
                  onClick={onGoToEnquiry}
                  className="w-full bg-[#6B0D23] hover:bg-[#5A0A1E] text-white hover:text-[#E5C158] text-[10px] uppercase tracking-wider font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Start your Admission Journey <ChevronRight className="w-3.5 h-3.5 text-[#E5C158]" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
