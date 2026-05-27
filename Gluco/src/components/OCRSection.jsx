import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const rows = [
  ["DOB", "17/04/1992"],
  ["Test", "HbA1c"],
  ["Glucose", "96 mg/dL"],
  ["Insulin", "12 µIU/mL"],
  ["BMI", "22.4"],
];

const extracted = [
  ["HbA1c", "5.4%"],
  ["Glucose", "96 mg/dL"],
  ["BMI", "22.4"],
  ["LDL", "98 mg/dL"],
];

const OCRSection = () => {
  return (
    <section id="scan-report" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-4xl bg-cyan-100/60 p-6"
        >
          <div className="rounded-3xl bg-white p-6 shadow-inner">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-4 text-xs font-black text-slate-500">
                  Patient: A. Rao
                </p>

                <div className="space-y-3">
                  {rows.map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-cyan-50 px-4 py-3 text-xs font-bold text-slate-600"
                    >
                      {label}: {value}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
                <p className="mb-4 text-xs font-black uppercase tracking-widest text-emerald-600">
                  Extracted
                </p>

                <div className="space-y-3">
                  {extracted.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between text-xs font-bold text-slate-700"
                    >
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-black uppercase tracking-widest text-blue-600">
            OCR Report Scanner
          </p>

          <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight text-slate-950">
            Drop a lab report. Get structured data in seconds.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
            Our medical-grade OCR pipeline reads HbA1c, fasting glucose, lipids,
            insulin, and more — then pre-fills your prediction so you skip the
            data entry.
          </p>

          <div className="mt-6 space-y-3">
            {[
              "Works with PDF, JPG, PNG and live camera capture",
              "Auto-detects unit systems",
              "Flags abnormal ranges and suggests next steps",
            ].map((point) => (
              <p
                key={point}
                className="flex items-center gap-3 text-sm font-bold text-slate-700"
              >
                <CheckCircle2 size={18} className="text-emerald-500" />
                {point}
              </p>
            ))}
          </div>

          <button className="mt-8 flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-black text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800">
            Try the scanner
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default OCRSection;
