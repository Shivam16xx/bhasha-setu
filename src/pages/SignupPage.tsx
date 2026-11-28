import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/common/Button";
import { UserPlus, Sparkles } from "lucide-react";

export const SignupPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"teacher" | "admin">("teacher");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please complete all registration fields");
      return;
    }

    try {
      setIsLoading(true);
      await signup(email, name, role);
      // Directs to Onboarding Flow A Step 3
      navigate("/onboarding");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-saffron-500 text-white flex items-center justify-center mx-auto shadow-warm">
            <UserPlus className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-black text-indigo-950">Create Teacher Account</h2>
          <p className="text-sm text-indigo-700/80">
            Join the NEP 2020 multilingual classroom initiative
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-warmborder shadow-warm p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Smt. Ananya Rao"
                className="w-full min-h-[48px] px-4 rounded-xl bg-cream-100/80 border border-warmborder text-indigo-950 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1.5">
                Official Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ananya.rao@edu.gov.in"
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
                placeholder="Minimum 6 characters"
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
              Continue to School Setup →
            </Button>
          </form>
        </div>

        <div className="text-center text-sm text-indigo-700/80">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-saffron-600 hover:text-saffron-700 underline">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};
