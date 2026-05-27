import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  FileScan,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Risk Prediction",
    text: "ML models analyze glucose, BMI, insulin, and lifestyle to estimate diabetes risk with confidence scoring.",
  },
  {
    icon: FileScan,
    title: "OCR Report Scanning",
    text: "Snap or upload medical reports. We extract HbA1c, glucose, lipids, and auto-fill your prediction.",
  },
  {
    icon: HeartPulse,
    title: "Wearable Integration",
    text: "Connect smartwatches, glucose monitors, and fitness trackers for continuous real-time signals.",
  },
  {
    icon: Activity,
    title: "Explainable Insights",
    text: "Every prediction is paired with SHAP-based factor breakdowns so you understand the why.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Collaboration",
    text: "Share dashboards with clinicians. Doctors can review trends, add notes, and recommend follow-ups.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    text: "HIPAA-aligned encryption, regional data residency, and zero third-party ad tracking.",
  },
];

const Features = () => {
  return (
    <section id="features" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-black uppercase tracking-widest text-cyan-600">
            Platform
          </p>

          <h2 className="mt-3 max-w-2xl text-4xl font-black leading-tight text-slate-950">
            Everything you need to stay ahead of diabetes
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            From the first reading to long-term prevention, GlucoVerse keeps
            your health team in sync.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-3xl p-7 transition"
              >
                <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Icon size={20} />
                </div>

                <h3 className="text-lg font-black text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
