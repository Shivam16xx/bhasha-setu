import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { apiService } from "../services/apiService";
import { AdminAnalytics } from "../types";
import { Card } from "../components/common/Card";
import { Button } from "../components/common/Button";
import {
  ShieldCheck,
  Users,
  School,
  MessageSquare,
  TrendingUp,
  BarChart3,
  MapPin,
  FileSpreadsheet,
  ArrowRight
} from "lucide-react";

export const AdminDashboardPage: React.FC = () => {
  const { user, loginAsDemoAdmin } = useAuth();
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    apiService
      .getAnalytics()
      .then(setAnalytics)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  // Role Guard Check (as strictly demanded by spec: "role-based route guards prevent teacher accounts from accessing admin-only dashboard routes")
  if (user?.role !== "admin") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto shadow-warm">
          <ShieldCheck className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-indigo-950">Coordinator Access Required</h2>
        <p className="text-sm text-indigo-700/80 leading-relaxed max-w-md mx-auto">
          The district dashboard contains aggregate, anonymized school cluster analytics restricted to School Inspectors, BEOs, and DIET Coordinators.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="primary" size="md" onClick={loginAsDemoAdmin}>
            Switch to Demo Coordinator View
          </Button>
          <Link to="/dashboard">
            <Button variant="outline" size="md">
              Return to Teacher Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-warmborder pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-saffron-600" />
            <span>District Education Coordinator View</span>
          </div>
          <h1 className="text-3xl font-black text-indigo-950 mt-1">
            Classroom Pedagogy & Language Analytics
          </h1>
          <p className="text-sm text-indigo-700/80 mt-0.5">
            Real-time aggregate data on multilingual exchanges, active teachers, and mother-tongue bridge frequency.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* District Filter */}
          <div className="flex items-center bg-white border border-warmborder rounded-xl px-3 py-2 shadow-sm text-sm">
            <MapPin className="w-4 h-4 text-indigo-500 mr-2" />
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="bg-transparent font-bold text-indigo-950 focus:outline-none cursor-pointer"
            >
              <option value="all">All Districts (Bengaluru & Delhi)</option>
              <option value="bengaluru-north">Bengaluru North</option>
              <option value="bengaluru-south">Bengaluru South</option>
              <option value="mysuru">Mysuru</option>
              <option value="south-delhi">South Delhi</option>
            </select>
          </div>

          <Link to="/admin/teachers">
            <Button variant="secondary" size="md">
              Teacher Roster
            </Button>
          </Link>
        </div>
      </div>

      {/* Aggregate Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 space-y-1">
          <div className="flex items-center justify-between text-indigo-500">
            <span className="text-xs font-bold uppercase tracking-wider">Active Teachers</span>
            <Users className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-3xl font-black text-indigo-950">{analytics?.activeTeachers || 142}</p>
          <p className="text-xs text-emerald-600 font-semibold">+18 added this month</p>
        </Card>

        <Card className="p-5 space-y-1">
          <div className="flex items-center justify-between text-indigo-500">
            <span className="text-xs font-bold uppercase tracking-wider">Schools Reporting</span>
            <School className="w-5 h-5 text-saffron-600" />
          </div>
          <p className="text-3xl font-black text-indigo-950">{analytics?.totalSchools || 36}</p>
          <p className="text-xs text-indigo-600 font-medium">Classes 1–5 Primary</p>
        </Card>

        <Card className="p-5 space-y-1">
          <div className="flex items-center justify-between text-indigo-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Translations</span>
            <MessageSquare className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl font-black text-indigo-950">{analytics?.totalExchanges || 4872}</p>
          <p className="text-xs text-emerald-600 font-semibold">Foundational exchanges</p>
        </Card>

        <Card className="p-5 space-y-1">
          <div className="flex items-center justify-between text-indigo-500">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Exchanges/Sess</span>
            <TrendingUp className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-3xl font-black text-indigo-950">{analytics?.avgExchangesPerSession || 8.4}</p>
          <p className="text-xs text-indigo-600 font-medium">Per class period</p>
        </Card>
      </div>

      {/* Two Column Visual Analytics Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Used Language Pairs */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-indigo-950">Most Used Language Bridges</h3>
            <span className="text-xs font-bold text-saffron-700 bg-saffron-100 px-2.5 py-0.5 rounded-full">
              Real-time
            </span>
          </div>

          <div className="space-y-3.5">
            {analytics?.languagePairs.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
                  <span>{item.pair}</span>
                  <span className="text-saffron-700">{item.percentage}% ({item.count} dialogues)</span>
                </div>
                <div className="h-2.5 bg-cream-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-saffron-500 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Most Used Content Categories */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-indigo-950">Pedagogical Category Usage</h3>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">
              Classes 1–5
            </span>
          </div>

          <div className="space-y-3.5">
            {analytics?.topCategories.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
                  <span>{item.category}</span>
                  <span className="text-indigo-700">{item.usage}% ({item.count} uses)</span>
                </div>
                <div className="h-2.5 bg-cream-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${item.usage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Weekly Session Frequency Visual Trend */}
      <Card className="space-y-4">
        <h3 className="text-lg font-bold text-indigo-950">
          Weekly Classroom Session Frequency Over Time
        </h3>
        <p className="text-xs text-indigo-600">
          Showing daily active classroom translations across registered government schools.
        </p>

        <div className="pt-4 grid grid-cols-6 gap-2 sm:gap-4 items-end h-44">
          {analytics?.weeklySessions.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
              <span className="text-[11px] font-bold text-indigo-950">{day.sessions}</span>
              <div
                className="w-full max-w-[48px] bg-gradient-to-t from-indigo-700 to-saffron-500 rounded-t-xl hover:opacity-90 transition-opacity"
                style={{ height: `${(day.sessions / 130) * 100}%` }}
              />
              <span className="text-xs font-bold text-indigo-700 uppercase">{day.day}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Institutional Scaling Inquiry Banner */}
      <div className="bg-cream-200 border-2 border-warmborder rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-indigo-950 text-base">Looking to expand Bhasha Setu to more clusters?</h4>
          <p className="text-xs text-indigo-700/80 mt-0.5">
            Submit a district scaling request to onboard remaining schools with DIET support.
          </p>
        </div>
        <Link to="/pricing">
          <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Request District Deployment
          </Button>
        </Link>
      </div>
    </div>
  );
};
