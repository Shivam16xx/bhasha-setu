import React, { useState } from "react";
import { apiService } from "../services/apiService";
import { LeadSubmission } from "../types";
import { Button } from "../components/common/Button";
import { Modal } from "../components/common/Modal";
import { Check, Building, ShieldCheck, Sparkles, Send, CheckCircle2 } from "lucide-react";

export const PricingPage: React.FC = () => {
  const [formData, setFormData] = useState<LeadSubmission>({
    fullName: "",
    designation: "Block Education Officer (BEO)",
    organization: "",
    district: "",
    state: "Karnataka",
    schoolCount: "10-50 schools",
    email: "",
    phone: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.organization || !formData.email) {
      setErrorMsg("Please complete all required fields");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg("");
      const res = await apiService.submitLead(formData);
      setSuccessRef(res.referenceId);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit deployment inquiry");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black uppercase tracking-widest text-saffron-700 bg-saffron-100 px-3 py-1 rounded-full">
          Institutional Licensing
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-indigo-950">
          Scaling Mother-Tongue Learning Across Indian Schools
        </h1>
        <p className="text-base text-indigo-700/80 leading-relaxed">
          Bhasha Setu is free for individual classroom teachers. For school clusters, DIETs, and state departments of public instruction, we offer institutional deployment with centralized monitoring.
        </p>
      </div>

      {/* 3 Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* TIER 1: Individual Teacher Pilot */}
        <div className="bg-white rounded-3xl border border-warmborder shadow-warm p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full uppercase">
              Individual Pilot
            </span>
            <h3 className="text-2xl font-black text-indigo-950">Teacher Pilot</h3>
            <p className="text-xs text-indigo-600">
              For individual government school teachers testing in their own classroom.
            </p>
            <div className="pt-2">
              <span className="text-4xl font-black text-indigo-950">₹0</span>
              <span className="text-xs text-indigo-600 font-bold ml-1">/ Free Forever</span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-warmborder text-sm text-indigo-900">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Real-time speech translation</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Kannada, Hindi, English bridge</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Offline PWA with 50-item cache</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Full Classroom Flashcards</span>
              </li>
            </ul>
          </div>

          <div className="pt-8">
            <a href="#inquiry-form" className="block w-full">
              <Button variant="outline" size="md" className="w-full">
                Get Started Free
              </Button>
            </a>
          </div>
        </div>

        {/* TIER 2: School Cluster License (Highlighted) */}
        <div className="bg-gradient-to-b from-saffron-50 to-white rounded-3xl border-2 border-saffron-400 shadow-xl p-8 flex flex-col justify-between relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-saffron-500 text-white text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
            Most Popular for Blocks
          </div>

          <div className="space-y-4 pt-2">
            <span className="text-xs font-bold text-saffron-800 bg-saffron-200 px-3 py-1 rounded-full uppercase">
              Block / Cluster
            </span>
            <h3 className="text-2xl font-black text-indigo-950">School Cluster</h3>
            <p className="text-xs text-indigo-700/80">
              For BEOs and school clusters (10–100 primary schools) deploying across a block.
            </p>
            <div className="pt-2">
              <span className="text-3xl font-black text-indigo-950">Institutional</span>
              <span className="text-xs text-indigo-600 block font-semibold mt-0.5">Annual Grant / Per Cluster</span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-saffron-200 text-sm text-indigo-900">
              <li className="flex items-center gap-2.5 font-semibold">
                <Check className="w-4 h-4 text-saffron-600" />
                <span>Everything in Teacher Pilot</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-saffron-600" />
                <span>Coordinator Analytics Dashboard</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-saffron-600" />
                <span>Centralized Teacher Roster & CSVs</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-saffron-600" />
                <span>DIET Teacher Training Module</span>
              </li>
            </ul>
          </div>

          <div className="pt-8">
            <a href="#inquiry-form" className="block w-full">
              <Button variant="primary" size="md" className="w-full shadow-md">
                Request Cluster Pilot
              </Button>
            </a>
          </div>
        </div>

        {/* TIER 3: State Education Department */}
        <div className="bg-white rounded-3xl border border-warmborder shadow-warm p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-indigo-800 bg-indigo-100 px-3 py-1 rounded-full uppercase">
              Statewide SSA / Samagra
            </span>
            <h3 className="text-2xl font-black text-indigo-950">State Department</h3>
            <p className="text-xs text-indigo-600">
              For state departments of school education and SSA state project directors.
            </p>
            <div className="pt-2">
              <span className="text-3xl font-black text-indigo-950">Custom B2G</span>
              <span className="text-xs text-indigo-600 block font-semibold mt-0.5">State tender / SSA project code</span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-warmborder text-sm text-indigo-900">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-indigo-600" />
                <span>Dedicated on-prem / cloud translation cluster</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-indigo-600" />
                <span>Custom state curriculum textbooks mapping</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-indigo-600" />
                <span>Full DIET Master Trainer Certification</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-indigo-600" />
                <span>SLA guarantee & district rollout support</span>
              </li>
            </ul>
          </div>

          <div className="pt-8">
            <a href="#inquiry-form" className="block w-full">
              <Button variant="secondary" size="md" className="w-full">
                Contact for State RFP
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Institutional Lead Capture Form */}
      <div id="inquiry-form" className="bg-cream-100 border-2 border-warmborder rounded-3xl p-6 sm:p-12 max-w-3xl mx-auto shadow-sm">
        <div className="text-center space-y-2 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-sm">
            <Building className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-indigo-950">
            Request an Institutional Demonstration
          </h2>
          <p className="text-xs sm:text-sm text-indigo-700/80">
            Fill in your administrative details below. Our field partnership team will schedule a live demonstration for your block or district within 24 hours.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Dr. Ramesh Patil"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                Official Designation *
              </label>
              <select
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
              >
                <option value="Block Education Officer (BEO)">Block Education Officer (BEO)</option>
                <option value="Block Resource Coordinator (BRC)">Block Resource Coordinator (BRC)</option>
                <option value="DIET Faculty / Principal">DIET Faculty / Principal</option>
                <option value="Head Teacher / Cluster Lead">Head Teacher / Cluster Lead</option>
                <option value="NGO Field Director">NGO Field Director</option>
                <option value="SSA State Project Coordinator">SSA State Project Coordinator</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                Organization / Department *
              </label>
              <input
                type="text"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                placeholder="Department of Public Instruction / NGO Name"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                District & State *
              </label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                placeholder="e.g. Mysuru, Karnataka"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                Official Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="beo.office@karnataka.gov.in"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                Contact Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98450 XXXXX"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
                Schools in Scope
              </label>
              <select
                value={formData.schoolCount}
                onChange={(e) => setFormData({ ...formData, schoolCount: e.target.value })}
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none"
              >
                <option value="1-10 schools">1–10 schools (Cluster Pilot)</option>
                <option value="10-50 schools">10–50 schools (Full Block)</option>
                <option value="50-200 schools">50–200 schools (Sub-division)</option>
                <option value="200+ schools">200+ schools (Full District)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">
              Classroom Language Needs / Message
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about the primary languages spoken by your teachers and students..."
              className="w-full p-3.5 rounded-xl bg-white border border-warmborder text-sm font-medium focus:ring-2 focus:ring-saffron-400 focus:outline-none resize-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full shadow-md"
            isLoading={isSubmitting}
            rightIcon={<Send className="w-4 h-4" />}
          >
            Submit Institutional Demo Request
          </Button>
        </form>
      </div>

      {/* Confirmation Modal */}
      {successRef && (
        <Modal
          isOpen={true}
          onClose={() => setSuccessRef(null)}
          title="Inquiry Dispatched"
        >
          <div className="text-center space-y-4 py-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-indigo-950">
              Request Received Successfully!
            </h3>
            <p className="text-sm text-indigo-700/80 leading-relaxed">
              Thank you for contacting Bhasha Setu. Your district inquiry reference ID is{" "}
              <strong className="text-indigo-950 bg-cream-200 px-2 py-0.5 rounded font-mono">{successRef}</strong>.
            </p>
            <p className="text-xs text-indigo-600 font-medium">
              An institutional coordinator has been notified at leads@bhashasetu.edu.in and will reach out via email within 24 hours.
            </p>
            <div className="pt-2">
              <Button variant="primary" size="md" onClick={() => setSuccessRef(null)}>
                Done
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
