import { School, LessonItem, SessionSummary, AdminAnalytics, TeacherRosterItem, LeadSubmission } from "../types";

const API_BASE = "/api";

export const apiService = {
  async getSchools(search?: string, district?: string): Promise<School[]> {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (district) params.append("district", district);
    const res = await fetch(`${API_BASE}/schools?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to fetch schools");
    return res.json();
  },

  async createSchool(school: { name: string; district: string; state?: string; udiseCode?: string }): Promise<School> {
    const res = await fetch(`${API_BASE}/schools`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(school)
    });
    if (!res.ok) throw new Error("Failed to create school");
    return res.json();
  },

  async getLessons(category?: string, grade?: number): Promise<LessonItem[]> {
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (grade) params.append("grade", grade.toString());
    const res = await fetch(`${API_BASE}/lessons?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to fetch lessons");
    return res.json();
  },

  async getSessions(): Promise<SessionSummary[]> {
    const res = await fetch(`${API_BASE}/sessions`);
    if (!res.ok) throw new Error("Failed to fetch sessions");
    return res.json();
  },

  async saveSession(session: Partial<SessionSummary>): Promise<SessionSummary> {
    const res = await fetch(`${API_BASE}/sessions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(session)
    });
    if (!res.ok) throw new Error("Failed to save session");
    return res.json();
  },

  async getAnalytics(): Promise<AdminAnalytics> {
    const res = await fetch(`${API_BASE}/analytics`);
    if (!res.ok) throw new Error("Failed to fetch analytics");
    return res.json();
  },

  async getTeachers(): Promise<TeacherRosterItem[]> {
    const res = await fetch(`${API_BASE}/admin/teachers`);
    if (!res.ok) throw new Error("Failed to fetch teachers");
    return res.json();
  },

  async submitLead(lead: LeadSubmission): Promise<{ success: boolean; message: string; referenceId: string }> {
    const res = await fetch(`${API_BASE}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });
    if (!res.ok) throw new Error("Failed to submit inquiry");
    return res.json();
  }
};
