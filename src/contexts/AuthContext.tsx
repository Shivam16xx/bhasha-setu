import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, UserRole, LanguageCode } from "../types";

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => Promise<void>;
  signup: (email: string, name: string, role?: UserRole) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginAsDemoTeacher: () => void;
  loginAsDemoAdmin: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  logout: () => void;
}

const DEFAULT_TEACHER: UserProfile = {
  id: "tch-101",
  email: "ananya.rao@edu.karnataka.gov.in",
  name: "Smt. Ananya Rao",
  role: "teacher",
  schoolId: "sch-1",
  schoolName: "Government Primary School, Malleshwaram",
  district: "Bengaluru North",
  primaryLanguage: "kn",
  targetLanguages: ["hi", "en"],
  isOnboarded: true
};

const DEFAULT_ADMIN: UserProfile = {
  id: "adm-001",
  email: "district.coordinator@ssa.karnataka.gov.in",
  name: "Dr. K. S. Murthy",
  role: "admin",
  schoolId: "sch-1",
  schoolName: "District Education Office, Bengaluru North",
  district: "Bengaluru North",
  primaryLanguage: "kn",
  targetLanguages: ["hi", "en"],
  isOnboarded: true
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("bhasha_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_TEACHER;
      }
    }
    return DEFAULT_TEACHER; // Default active teacher for immediate evaluation
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("bhasha_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("bhasha_user");
    }
  }, [user]);

  const login = async (email: string, role: UserRole = "teacher") => {
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      email,
      name: email.split("@")[0].replace(".", " "),
      role,
      schoolId: "sch-1",
      schoolName: "Government Primary School, Malleshwaram",
      district: "Bengaluru North",
      primaryLanguage: "kn",
      targetLanguages: ["hi"],
      isOnboarded: true
    };
    setUser(newUser);
  };

  const signup = async (email: string, name: string, role: UserRole = "teacher") => {
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      email,
      name,
      role,
      primaryLanguage: "kn",
      targetLanguages: ["hi"],
      isOnboarded: false // Will trigger onboarding wizard
    };
    setUser(newUser);
  };

  const loginWithGoogle = async () => {
    setUser(DEFAULT_TEACHER);
  };

  const loginAsDemoTeacher = () => {
    setUser(DEFAULT_TEACHER);
  };

  const loginAsDemoAdmin = () => {
    setUser(DEFAULT_ADMIN);
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        isAuthenticated: Boolean(user),
        login,
        signup,
        loginWithGoogle,
        loginAsDemoTeacher,
        loginAsDemoAdmin,
        updateProfile,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
