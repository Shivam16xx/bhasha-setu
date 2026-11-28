import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { apiService } from "../services/apiService";
import { School, LanguageCode, SUPPORTED_LANGUAGES } from "../types";
import { Button } from "../components/common/Button";
import { School as SchoolIcon, Check, Plus, Search, Globe } from "lucide-react";

export const OnboardingPage: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [schools, setSchools] = useState<School[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

  // Custom school addition state
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customDistrict, setCustomDistrict] = useState("");
  const [customUdise, setCustomUdise] = useState("");

  // Languages selection state
  const [primaryLang, setPrimaryLang] = useState<LanguageCode>("kn");
  const [studentBridgeLangs, setStudentBridgeLangs] = useState<LanguageCode[]>(["hi"]);

  const { user, updateProfile } = useAuth();
  const { setSourceLang, setTargetLang } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    apiService
      .getSchools()
      .then((data) => {
        setSchools(data);
        if (data.length > 0) setSelectedSchool(data[0]);
      })
      .catch(() => {});
  }, []);

  const filteredSchools = schools.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.udiseCode.includes(searchQuery)
  );

  const handleCreateCustomSchool = async () => {
    if (!customName || !customDistrict) return;
    try {
      const created = await apiService.createSchool({
        name: customName,
        district: customDistrict,
        udiseCode: customUdise
      });
      setSchools((prev) => [created, ...prev]);
      setSelectedSchool(created);
      setIsAddingCustom(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleBridgeLang = (lang: LanguageCode) => {
    setStudentBridgeLangs((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleCompleteOnboarding = () => {
    if (!selectedSchool) return;

    updateProfile({
      schoolId: selectedSchool.id,
      schoolName: selectedSchool.name,
      district: selectedSchool.district,
      primaryLanguage: primaryLang,
      targetLanguages: studentBridgeLangs.length > 0 ? studentBridgeLangs : ["hi"],
      isOnboarded: true
    });

    setSourceLang(primaryLang);
    setTargetLang(studentBridgeLangs[0] || "hi");

    navigate("/dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Wizard Progress Stepper */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider text-indigo-700">
          <span className={step >= 1 ? "text-saffron-600 font-extrabold" : ""}>Step 1: Your School</span>
          <span className={step >= 2 ? "text-saffron-600 font-extrabold" : ""}>Step 2: Teaching Language</span>
          <span className={step >= 3 ? "text-saffron-600 font-extrabold" : ""}>Step 3: Student Bridge</span>
        </div>
        <div className="h-2 bg-cream-300 rounded-full overflow-hidden">
          <div
            className="h-full bg-saffron-500 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-warmborder shadow-warm p-6 sm:p-10">
        {/* STEP 1: School Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-indigo-950">Select Your Primary School</h2>
              <p className="text-sm text-indigo-700/80">
                Choose your school from our registered government cluster list or add a new school.
              </p>
            </div>

            {!isAddingCustom ? (
              <div className="space-y-4">
                {/* Search box */}
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by school name, district, or U-DISE code..."
                    className="w-full min-h-[48px] pl-11 pr-4 rounded-xl bg-cream-100 border border-warmborder text-indigo-950 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>

                {/* School List */}
                <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                  {filteredSchools.map((sch) => {
                    const isSelected = selectedSchool?.id === sch.id;
                    return (
                      <div
                        key={sch.id}
                        onClick={() => setSelectedSchool(sch)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? "bg-saffron-50/80 border-saffron-500 shadow-sm"
                            : "bg-white border-warmborder hover:border-indigo-300 hover:bg-cream-100/50"
                        }`}
                      >
                        <div>
                          <p className="font-bold text-indigo-950 text-sm sm:text-base">{sch.name}</p>
                          <p className="text-xs text-indigo-600 font-medium mt-0.5">
                            District: {sch.district}, {sch.state} • U-DISE: {sch.udiseCode}
                          </p>
                        </div>
                        {isSelected && (
                          <div className="w-6 h-6 rounded-full bg-saffron-500 text-white flex items-center justify-center">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setIsAddingCustom(true)}
                  className="w-full py-3 border-2 border-dashed border-warmborder hover:border-indigo-400 text-indigo-800 font-bold text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-cream-100 transition-all touch-target"
                >
                  <Plus className="w-4 h-4" />
                  Cannot find your school? Add My School
                </button>
              </div>
            ) : (
              /* Add Custom School Sub-form */
              <div className="space-y-4 bg-cream-100 p-5 rounded-2xl border border-warmborder">
                <h4 className="font-bold text-indigo-950 text-sm">Add Government School Details</h4>
                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">School Name</label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Govt Lower Primary School, Hunsur"
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-warmborder text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">District</label>
                    <input
                      type="text"
                      value={customDistrict}
                      onChange={(e) => setCustomDistrict(e.target.value)}
                      placeholder="e.g. Mysuru"
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-warmborder text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">U-DISE Code (Optional)</label>
                    <input
                      type="text"
                      value={customUdise}
                      onChange={(e) => setCustomUdise(e.target.value)}
                      placeholder="2926..."
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-warmborder text-sm"
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="primary" size="sm" onClick={handleCreateCustomSchool}>
                    Save School
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setIsAddingCustom(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-warmborder flex justify-end">
              <Button
                variant="primary"
                size="md"
                disabled={!selectedSchool}
                onClick={() => setStep(2)}
              >
                Next: Teaching Language →
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Primary Teaching Language */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-indigo-950">Your Primary Instruction Language</h2>
              <p className="text-sm text-indigo-700/80">
                Which language are you most fluent in when teaching or giving instructions?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(["kn", "hi", "en"] as LanguageCode[]).map((code) => {
                const info = SUPPORTED_LANGUAGES[code];
                const isSelected = primaryLang === code;

                return (
                  <div
                    key={code}
                    onClick={() => setPrimaryLang(code)}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all text-center space-y-2 ${
                      isSelected
                        ? "bg-saffron-50 border-saffron-500 shadow-md"
                        : "bg-white border-warmborder hover:border-indigo-300"
                    }`}
                  >
                    <span className="text-3xl font-bold block">{info.nativeName}</span>
                    <span className="text-sm font-extrabold text-indigo-950 block">{info.name}</span>
                    <span className="text-xs text-indigo-500 font-medium">Script: {info.script}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-warmborder flex items-center justify-between">
              <Button variant="outline" size="md" onClick={() => setStep(1)}>
                ← Back
              </Button>
              <Button variant="primary" size="md" onClick={() => setStep(3)}>
                Next: Student Bridge Language →
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Student Bridge Languages */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-indigo-950">Student Mother Tongue(s) to Bridge</h2>
              <p className="text-sm text-indigo-700/80">
                Select the home languages your students speak that require real-time classroom translation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(["kn", "hi", "en"] as LanguageCode[])
                .filter((code) => code !== primaryLang)
                .map((code) => {
                  const info = SUPPORTED_LANGUAGES[code];
                  const isChecked = studentBridgeLangs.includes(code);

                  return (
                    <div
                      key={code}
                      onClick={() => handleToggleBridgeLang(code)}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all text-center space-y-2 ${
                        isChecked
                          ? "bg-indigo-50 border-indigo-600 shadow-md"
                          : "bg-white border-warmborder hover:border-indigo-300"
                      }`}
                    >
                      <div className="flex justify-end">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                            isChecked ? "bg-indigo-600 border-indigo-600 text-white" : "border-warmborder"
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                      <span className="text-2xl font-bold block">{info.nativeName}</span>
                      <span className="text-sm font-extrabold text-indigo-950 block">{info.name}</span>
                      <span className="text-xs text-indigo-500 font-medium">Student Mother Tongue</span>
                    </div>
                  );
                })}
            </div>

            <div className="pt-4 border-t border-warmborder flex items-center justify-between">
              <Button variant="outline" size="md" onClick={() => setStep(2)}>
                ← Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={handleCompleteOnboarding}
                disabled={studentBridgeLangs.length === 0}
              >
                Complete Setup & Enter Dashboard 🚀
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
