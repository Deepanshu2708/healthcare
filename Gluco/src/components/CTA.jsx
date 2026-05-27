import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="blue-gradient mx-auto max-w-7xl overflow-hidden rounded-4xl px-8 py-16 shadow-2xl shadow-cyan-200 md:px-16"
      >
        <h2 className="max-w-2xl text-4xl font-black leading-tight text-white md:text-5xl">
          Start your prevention journey today.
        </h2>

        <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-blue-50">
          Free for individuals. Get your first AI risk assessment in under 60
          seconds.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-blue-700 transition hover:-translate-y-1">
            Check My Risk
            <ArrowRight size={17} />
          </button>

          <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-white/10">
            View live dashboard
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;