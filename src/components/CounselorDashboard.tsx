/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FolderHeart, Users, CheckCircle, RefreshCw, Send, Trash2, Mail, Phone, Calendar, Landmark, BookOpen, ShieldCheck } from "lucide-react";
import { Enquiry } from "../types";

interface CounselorDashboardProps {
  enquiries: Enquiry[];
  onUpdateStatus: (id: string, newStatus: Enquiry["status"]) => void;
  onDeleteEnquiry?: (id: string) => void;
}

export default function CounselorDashboard({ enquiries, onUpdateStatus, onDeleteEnquiry }: CounselorDashboardProps) {
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);

  // Derive stats
  const totalEnquiries = enquiries.length;
  const underReviewCount = enquiries.filter((e) => e.status === "Under Review").length;
  const processedCheck = enquiries.filter((e) => e.status === "Counselor Shortlisted" || e.status === "Visa Draft Sent").length;

  // Selected enquiry object detail
  const activeEnquiry = enquiries.find((e) => e.id === selectedEnquiryId);

  const getStatusStyle = (status: Enquiry["status"]) => {
    switch (status) {
      case "Received":
        return "bg-stone-100 text-stone-700 border-stone-200/65";
      case "Under Review":
        return "bg-[#6B0D23]/5 text-[#6B0D23] border-[#6B0D23]/10 font-medium";
      case "Counselor Shortlisted":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Visa Draft Sent":
        return "bg-[#E5C158]/10 text-stone-900 border-[#E5C158]/35 font-bold";
    }
  };

  return (
    <div className="bg-stone-50 py-12" id="counselor-workspace">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Workspace Title head */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-6 mb-8 gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#6B0D23] font-bold flex items-center gap-1.5 bg-[#6B0D23]/5 border border-[#6B0D23]/15 px-3 py-1 rounded-xl w-fit">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6B0D23]" /> Authorized Academic Workdesk
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-stone-900 font-bold mt-3">
              Counseling & Visa Pipeline Desk
            </h2>
            <p className="text-stone-500 text-xs mt-1 font-normal">
              Manage incoming student records, score alignments, university quotas, and JW202 drafts.
            </p>
          </div>
          
          <div className="bg-[#6B0D23]/5 border border-[#6B0D23]/10 text-[#6B0D23] px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide flex items-center gap-2">
            <span>Advisor: <strong>Guo Ruining</strong></span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
        </div>

        {/* Dashboard quick stats cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 font-sans" id="counselor-quickstats">
          <div className="bg-white border border-stone-200/60 rounded-2xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Total Registered Enquiries</span>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-serif font-extrabold text-[#6B0D23]">{totalEnquiries}</span>
              <span className="text-xs text-stone-400 bg-stone-50 px-2 py-0.5 rounded border border-stone-200/50">All files logged</span>
            </div>
          </div>

          <div className="bg-white border border-stone-200/60 rounded-2xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Under Active Evaluation</span>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-serif font-extrabold text-[#6B0D23]">{underReviewCount}</span>
              <span className="text-xs text-[#6B0D23] bg-[#6B0D23]/5 border border-[#6B0D23]/10 px-2 py-0.5 rounded">Require contact</span>
            </div>
          </div>

          <div className="bg-white border border-stone-200/60 rounded-2xl p-5 shadow-xs font-sans">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Provisional Seat Pre-Approvals</span>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-serif font-extrabold text-stone-900">{processedCheck}</span>
              <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">JW202 Processing</span>
            </div>
          </div>
        </div>

        {/* Interactive workspace grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="counselor-interaction-panels">
          
          {/* Enquiries listings list */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200/60 shadow-xs overflow-hidden" id="counselor-leads-list">
            <div className="bg-stone-50 p-4 border-b border-stone-200 flex justify-between items-center">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">Active Applications Inbox</h4>
              <span className="text-[10px] font-semibold text-stone-400">Showing {enquiries.length} profiles</span>
            </div>

            {enquiries.length === 0 ? (
              <div className="p-12 text-center" id="empty-leads-warning">
                <Users className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                <p className="text-stone-750 text-sm font-bold">No active enquiries logged yet</p>
                <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto leading-relaxed">Please navigate to the "Apply Now" tab to file dummy enquiries for simulation testing.</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto" id="leads-scroll-block">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    id={`lead-${enq.id}`}
                    onClick={() => setSelectedEnquiryId(enq.id)}
                    className={`p-4 transition-all cursor-pointer flex justify-between items-start ${
                      selectedEnquiryId === enq.id ? "bg-stone-50 border-l-4 border-[#6B0D23]" : "hover:bg-stone-50"
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-stone-900 truncate">{enq.fullName}</span>
                        <span className="text-[10px] bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded-full font-serif">{enq.intakeYear}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-[11px] text-stone-400 mt-1">
                        <span>{enq.preferredCourse}</span>
                        <span>•</span>
                        <span className="truncate max-w-[150px]">{enq.preferredUniversityName}</span>
                      </div>

                      <div className="flex items-center gap-2 mt-1.5 text-[10px] text-stone-400">
                        <span>Score: <strong className="text-stone-700">{enq.scoreGPA}</strong></span>
                        <span>|</span>
                        <span>Logged: {enq.createdAt}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${getStatusStyle(enq.status)}`}>
                        {enq.status}
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Lead details inspector and active controls */}
          <div className="lg:col-span-5" id="counselor-details-inspector">
            {activeEnquiry ? (
              <div className="bg-white border border-stone-200/60 rounded-2xl p-6 shadow-xs space-y-6 animate-fadeIn font-sans" id="inspector-card">
                
                {/* Header info */}
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono font-bold text-stone-450 uppercase tracking-widest bg-stone-50 border border-stone-150 px-2 py-0.5 rounded">Lead Details</span>
                    
                    {onDeleteEnquiry && (
                      <button
                        id="delete-lead-btn"
                        onClick={() => {
                          onDeleteEnquiry(activeEnquiry.id);
                          setSelectedEnquiryId(null);
                        }}
                        className="text-stone-400 hover:text-[#6B0D23] p-1 rounded hover:bg-stone-100"
                        title="Delete Lead Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <h3 className="text-lg font-serif font-extrabold text-[#6B0D23] mt-2">{activeEnquiry.fullName}</h3>
                  <p className="text-xs text-stone-550 font-bold uppercase tracking-wider mt-0.5">{activeEnquiry.academicQualification}</p>
                </div>

                {/* Sub-block coordinates */}
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/50 space-y-2 text-xs text-stone-700 font-sans">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-stone-300" />
                    <span className="font-medium truncate">{activeEnquiry.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-stone-300" />
                    <span className="font-semibold">{activeEnquiry.phone}</span>
                  </div>
                </div>

                {/* Preferred University Choice and Course details */}
                <div className="space-y-3 pb-4 border-b border-lightwood">
                  <div className="flex items-start gap-2 text-xs leading-relaxed">
                    <Landmark className="w-4 h-4 text-[#E5C158] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block">Preferred University</span>
                      <strong className="text-stone-850 font-semibold">{activeEnquiry.preferredUniversityName}</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xs leading-relaxed">
                    <BookOpen className="w-4 h-4 text-[#6B0D23] mt-[3px] flex-shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B0D23] block font-sans">Preferred Subject Major</span>
                      <strong className="text-[#6B0D23] font-bold">{activeEnquiry.preferredCourse}</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs pt-3">
                    <div>
                      <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block font-bold">GPA / Percentage</span>
                      <span className="font-bold text-stone-900">{activeEnquiry.scoreGPA}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-stone-450 uppercase tracking-widest block font-bold">Intake Target</span>
                      <span className="font-bold text-stone-900">{activeEnquiry.intakeYear}</span>
                    </div>
                  </div>

                  {activeEnquiry.additionalComments && (
                    <div className="bg-stone-50 p-3.5 rounded-xl text-xs italic text-stone-600 border border-stone-250/20 leading-relaxed">
                      <strong>Remarks: </strong>"{activeEnquiry.additionalComments}"
                    </div>
                  )}
                </div>

                {/* Status Update Form Controls actually working! */}
                <div className="space-y-3 font-sans">
                  <label htmlFor="inspector-status" className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider">Update Pipeline Status:</label>
                  <div className="grid grid-cols-2 gap-2" id="status-buttons-set">
                    {(["Received", "Under Review", "Counselor Shortlisted", "Visa Draft Sent"] as Enquiry["status"][]).map((status) => (
                      <button
                        key={status}
                        id={`status-btn-${status.toLowerCase().replace(" ", "-")}`}
                        type="button"
                        onClick={() => onUpdateStatus(activeEnquiry.id, status)}
                        className={`px-2 py-3 text-[9px] font-extrabold uppercase rounded-lg border text-center transition-all cursor-pointer ${
                          activeEnquiry.status === status
                            ? "bg-[#6B0D23] text-white border-[#4A0514] shadow-xs"
                            : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Provisional acceptance summary log download mock */}
                {activeEnquiry.status === "Visa Draft Sent" ? (
                  <div className="bg-emerald-50 border border-emerald-250 p-3.5 rounded-xl text-xs text-emerald-950 font-medium leading-relaxed">
                    🎓 <strong className="font-bold">JW202 Pre-Registration Sent!</strong> We have completed the physical examination checklist draft for this student. Ready for visa embassy submission.
                  </div>
                ) : (
                  <div className="bg-[#6B0D23]/5 border border-[#6B0D23]/15 p-3.5 rounded-xl text-xs text-[#6B0D23] font-normal leading-relaxed">
                    📞 Update to <strong className="font-bold">"Visa Draft Sent"</strong> when student has verified passport coordinates to trigger study authorization.
                  </div>
                )}

              </div>
            ) : (
              <div className="bg-white border rounded-2xl p-10 text-center text-stone-400 flex flex-col items-center justify-center h-full min-h-[300px]" id="leads-empty-inspector">
                <FolderHeart className="w-12 h-12 text-stone-200 mb-3" />
                <p className="text-stone-800 font-bold text-sm">No Student Record Selected</p>
                <p className="text-xs text-stone-400 mt-1 max-w-[200px] mx-auto">
                  Click on an enquiry listing from the inbox to evaluate qualification stats and update embassy pipeline tags.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
