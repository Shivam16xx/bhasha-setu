import React from "react";
import { Link } from "react-router-dom";
import { Shield, Sparkles, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-warmborder mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
                BS
              </div>
              <span className="text-xl font-bold text-indigo-900">Bhasha Setu</span>
            </div>
            <p className="text-sm text-indigo-700/80 max-w-md leading-relaxed">
              Bhasha Setu is an accessible primary classroom pedagogy bridge aligned with India's National Education Policy (NEP 2020), enabling real-time speech translation and mother-tongue instruction between Kannada, Hindi, and English for Classes 1–5.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cream-100 border border-warmborder text-xs text-indigo-800 font-medium">
              <Shield className="w-3.5 h-3.5 text-saffron-600" />
              <span>WCAG 2.1 AA Accessible • Offline Capable PWA • Privacy Preserving</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-3">Classroom Tools</h4>
            <ul className="space-y-2 text-sm text-indigo-700/90 font-medium">
              <li>
                <Link to="/translate" className="hover:text-saffron-600 transition-colors">
                  Live Classroom Translation
                </Link>
              </li>
              <li>
                <Link to="/library" className="hover:text-saffron-600 transition-colors">
                  Pedagogical Content Library
                </Link>
              </li>
              <li>
                <Link to="/library/flashcards" className="hover:text-saffron-600 transition-colors">
                  Student Flashcard Presentation
                </Link>
              </li>
              <li>
                <Link to="/demo" className="hover:text-saffron-600 transition-colors">
                  Try 60-Second Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutional Links */}
          <div>
            <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-3">Districts & States</h4>
            <ul className="space-y-2 text-sm text-indigo-700/90 font-medium">
              <li>
                <Link to="/pricing" className="hover:text-saffron-600 transition-colors">
                  Institutional Pilot Licensing
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-saffron-600 transition-colors">
                  Coordinator Analytics View
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-saffron-600 transition-colors">
                  Request a District Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-warmborder flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-indigo-600/70">
          <p>© 2026 Bhasha Setu. Built for India's primary school teachers and young learners.</p>
          <p className="flex items-center gap-1">
            Strictly supporting Kannada, Hindi, and English (Phase 1)
          </p>
        </div>
      </div>
    </footer>
  );
};
