/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Mail, Phone, MapPin, Landmark, Award, ShieldAlert, Heart } from "lucide-react";
import { ActiveTab } from "../types";

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800" id="portal-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Upper Column layouts */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12" id="footer-upper">
          
          {/* Company Brief */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab("home")}>
              <div className="w-9 h-9 bg-[#6B0D23] rounded-lg flex items-center justify-center text-[#E5C158] text-sm font-serif font-black border border-[#E5C158]/20">
                AUD
              </div>
              <div className="flex flex-col">
                <span className="text-stone-100 font-serif font-bold text-base leading-none">Abroad University</span>
                <span className="text-[#E5C158] uppercase tracking-widest text-[10px] font-bold leading-tight">Dekho</span>
              </div>
            </div>
            
            <p className="text-xs text-stone-500 leading-relaxed font-normal">
              Abroad University Dekho is a premier academic counseling platform facilitating hassle-free, fully funded, and self-pay admission coordinates in the People’s Republic of China.
            </p>

            <div className="flex gap-2">
              <span className="bg-stone-900 border border-stone-800 text-[10px] text-stone-300 px-2.5 py-1 rounded font-mono font-bold tracking-wide">MoE Approved Partner</span>
              <span className="bg-stone-900 border border-stone-800 text-[10px] text-stone-300 px-2.5 py-1 rounded font-mono font-bold tracking-wide">JW202 Authenticated</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-black uppercase tracking-widest text-stone-200">Admissions Portal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button id="foot-link-unis" onClick={() => setActiveTab("universities")} className="hover:text-[#E5C158] font-medium cursor-pointer transition-colors">
                  Browse China Universities
                </button>
              </li>
              <li>
                <button id="foot-link-visa" onClick={() => setActiveTab("visa-guidance")} className="hover:text-[#E5C158] font-medium cursor-pointer transition-colors">
                  Visa Step-by-Step Instructions
                </button>
              </li>
              <li>
                <button id="foot-link-testimonials" onClick={() => setActiveTab("testimonials")} className="hover:text-[#E5C158] font-medium cursor-pointer transition-colors">
                  See Student Success Records
                </button>
              </li>
              <li>
                <button id="foot-link-enquiry" onClick={() => setActiveTab("enquiry")} className="hover:text-[#E5C158] font-medium cursor-pointer transition-colors">
                  Check CSC Scholarship Eligibility
                </button>
              </li>
            </ul>
          </div>

          {/* Office coordinates India/South Asia */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-black uppercase tracking-widest text-stone-200">Main Office (South Asia)</h4>
            <div className="space-y-2 text-xs text-stone-500 font-normal">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#6B0D23] flex-shrink-0 mt-0.5" />
                <span>
                  402, Royal Plaza, Connaught Place,<br />
                  New Delhi 110001, India
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-stone-500" />
                <span>+91 11-4980-6000 | +91 91520-22212</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-stone-500" />
                <span>delhi@abroadunivdekho.com</span>
              </p>
            </div>
          </div>

          {/* International coordinates China */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-black uppercase tracking-widest text-stone-200">Support Hub (China)</h4>
            <div className="space-y-2 text-xs text-stone-500 font-normal">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#6B0D23] flex-shrink-0 mt-0.5" />
                <span>
                  Suite 911, West Huaguoshan International Center,<br />
                  Wuchang District, Wuhan, China
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-stone-500" />
                <span>+86 188-2741-9950 (WeChat support)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-stone-500" />
                <span>wuhan@abroadunivdekho.com</span>
              </p>
            </div>
          </div>

        </div>

        {/* Lower copyright disclaimer */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-normal font-sans" id="footer-lower">
          <p className="text-stone-500">
            © 2026 Abroad University Dekho Portal. All Rights Reserved. Authorized and compliant under Chinese Ministry of Education directives.
          </p>
          <div className="flex gap-4 text-[11px] text-stone-500">
            <button onClick={() => setActiveTab("dashboard")} className="hover:text-[#E5C158] cursor-pointer transition-colors">Admin Console</button>
            <span>•</span>
            <span>Privacy Standard</span>
            <span>•</span>
            <span>Admissions Code</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
