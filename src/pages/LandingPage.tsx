import React from "react";
import { Link } from "react-router-dom";
import {
  Mic,
  Sparkles,
  BookOpen,
  WifiOff,
  CheckCircle2,
  Users,
  ShieldCheck,
  ArrowRight,
  Play,
  HeartHandshake,
  Award
} from "lucide-react";
import { ClassroomHeroIllustration } from "../components/illustrations/ClassroomHeroIllustration";
import { BridgeConceptIllustration } from "../components/illustrations/BridgeConceptIllustration";
import { Button } from "../components/common/Button";

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron-100 border border-saffron-300 text-saffron-800 text-xs sm:text-sm font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-saffron-600" />
              <span>Aligned with NEP 2020 Mother-Tongue Learning</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-indigo-950 tracking-tight leading-[1.15]">
              Bridge the Language Gap in Every{" "}
              <span className="text-saffron-600 underline decoration-saffron-300 decoration-wavy decoration-2">
                Primary Classroom
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-indigo-800/80 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              When teachers and young learners speak different languages, learning stalls.{" "}
              <strong>Bhasha Setu</strong> translates teacher instructions into the child's home tongue in real time — with child-friendly speech, visual flashcards, and 100% offline classroom reliability across{" "}
              <span className="font-bold text-indigo-950">Kannada, Hindi, and English</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto shadow-warm-lg hover:shadow-xl"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  Start Free Teacher Pilot
                </Button>
              </Link>

              <Link to="/demo" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  leftIcon={<Mic className="w-5 h-5 text-saffron-600" />}
                >
                  Try 60-Second Demo
                </Button>
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-indigo-700/80 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Free for Individual Teachers
              </span>
              <span className="flex items-center gap-1.5">
                <WifiOff className="w-4 h-4 text-saffron-600" /> Works Without Internet
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-600" /> Privacy-First (No Kid Accounts)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-lg">
              <div className="absolute -inset-2 bg-gradient-to-r from-saffron-300 to-indigo-300 rounded-3xl blur-xl opacity-30" />
              <div className="relative bg-white p-3 rounded-3xl border-2 border-warmborder shadow-2xl">
                <ClassroomHeroIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM & SOLUTION COMPARISON */}
      <section className="bg-cream-200/70 border-y border-warmborder py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs font-black uppercase tracking-widest text-saffron-700">
              The Classroom Reality
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-950">
              Why General Translation Apps Fail Primary Students
            </p>
            <p className="text-base text-indigo-700/80">
              Standard translation tools produce complex adult vocabulary and require constant broadband. Bhasha Setu is purpose-built for low-connectivity government schools and foundational literacy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The Problem Box */}
            <div className="bg-white rounded-3xl p-8 border-2 border-red-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
                  ✕
                </div>
                <h3 className="text-xl font-bold text-red-950">The Conventional Challenge</h3>
              </div>
              <ul className="space-y-3 text-sm text-indigo-900/80">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span><strong>Comprehension Loss:</strong> A Hindi-speaking teacher posted in Karnataka uses complex Hindi; Class 1–3 Kannada-speaking children withdraw in silence.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span><strong>Overcomplicated Output:</strong> Commercial tools translate "Please sit" into high-register Sanskritized formal Kannada that a 6-year-old cannot understand.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span><strong>Zero Connectivity Collapse:</strong> Most translation systems break when village school 4G drops.</span>
                </li>
              </ul>
            </div>

            {/* The Bhasha Setu Solution Box */}
            <div className="bg-white rounded-3xl p-8 border-2 border-emerald-300 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-emerald-950">The Bhasha Setu Bridge</h3>
              </div>
              <ul className="space-y-3 text-sm text-indigo-900/80">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Child-Friendly Pedagogy:</strong> Output vocabulary is specifically calibrated to Classes 1–5 comprehension and foundational conversational idioms.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Simultaneous Dual-Display:</strong> Teacher and student can visually compare native scripts and phonetics side by side.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Offline Resilience:</strong> Built as a PWA caching 24+ core lesson sets and 50 recent translation memories in local IndexedDB.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <BridgeConceptIllustration className="w-full max-w-md h-auto" />
          </div>
        </div>
      </section>

      {/* 3. CORE PEDAGOGY USP PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-black uppercase tracking-widest text-saffron-700">
            Pedagogical Features
          </h2>
          <p className="text-3xl font-extrabold text-indigo-950">
            Designed for 5–10 Year Olds & Their Teachers
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-warmborder shadow-warm hover:border-saffron-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-saffron-100 text-saffron-700 flex items-center justify-center mb-5">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-indigo-950 mb-2">Real-Time Speech-to-Speech</h3>
            <p className="text-sm text-indigo-700/80 leading-relaxed">
              Teacher speaks in Hindi or English; Bhasha Setu automatically speaks aloud in natural Kannada with accurate regional cadence, instantly comforting young learners.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-warmborder shadow-warm hover:border-saffron-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-5">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-indigo-950 mb-2">Ready Classroom Vocabulary</h3>
            <p className="text-sm text-indigo-700/80 leading-relaxed">
              Includes pre-built modules for Numbers, Morning Greetings, Classroom Rules, and Daily Objects mapped across Kannada, Hindi, and English.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-warmborder shadow-warm hover:border-saffron-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
              <WifiOff className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-indigo-950 mb-2">Offline PWA Architecture</h3>
            <p className="text-sm text-indigo-700/80 leading-relaxed">
              Caches the entire app shell and classroom library. Service workers guarantee that power outages and dead zones never interrupt a teacher's lesson.
            </p>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT DEMO VIDEO PLACEHOLDER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-950 rounded-3xl p-6 sm:p-10 text-white shadow-2xl overflow-hidden relative border-4 border-indigo-900">
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <span className="text-xs font-bold text-saffron-400 uppercase tracking-widest">
              Classroom in Action
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              See How Bhasha Setu Unlocks Comprehension
            </h3>
            <p className="text-sm text-indigo-200">
              Watch a 90-second demonstration of a Class 2 bilingual lesson in Malleshwaram, Bengaluru.
            </p>
          </div>

          <div className="relative rounded-2xl bg-indigo-900/80 border-2 border-indigo-700 aspect-video flex flex-col items-center justify-center group overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center opacity-40" />
            <Link
              to="/demo"
              className="relative z-10 w-20 h-20 rounded-full bg-saffron-500 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform cursor-pointer"
              aria-label="Launch interactive demo trial"
            >
              <Play className="w-8 h-8 fill-current ml-1" />
            </Link>
            <p className="relative z-10 text-xs sm:text-sm font-bold text-saffron-200 mt-4 tracking-wide">
              Click to launch interactive classroom demo
            </p>
          </div>
        </div>
      </section>

      {/* 5. TEACHER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-black uppercase tracking-widest text-saffron-700">
            Field Teacher Feedback
          </h2>
          <p className="text-3xl font-extrabold text-indigo-950">
            Loved by Primary Educators in Government Schools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-warmborder shadow-warm flex flex-col justify-between">
            <p className="text-indigo-900/90 text-sm leading-relaxed italic mb-6">
              "I was transferred from Uttar Pradesh to a government school in Bengaluru North. I did not know a single word of Kannada. With Bhasha Setu, I can give daily instructions and teach numbers without my Class 1 students feeling frightened."
            </p>
            <div className="border-t border-warmborder pt-4">
              <h4 className="font-bold text-indigo-950 text-sm">Shri Ramesh Sharma</h4>
              <p className="text-xs text-indigo-600">Primary Teacher, Bengaluru North Cluster</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-warmborder shadow-warm flex flex-col justify-between">
            <p className="text-indigo-900/90 text-sm leading-relaxed italic mb-6">
              "The Flashcard Mode on our classroom tablet is wonderful. Children can see the picture, see their mother tongue, and hear the clear audio pronunciation again and again during group reading."
            </p>
            <div className="border-t border-warmborder pt-4">
              <h4 className="font-bold text-indigo-950 text-sm">Smt. Ananya Rao</h4>
              <p className="text-xs text-indigo-600">Head Teacher, Malleshwaram Primary</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-warmborder shadow-warm flex flex-col justify-between">
            <p className="text-indigo-900/90 text-sm leading-relaxed italic mb-6">
              "The offline support is the most critical feature. In rural schools where cellular networks fluctuate, the app never crashes. The 50 cached classroom phrases are always ready."
            </p>
            <div className="border-t border-warmborder pt-4">
              <h4 className="font-bold text-indigo-950 text-sm">Smt. Geetha K.</h4>
              <p className="text-xs text-indigo-600">Cluster Resource Person, Mysuru</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTITUTIONAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-3xl p-8 sm:p-14 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <span className="text-xs font-bold text-saffron-400 uppercase tracking-wider">
              For BEOs, DIETs & State Education Departments
            </span>
            <h3 className="text-3xl sm:text-4xl font-black">
              Ready to Bridge Languages Across Your District?
            </h3>
            <p className="text-indigo-200 text-sm sm:text-base">
              Get institutional deployment packages with centralized school reporting, DIET training modules, and district-wide usage analytics.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/pricing">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Request District Demo
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10">
                Teacher Signup
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
