import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/common/Button";
import { Home, ArrowLeft } from "lucide-react";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-24 h-24 rounded-full bg-saffron-100 text-saffron-600 flex items-center justify-center mx-auto text-4xl font-black shadow-warm border-2 border-saffron-300">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-indigo-950">Lost in Translation?</h1>
          <p className="text-sm text-indigo-700/80 leading-relaxed">
            The page you requested could not be found. Let's get you back to the classroom bridge.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/dashboard">
            <Button variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
