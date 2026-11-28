import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/common/Button";
import { LogIn, Sparkles, Shield, User, KeyRound } from "lucide-react";

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"teacher" | "admin">("teacher");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login, loginWithGoogle, loginAsDemoTeacher, loginAsDemoAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both email and password");
      return;
    }

    try {
      setIsLoading(true);
      await login(email, role);
      navigate(role === "admin" ? "/admin" : "/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoTeacher = () => {
    loginAsDemoTeacher();
    navigate("/dashboard");
  };

  const handleDemoAdmin = () => {
    loginAsDemoAdmin();
    navigate("/admin");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-warm">
            <LogIn className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-black text-indigo-950">Welcome Back</h2>
          <p className="text-sm text-indigo-700/80">
            Sign in to access your primary classroom language bridge
          </p>
        </div>

        {/* Quick Demo Evaluation Buttons */}
        <div className="bg-saffron-50 border-2 border-saffron-300 rounded-2xl p-4 text-center space-y-2">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-saffron-900 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-saffron-600" />
            <span>Instant Evaluation Login</span>
          </div>
          <p className="text-xs text-saffron-800">
            Click below to instantly sign in without typing:
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleDemoTeacher}
              className="px-3 py-2.5 rounded-xl bg-saffron-500 hover:bg-saffron-600 text-white font-bold text-xs shadow-sm transition-all"
            >
              👩‍🏫 Demo Teacher
            </button>
            <button
              type="button"
              onClick={handleDemoAdmin}
              className="px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              📊 Demo Coordinator
            </button>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl border border-warmborder shadow-warm p-6 sm:p-8 space-y-6">
          {/* Role selector tab */}
          <div className="flex rounded-xl bg-cream-100 p-1 border border-warmborder">
            <button
              type="button"
              onClick={() => setRole("teacher")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                role === "teacher"
                  ? "bg-white text-indigo-950 shadow-sm"
                  : "text-indigo-600 hover:text-indigo-950"
              }`}
            >
              Primary Teacher
            </button>
            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                role === "admin"
                  ? "bg-white text-indigo-950 shadow-sm"
                  : "text-indigo-600 hover:text-indigo-950"
              }`}
            >
              District Admin
            </button>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1.5">
                Official Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@edu.gov.in"
                className="w-full min-h-[48px] px-4 rounded-xl bg-cream-100/80 border border-warmborder text-indigo-950 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[48px] px-4 rounded-xl bg-cream-100/80 border border-warmborder text-indigo-950 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm font-medium"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isLoading}
            >
              Sign In to Bhasha Setu
            </Button>
          </form>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-warmborder w-full" />
            <span className="bg-white px-3 text-xs font-semibold text-indigo-500 uppercase">Or</span>
            <div className="border-t border-warmborder w-full" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="md"
            className="w-full"
            onClick={async () => {
              await loginWithGoogle();
              navigate("/dashboard");
            }}
            leftIcon={
              <svg className="w-5 h-5 mr-1" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.16 0 9.97 0 12s.45 3.84 1.24 5.42l4.04-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
            }
          >
            Continue with Google
          </Button>
        </div>

        <div className="text-center text-sm text-indigo-700/80">
          Don't have a teacher account yet?{" "}
          <Link to="/signup" className="font-bold text-saffron-600 hover:text-saffron-700 underline">
            Register your school
          </Link>
        </div>
      </div>
    </div>
  );
};
