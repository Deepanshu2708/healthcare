import { motion } from "framer-motion";

const stats = [
  { value: "240,000+", label: "Risk assessments" },
  { value: "38,000+", label: "Reports scanned" },
  { value: "1,200+", label: "Clinicians onboard" },
  { value: "97%", label: "Prediction precision" },
];

const Stats = () => {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card mx-auto grid max-w-7xl gap-6 rounded-3xl px-8 py-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((item) => (
          <div key={item.label}>
            <h3 className="text-3xl font-black text-blue-600">{item.value}</h3>
            <p className="mt-1 text-xs font-bold text-slate-500">
              {item.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Stats;
