import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  FileScan,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="relative px-4 pb-12 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
            <Bot size={14} />
            AI-powered diabetes intelligence
          </div>

          <h1 className="max-w-2xl text-5xl font-black leading-[1.03] tracking-tight text-slate-950 md:text-6xl">
            Predict. Prevent. <span className="text-blue-600">Personalize</span>{" "}
            your diabetes health.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
            GlucoVerse uses AI, OCR, health analytics, and wearable data to help
            users detect diabetes risk early and manage their health smarter —
            together with their doctor.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800">
              <Activity size={17} />
              Check My Risk
            </button>

            <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:text-blue-700">
              <FileScan size={17} />
              Scan Report
            </button>
          </div>

          <div className="mt-7 flex flex-wrap gap-5 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-blue-600" />
              HIPAA aligned
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={14} className="text-blue-600" />
              Used by 12,000+ clinicians
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={14} className="text-blue-600" />
              96% retention
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-140"
        >
          <div className="glass-card relative min-h-120 rounded-4xl p-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Patient Overview
                </p>
                <h3 className="mt-1 text-lg font-black text-slate-900">
                  Good morning, Aarav
                </h3>
              </div>

              <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-black text-emerald-600">
                Low Risk
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-blue-700 p-5 text-white shadow-xl shadow-blue-200">
                <p className="text-xs opacity-80">BMI</p>
                <h4 className="mt-2 text-3xl font-black">22.4</h4>
                <div className="mt-5 h-2 rounded-full bg-white/20">
                  <div className="h-2 w-[86%] rounded-full bg-emerald-300" />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-5">
                <p className="text-xs font-bold text-slate-500">
                  Glucose fasting
                </p>
                <h4 className="mt-2 text-3xl font-black text-slate-900">
                  96
                  <span className="text-sm font-bold text-slate-400">
                    {" "}
                    mg/dL
                  </span>
                </h4>
                <p className="mt-2 text-xs font-bold text-emerald-500">
                  Within range
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5">
              <p className="text-xs font-bold text-slate-500">
                Glucose trend · 12 days
              </p>
              <svg viewBox="0 0 420 120" className="mt-4 h-28 w-full">
                <path
                  d="M0,75 C45,50 70,60 105,55 C145,48 155,78 195,58 C240,42 270,64 310,57 C345,50 365,73 420,62"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M0,75 C45,50 70,60 105,55 C145,48 155,78 195,58 C240,42 270,64 310,57 C345,50 365,73 420,62 L420,120 L0,120 Z"
                  fill="#dbeafe"
                />
              </svg>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
              <CheckCircle2 size={17} />
              AI insight: Your trend is improving.
            </div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-5 top-28 rounded-2xl bg-white px-5 py-4 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-cyan-100 p-2 text-cyan-600">
                  <Activity size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400">BMI</p>
                  <p className="text-lg font-black text-slate-900">22.4</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -right-6 top-48 rounded-2xl bg-white px-5 py-4 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-red-100 p-2 text-red-500">
                  <HeartPulse size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400">
                    Wearable sync
                  </p>
                  <p className="text-lg font-black text-slate-900">72 bpm</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-3 left-10 rounded-2xl bg-white px-5 py-4 shadow-2xl"
            >
              <p className="text-xs font-bold text-slate-400">Risk Score</p>
              <p className="text-lg font-black text-slate-900">8% · Low</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
