import { motion } from "framer-motion";
import { Brain, FileText, Target } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "1 · Add your health data",
    text: "Scan a report, sync a wearable, or enter values manually in under a minute.",
  },
  {
    icon: Brain,
    title: "2 · AI analyzes everything",
    text: "Our models cross-reference your vitals, lifestyle, and history to score diabetes risk.",
  },
  {
    icon: Target,
    title: "3 · Get a clear action plan",
    text: "Personalized diet, exercise, monitoring cadence, and when to see a doctor.",
  },
];

const HowItWorks = () => {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs font-black uppercase tracking-widest text-cyan-600">
            How it works
          </p>
          <h2 className="mt-3 text-4xl font-black text-slate-950">
            From data to decision in three steps
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-3xl p-8"
              >
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-600 text-white shadow-lg shadow-cyan-200">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-black text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
