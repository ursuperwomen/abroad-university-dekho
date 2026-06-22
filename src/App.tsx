/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ActiveTab, Enquiry, University } from "./types";
import { UNIVERSITIES } from "./data";

// Import custom sections
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UniversityList from "./components/UniversityList";
import EnquiryForm from "./components/EnquiryForm";
import BlogSection from "./components/BlogSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CounselorDashboard from "./components/CounselorDashboard";
import Footer from "./components/Footer";

// Icons
import { Landmark, Award, Coins, Compass, Plane, Heart, HelpCircle, ShieldCheck, ArrowRight, UserCheck } from "lucide-react";

const INITIAL_MOCK_ENQUIRIES: Enquiry[] = [
  {
    id: "enquiry_samuel",
    fullName: "Samuel Adebayo",
    email: "samuel@techmail.com",
    phone: "+234 812 345 6789",
    preferredCourse: "Computer Science & Software Engineering",
    preferredUniversityId: "tsinghua",
    preferredUniversityName: "Tsinghua University",
    academicQualification: "High School Diploma (Grade 12 / A-Levels / IB)",
    scoreGPA: "3.95 / 4.0",
    budgetRange: "Full Scholarship Seeker only",
    intakeYear: "Autumn 2026",
    additionalComments: "Interested in the advanced machine learning and computer systems course under Professor Li.",
    status: "Under Review",
    createdAt: "Jun 19, 2026, 11:30 AM"
  },
  {
    id: "enquiry_ali",
    fullName: "Ali Hasan",
    email: "ali.hasan@edu.pk",
    phone: "+92 300 123 4567",
    preferredCourse: "Clinical Medicine (MBBS)",
    preferredUniversityId: "hust",
    preferredUniversityName: "Huazhong University of Science and Technology",
    academicQualification: "High School Diploma (Grade 12 / A-Levels / IB)",
    scoreGPA: "91% aggregate",
    budgetRange: "RMB 25,000 - 40,000 / year",
    intakeYear: "Autumn 2026",
    additionalComments: "Need assistance securing the Hubei Provincial Government Scholarship.",
    status: "Counselor Shortlisted",
    createdAt: "Jun 21, 2026, 04:12 PM"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);
  const [courseSearchFilter, setCourseSearchFilter] = useState<string>("");

  // Load enquiries from localStorage on mount, fall back to mock entries
  useEffect(() => {
    const saved = localStorage.getItem("aud_enquiries");
    if (saved) {
      try {
        setEnquiries(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse enquiries from storage", err);
        setEnquiries(INITIAL_MOCK_ENQUIRIES);
      }
    } else {
      setEnquiries(INITIAL_MOCK_ENQUIRIES);
      localStorage.setItem("aud_enquiries", JSON.stringify(INITIAL_MOCK_ENQUIRIES));
    }
  }, []);

  // Save enquiries to localStorage whenever they change
  const saveEnquiries = (updatedList: Enquiry[]) => {
    setEnquiries(updatedList);
    localStorage.setItem("aud_enquiries", JSON.stringify(updatedList));
  };

  const handleCreateEnquiry = (newEnquiry: Enquiry) => {
    const updated = [newEnquiry, ...enquiries];
    saveEnquiries(updated);
  };

  const handleUpdateStatus = (id: string, newStatus: Enquiry["status"]) => {
    const updated = enquiries.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    saveEnquiries(updated);
  };

  const handleDeleteEnquiry = (id: string) => {
    const updated = enquiries.filter((item) => item.id !== id);
    saveEnquiries(updated);
  };

  const handleApplyToUniversity = (uni: University) => {
    setSelectedUniversity(uni);
    setActiveTab("enquiry");
  };

  const handleClearPreselection = () => {
    setSelectedUniversity(null);
  };

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFB] font-sans antialiased text-stone-900" id="main-root">
      
      {/* Prime Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        enquiryCount={enquiries.filter(e => e.status === "Received").length}
      />

      {/* Primary Contents Switcher */}
      <main className="flex-grow">
        {activeTab === "home" && (
          <div className="animate-fadeIn" id="home-view-container">
            {/* Hero search sector */}
            <Hero
              setActiveTab={setActiveTab}
              setSearchFilter={setCourseSearchFilter}
            />

            {/* Why China Section */}
            <section className="bg-white py-16 border-t border-b border-stone-100" id="statistics-highlights">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-rose-800 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                    Why Study in China?
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold mt-4 leading-tight">
                    A Rising Superpower for Higher Education
                  </h2>
                  <p className="text-stone-500 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
                    With heavy state financing, world-honored laboratories, and highly economic tuition limits, Chinese universities have transformed into the absolute favorite target of elite global scholars.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="stats-feature-grid">
                  <div className="bg-stone-50 border rounded-2xl p-6 text-center space-y-2">
                    <span className="block text-4xl font-black text-rose-900 font-serif">#1</span>
                    <strong className="block text-sm text-stone-850">Global Science & Tech</strong>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      China spends over 2.4% of its massive GDP on academic scientific research every year, hosting the world's most modern research suites.
                    </p>
                  </div>

                  <div className="bg-stone-50 border rounded-2xl p-6 text-center space-y-2">
                    <span className="block text-4xl font-black text-amber-600 font-serif">1/10th</span>
                    <strong className="block text-sm text-stone-850 font-semibold">Cost of Western Hubs</strong>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Tuition ranges from just RMB 18,000 (~$2,500 USD) a year. Premium hostels feature laundry, security, and smart desks at minimal costs.
                    </p>
                  </div>

                  <div className="bg-stone-50 border rounded-2xl p-6 text-center space-y-2">
                    <span className="block text-4xl font-black text-emerald-700 font-serif">JW202</span>
                    <strong className="block text-sm text-stone-850 font-semibold">Easy Study Visa Path</strong>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Streamlined approval with state-validated JW202 letters. Clear medicals guarantee speedy X1 multiple-entry visa conversion.
                    </p>
                  </div>

                  <div className="bg-stone-50 border rounded-2xl p-6 text-center space-y-2">
                    <span className="block text-4xl font-black text-stone-900 font-serif">Global</span>
                    <strong className="block text-sm text-stone-850 font-semibold">Degrees Recognition</strong>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Approved by UNESCO, WHO, PMDC, NMC and world academic ministries. Graduates are instantly valid for global clinical and tech practices.
                    </p>
                  </div>
                </div>

              </div>
            </section>

            {/* Mini Featured Universities Carousel layout */}
            <section className="bg-stone-50 py-16 border-b border-stone-100" id="featured-unis-banner">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-600">SCHOLASTIC BENCHMARKS</span>
                    <h2 className="text-2xl sm:text-3xl font-serif text-stone-950 font-bold mt-1">Featured Universities</h2>
                  </div>
                  <button
                    id="find-all-unis-home"
                    onClick={() => {
                      setCourseSearchFilter("");
                      setActiveTab("universities");
                    }}
                    className="text-xs font-bold uppercase tracking-wider text-rose-900 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
                  >
                    View All Universities Directory <ArrowRight className="w-4 h-4 text-rose-900" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="featured-unis-container">
                  {UNIVERSITIES.slice(0, 3).map((uni) => (
                    <div
                      key={uni.id}
                      className="bg-white rounded-2xl overflow-hidden border border-stone-200/50 hover:shadow-lg transition-all"
                    >
                      <div className="relative h-40">
                        <img src={uni.imageUrl} alt={uni.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute top-2 left-2 bg-rose-900 text-amber-300 text-[10px] px-2 py-0.5 rounded font-bold">{uni.chineseName}</div>
                        <div className="absolute bottom-2 left-2 text-white text-xs font-medium flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5 text-amber-400" /> {uni.englishLocation}
                        </div>
                      </div>
                      <div className="p-4 space-y-3">
                        <h3 className="font-serif font-black text-base text-stone-900 leading-snug truncate h-5">{uni.name}</h3>
                        <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">{uni.description}</p>
                        <div className="flex justify-between items-center pt-2 border-t text-[11px]">
                          <span className="text-stone-400 font-bold">World Rank: #{uni.worldRanking}</span>
                          <button
                            id={`home-apply-${uni.id}`}
                            onClick={() => handleApplyToUniversity(uni)}
                            className="text-rose-900 font-bold hover:underline"
                          >
                            Apply Here
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* Admission Roadmap / Timeline Pathway Section */}
            <section className="bg-white py-16" id="consultation-pathway">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                    ADMISSIONS WORKFLOW
                  </span>
                  <h2 className="text-3xl font-serif text-stone-950 font-bold mt-4">
                    Your 5-Step Gateway to China
                  </h2>
                  <p className="text-stone-500 text-sm mt-2">
                    Our team coordinates with university committees to ensure swift, mistake-free visa issuances.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-center" id="pathway-steps-grid">
                  <div className="space-y-3 bg-stone-50 p-5 rounded-2xl border relative">
                    <span className="absolute top-3 right-3 text-stone-300 font-serif text-lg font-black">01</span>
                    <div className="w-9 h-9 rounded-full bg-rose-900/10 text-rose-900 flex items-center justify-center font-bold text-sm mx-auto">📋</div>
                    <strong className="block text-stone-850 text-xs uppercase tracking-wider">Fast Enquiry</strong>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      Register your basic grade coordinates & select target majors under our portal.
                    </p>
                  </div>

                  <div className="space-y-3 bg-stone-50 p-5 rounded-2xl border relative">
                    <span className="absolute top-3 right-3 text-stone-300 font-serif text-lg font-black">02</span>
                    <div className="w-9 h-9 rounded-full bg-rose-900/10 text-rose-900 flex items-center justify-center font-bold text-sm mx-auto">📞</div>
                    <strong className="block text-stone-850 text-xs uppercase tracking-wider">Advisor Call</strong>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      An authorized counselor will call to evaluate tution capacities and provincial options.
                    </p>
                  </div>

                  <div className="space-y-3 bg-stone-50 p-5 rounded-2xl border relative">
                    <span className="absolute top-3 right-3 text-stone-300 font-serif text-lg font-black">03</span>
                    <div className="w-9 h-9 rounded-full bg-rose-900/10 text-rose-900 flex items-center justify-center font-bold text-sm mx-auto">✉</div>
                    <strong className="block text-stone-850 text-xs uppercase tracking-wider">Seat Approval</strong>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      Filing documents with target university committees to lock in provisional offer letters.
                    </p>
                  </div>

                  <div className="space-y-3 bg-stone-50 p-5 rounded-2xl border relative">
                    <span className="absolute top-3 right-3 text-stone-300 font-serif text-lg font-black">04</span>
                    <div className="w-9 h-9 rounded-full bg-rose-900/10 text-rose-900 flex items-center justify-center font-bold text-sm mx-auto">✈</div>
                    <strong className="block text-stone-850 text-xs uppercase tracking-wider">JW202 Visa</strong>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      We dispatch your original physical JW202 study visa letter for direct CVASC passport stamping.
                    </p>
                  </div>

                  <div className="space-y-3 bg-rose-950 text-white p-5 rounded-2xl border border-rose-900">
                    <span className="block text-[11px] font-bold text-amber-300 uppercase tracking-widest">FINAL</span>
                    <div className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-sm mx-auto">🇨🇳</div>
                    <strong className="block text-white text-xs uppercase tracking-wider">China Welcome!</strong>
                    <p className="text-[11px] text-stone-200 leading-relaxed">
                      Our student welcome committees support airport reception and campus hostel registrations.
                    </p>
                  </div>
                </div>

              </div>
            </section>

          </div>
        )}

        {activeTab === "universities" && (
          <div className="animate-fadeIn" id="universities-view">
            <UniversityList
              onSelectUniversity={handleApplyToUniversity}
              preselectedCourse={courseSearchFilter}
            />
          </div>
        )}

        {activeTab === "visa-guidance" && (
          <div className="animate-fadeIn" id="blogs-view">
            <BlogSection />
          </div>
        )}

        {activeTab === "testimonials" && (
          <div className="animate-fadeIn" id="testimonials-view">
            <TestimonialsSection
              onGoToEnquiry={() => setActiveTab("enquiry")}
            />
          </div>
        )}

        {activeTab === "enquiry" && (
          <div className="animate-fadeIn" id="enquiry-view">
            <div className="max-w-4xl mx-auto py-10 px-4">
              <div className="text-center mb-6">
                <span className="text-xs uppercase tracking-widest text-rose-800 font-bold bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                  Secure admissions within 45 days
                </span>
                <h2 className="text-3xl font-serif text-stone-900 font-bold mt-2">Counseling Enquiry Form</h2>
                <p className="text-stone-500 text-xs mt-1">
                  Fill in your exact correspondence and grade details below. All file drafts are processed within 1 working day.
                </p>
              </div>
              <EnquiryForm
                onSubmit={handleCreateEnquiry}
                preselectedUniversity={selectedUniversity}
                onClearPreselection={handleClearPreselection}
              />
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="animate-fadeIn" id="dashboard-view">
            <CounselorDashboard
              enquiries={enquiries}
              onUpdateStatus={handleUpdateStatus}
              onDeleteEnquiry={handleDeleteEnquiry}
            />
          </div>
        )}
      </main>

      {/* Primary Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
