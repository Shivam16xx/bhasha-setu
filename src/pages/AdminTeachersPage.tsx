import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { apiService } from "../services/apiService";
import { TeacherRosterItem } from "../types";
import { LanguageBadge } from "../components/common/LanguageBadge";
import { Button } from "../components/common/Button";
import { Users, Search, Download, ShieldCheck, ArrowLeft } from "lucide-react";

export const AdminTeachersPage: React.FC = () => {
  const { user, loginAsDemoAdmin } = useAuth();
  const [teachers, setTeachers] = useState<TeacherRosterItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    apiService
      .getTeachers()
      .then(setTeachers)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (user?.role !== "admin") {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-indigo-950">Coordinator Role Required</h2>
        <Button variant="primary" size="md" onClick={loginAsDemoAdmin}>
          Switch to Coordinator View
        </Button>
      </div>
    );
  }

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExportCSV = () => {
    const headers = "Name,Email,School,District,Primary Language,Target Language,Sessions,Exchanges\n";
    const rows = filteredTeachers
      .map(
        (t) =>
          `"${t.name}","${t.email}","${t.schoolName}","${t.district}","${t.primaryLanguage}","${t.targetLanguage}",${t.totalSessions},${t.totalExchanges}`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bhasha_setu_teacher_roster.csv";
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-warmborder pb-6">
        <div>
          <Link
            to="/admin"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-900 flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to District Dashboard</span>
          </Link>
          <h1 className="text-3xl font-black text-indigo-950">Registered Teacher Roster</h1>
          <p className="text-sm text-indigo-700/80 mt-0.5">
            View-only list of educators actively utilizing Bhasha Setu across your assigned cluster.
          </p>
        </div>

        <Button
          variant="outline"
          size="md"
          onClick={handleExportCSV}
          leftIcon={<Download className="w-4 h-4" />}
        >
          Export CSV Report
        </Button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by teacher, school, or district..."
          className="w-full min-h-[48px] pl-11 pr-4 rounded-xl bg-white border border-warmborder text-indigo-950 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 shadow-sm"
        />
      </div>

      {/* Read-Only Table */}
      <div className="bg-white rounded-2xl border border-warmborder shadow-warm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream-100 border-b border-warmborder text-xs font-bold text-indigo-900 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Teacher Name</th>
              <th className="px-6 py-4">School & District</th>
              <th className="px-6 py-4">Language Bridge</th>
              <th className="px-6 py-4">Last Active</th>
              <th className="px-6 py-4 text-right">Sessions / Exchanges</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-warmborder/70">
            {filteredTeachers.map((t) => (
              <tr key={t.id} className="hover:bg-cream-50 transition-colors">
                <td className="px-6 py-4 font-bold text-indigo-950">
                  <div>{t.name}</div>
                  <div className="text-xs text-indigo-500 font-normal">{t.email}</div>
                </td>
                <td className="px-6 py-4 text-indigo-900">
                  <div className="font-semibold">{t.schoolName}</div>
                  <div className="text-xs text-indigo-600">{t.district}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    <LanguageBadge code={t.primaryLanguage} size="sm" showNative={false} />
                    <span className="text-xs text-gray-400">→</span>
                    <LanguageBadge code={t.targetLanguage} size="sm" showNative={false} />
                  </div>
                </td>
                <td className="px-6 py-4 text-xs font-semibold text-indigo-700">
                  {t.lastActive}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-extrabold text-indigo-950">{t.totalSessions} sess</span>
                  <span className="text-xs text-indigo-500 block">({t.totalExchanges} dialogues)</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
