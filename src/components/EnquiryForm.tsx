/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Send, CheckCircle, HelpCircle, ArrowRight, ClipboardCheck, Sparkle, RefreshCw } from "lucide-react";
import { Enquiry, University } from "../types";
import { UNIVERSITIES, PREFERRED_COURSES, ACADEMIC_QUALIFICATIONS, ESTIMATED_BUDGETS } from "../data";

interface EnquiryFormProps {
  onSubmit: (enquiry: Enquiry) => void;
  preselectedUniversity?: University | null;
  onClearPreselection?: () => void;
}

export default function EnquiryForm({ onSubmit, preselectedUniversity = null, onClearPreselection }: EnquiryFormProps) {
  
  // Form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredCourse, setPreferredCourse] = useState("");
  const [preferredUniversityId, setPreferredUniversityId] = useState(preselectedUniversity?.id || "");
  const [academicQualification, setAcademicQualification] = useState("");
  const [scoreGPA, setScoreGPA] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [intakeYear, setIntakeYear] = useState("Autumn 2026");
  const [additionalComments, setAdditionalComments] = useState("");
  
  // Status check
  const [submitted, setSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState(1); // Step 1: Personal info, Step 2: Academics & Selection

  // Sync preselected university changes directly
  React.useEffect(() => {
    if (preselectedUniversity) {
      setPreferredUniversityId(preselectedUniversity.id);
    }
  }, [preselectedUniversity]);

  const validateStep1 = () => {
    return fullName.trim() !== "" && email.trim() !== "" && phone.trim() !== "";
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedUni = UNIVERSITIES.find((u) => u.id === preferredUniversityId);
    const universityName = selectedUni ? selectedUni.name : "Help Me Choose (Any University)";

    const newEnquiry: Enquiry = {
      id: "enquiry_" + Date.now(),
      fullName,
      email,
      phone,
      preferredCourse: preferredCourse || "General Inquiry / Undecided",
      preferredUniversityId: preferredUniversityId || "any",
      preferredUniversityName: universityName,
      academicQualification: academicQualification || "Not Specified",
      scoreGPA: scoreGPA || "Not Specified",
      budgetRange: budgetRange || "Full Scholarship Seeker",
      intakeYear,
      additionalComments,
      status: "Received",
      createdAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    // Save
    onSubmit(newEnquiry);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setPreferredCourse("");
    setPreferredUniversityId("");
    setAcademicQualification("");
    setScoreGPA("");
    setBudgetRange("");
    setIntakeYear("Autumn 2026");
    setAdditionalComments("");
    setSubmitted(false);
    setActiveStep(1);
    if (onClearPreselection) onClearPreselection();
  };

  if (submitted) {
    return (
      <div className="bg-white max-w-2xl mx-auto rounded-3xl border border-stone-200/60 shadow-xs p-8 sm:p-12 text-center my-12 font-sans" id="enquiry-success-view">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100 shadow-xs animate-fadeIn">
          <CheckCircle className="w-10 h-10 text-emerald-600" />
        </div>
        
        <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#6B0D23] leading-snug">
          Enquiry Registered Successfully!
        </h3>
        
        <p className="text-stone-600 text-sm mt-3 max-w-md mx-auto leading-relaxed">
          Nǐ hǎo (你好), <span className="font-bold text-stone-900">{fullName}</span>! Your educational profile has been logged on <span className="font-bold text-[#6B0D23]">Abroad University Dekho</span>.
        </p>

        <div className="bg-stone-50 border border-stone-200/60 p-5 rounded-2xl text-left max-w-md mx-auto my-6 space-y-2.5 text-xs text-stone-700">
          <div className="flex justify-between border-b border-stone-100 pb-2">
            <span className="text-stone-400 font-bold uppercase tracking-wider text-[9px]">Reference ID</span>
            <span className="font-mono text-stone-900 font-bold">AUD-{Date.now().toString().slice(-6)}</span>
          </div>
          <div>
            <strong>Course:</strong> {preferredCourse || "General Undergraduate Studies"}
          </div>
          <div>
            <strong>Campus Target:</strong> {preferredUniversityId === "any" ? "General Advisory" : UNIVERSITIES.find(u => u.id === preferredUniversityId)?.name}
          </div>
          <div>
            <strong>Assigned Advisor:</strong> Counselor Guo Ruining (JW202 Desk)
          </div>
          <div>
            <strong>Timeline:</strong> Contact on <span className="text-[#6B0D23] font-bold">{phone}</span> within 4 hours.
          </div>
        </div>

        <p className="text-xs text-amber-700 font-semibold uppercase tracking-wider">
          🌟 Keep your passport and grade sheets ready for the counselor’s review.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            id="new-enquiry-btn"
            onClick={handleReset}
            className="bg-stone-950 hover:bg-stone-900 text-white text-[10px] uppercase tracking-wider font-bold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#E5C158]" /> Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-tr from-stone-50 via-white to-stone-100/30 py-12" id="enquiry-registration-container">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        
        {/* Banner with Preselection */}
        {preselectedUniversity && (
          <div className="bg-[#6B0D23]/5 border border-[#6B0D23]/15 rounded-2xl p-4 mb-8 flex justify-between items-center text-xs" id="preselection-banner">
            <div className="flex items-center gap-3">
              <span className="text-lg">🇨🇳</span>
              <div>
                <span className="text-stone-500 font-semibold uppercase tracking-wider text-[10px]">Selected Campus: </span>
                <span className="font-bold text-[#6B0D23]">{preselectedUniversity.name}</span>
              </div>
            </div>
            <button
              id="clear-preselect-btn"
              onClick={onClearPreselection}
              className="text-[10px] uppercase font-bold text-[#6B0D23] bg-[#6B0D23]/10 hover:bg-[#6B0D23]/15 px-3 py-1.5 rounded-xl transition-colors"
            >
              Change University
            </button>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-stone-200/65 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12" id="enquiry-form-card">
          
          {/* Side Info Panel */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#4A0514] to-[#6B0D23] p-8 text-white space-y-6 flex flex-col justify-between" id="form-sidebar-panel">
            <div>
              <span className="text-[#E5C158] font-mono text-[9px] uppercase tracking-widest font-bold">China Study Desk</span>
              <h3 className="text-2xl font-serif font-bold mt-1 text-white leading-tight">Let’s Check your Entry Eligibility!</h3>
              <p className="text-xs text-stone-200 mt-2.5 leading-relaxed font-normal">
                Provide accurate credentials. Our authorized counselors will crosscheck your scores with the Ministry of Education standards for scholarships.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-900/40 flex items-center justify-center text-xs border border-[#E5C158]/10">🇨🇳</div>
                <p className="text-xs text-stone-300 leading-snug font-normal">
                  <strong>MoE Authorized:</strong> Clear credentials speed up your JW202 visa processing.
                </p>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-900/40 flex items-center justify-center text-[#E5C158] text-xs font-bold border border-[#E5C158]/10 font-sans">★</div>
                <p className="text-xs text-stone-300 leading-snug font-normal">
                  <strong>Free Counseling:</strong> We do not charge students for shortlisting matching options.
                </p>
              </div>
            </div>

            <div className="border-t border-[#E5C158]/15 pt-4 text-[9px] text-[#E5C158]/50 uppercase tracking-wider font-mono">
              ABROAD UNIVERSITY DEKHO • EST. 2016
            </div>
          </div>

          {/* Actual Form Fields */}
          <form onSubmit={handleFormSubmit} className="lg:col-span-8 p-6 sm:p-8 space-y-6 font-sans" id="consultation-form">
            
            {/* Step Indicators */}
            <div className="flex items-center gap-2 mb-2" id="step-indicators">
              <span className={`text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-xl font-bold transition-all ${activeStep === 1 ? 'bg-[#6B0D23] text-white' : 'bg-stone-100 text-stone-500'}`}>
                1. Contact Details
              </span>
              <span className="text-stone-300">/</span>
              <span className={`text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-xl font-bold transition-all ${activeStep === 2 ? 'bg-[#6B0D23] text-white' : 'bg-stone-100 text-stone-500'}`}>
                2. Academic Choice
              </span>
            </div>

            {activeStep === 1 ? (
              /* ========== STEP 1 VIEW ========== */
              <div className="space-y-5 animate-fadeIn" id="step1-inputs">
                <h4 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-2.5">Personal & Correspondence Info</h4>
                
                {/* Full name input */}
                <div>
                  <label htmlFor="full-name" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Full Name (As in Passport) *</label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    placeholder="Enter your registered name..."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25 font-sans"
                  />
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="student-email" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Email Address *</label>
                    <input
                      id="student-email"
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25 font-sans"
                    />
                  </div>

                  <div>
                    <label htmlFor="student-phone" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Phone (with country code) *</label>
                    <input
                      id="student-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25 font-sans"
                    />
                  </div>
                </div>

                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/50 flex items-start gap-2.5 text-xs text-stone-500 font-normal leading-relaxed">
                  <HelpCircle className="w-5 h-5 text-amber-700 flex-shrink-0" />
                  <span>
                    Your contact information is strictly used for university eligibility counseling. We do not sell data, nor do we spam.
                  </span>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    id="next-step-btn"
                    type="button"
                    disabled={!validateStep1()}
                    onClick={() => setActiveStep(2)}
                    className="bg-[#6B0D23] hover:bg-[#5A0A1E] text-white hover:text-[#E5C158] disabled:opacity-50 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    Select Course & Qualifications
                    <ArrowRight className="w-4 h-4 text-[#E5C158]" />
                  </button>
                </div>
              </div>
            ) : (
              /* ========== STEP 2 VIEW ========== */
              <div className="space-y-4 animate-fadeIn" id="step2-inputs">
                <h4 className="text-base font-bold text-stone-900 border-b border-[#FAF9F6] pb-2">Academic Profile & Preferences</h4>

                {/* Preferred University Dropdown */}
                <div>
                  <label htmlFor="preferred-uni" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Preferred Chinese University</label>
                  <select
                    id="preferred-uni"
                    value={preferredUniversityId}
                    onChange={(e) => setPreferredUniversityId(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none cursor-pointer"
                  >
                    <option value="">Help Me Shortlist / Any University Option</option>
                    {UNIVERSITIES.map((uni) => (
                      <option key={uni.id} value={uni.id}>
                        {uni.name} ({uni.englishLocation})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Course Dropdown */}
                <div>
                  <label htmlFor="preferred-course" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Preferred Academic Major *</label>
                  <select
                    id="preferred-course"
                    required
                    value={preferredCourse}
                    onChange={(e) => setPreferredCourse(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none cursor-pointer"
                  >
                    <option value="">-- Choose Course Preferred --</option>
                    {PREFERRED_COURSES.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Academic Qualification & GPA Score Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="academic-qual" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Highest Qualification *</label>
                    <select
                      id="academic-qual"
                      required
                      value={academicQualification}
                      onChange={(e) => setAcademicQualification(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none cursor-pointer"
                    >
                      <option value="">-- Select Status --</option>
                      {ACADEMIC_QUALIFICATIONS.map((qual) => (
                        <option key={qual} value={qual}>
                          {qual}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="academic-gpa" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">GPA score or aggregate % *</label>
                    <input
                      id="academic-gpa"
                      type="text"
                      required
                      placeholder="e.g. 3.8/4.0 or 87%"
                      value={scoreGPA}
                      onChange={(e) => setScoreGPA(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25"
                    />
                  </div>
                </div>

                {/* Budget Range & Study Semester Intake */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="budget-filter" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Preferred Tuition Budget / year</label>
                    <select
                      id="budget-filter"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none cursor-pointer"
                    >
                      <option value="">-- Choose Budget Capacity --</option>
                      {ESTIMATED_BUDGETS.map((bud) => (
                        <option key={bud} value={bud}>
                          {bud}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="intake-year" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Intake Target</label>
                    <select
                      id="intake-year"
                      value={intakeYear}
                      onChange={(e) => setIntakeYear(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-850 focus:outline-none cursor-pointer"
                    >
                      <option value="Autumn 2026">Autumn Intake (September 2026)</option>
                      <option value="Spring 2027">Spring Intake (March 2027)</option>
                    </select>
                  </div>
                </div>

                {/* Additional details */}
                <div>
                  <label htmlFor="extra-notes" className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5">Additional comments or questions</label>
                  <textarea
                    id="extra-notes"
                    placeholder="Specify scholarship search details, medical targets, or passport status here..."
                    rows={3}
                    value={additionalComments}
                    onChange={(e) => setAdditionalComments(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#6B0D23]/25"
                  />
                </div>

                {/* Form Buttons */}
                <div className="pt-4 flex justify-between gap-3">
                  <button
                    id="back-step-btn"
                    type="button"
                    onClick={() => setActiveStep(1)}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    Back to Contacts
                  </button>

                  <button
                    id="submit-form-btn"
                    type="submit"
                    className="bg-[#6B0D23] text-white hover:text-[#E5C158] hover:bg-[#5A0A1E] px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 cursor-pointer border-b border-[#4A0514]"
                  >
                    <ClipboardCheck className="w-4 h-4 text-[#E5C158] animate-pulse" />
                    Submit Profile Details
                  </button>
                </div>
              </div>
            )}

          </form>

        </div>
      </div>
    </div>
  );
}
