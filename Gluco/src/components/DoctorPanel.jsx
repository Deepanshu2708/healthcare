import { motion } from "framer-motion";

const patients = [
  {
    name: "Priya Menon",
    note: "HbA1c rising · schedule follow-up",
    value: "182 mg/dL",
    risk: "High Risk",
    color: "red",
  },
  {
    name: "Daniel Park",
    note: "Lifestyle plan in progress",
    value: "138 mg/dL",
    risk: "Moderate Risk",
    color: "amber",
  },
  {
    name: "Aarav Rao",
    note: "Stable · routine in 6 months",
    value: "96 mg/dL",
    risk: "Low Risk",
    color: "emerald",
  },
];

const DoctorPanel = () => {
  return (
    <section id="doctors" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-black uppercase tracking-widest text-cyan-600">
          For clinicians
        </p>

        <h2 className="mt-3 max-w-2xl text-4xl font-black text-slate-950">
          A second pair of eyes for every doctor
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
          Doctor and admin panels surface high-risk cases, glucose trends,
          abnormal alerts, and follow-up reminders.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card mt-10 overflow-hidden rounded-3xl"
        >
          <div className="grid gap-6 border-b border-slate-100 p-8 md:grid-cols-3">
            {[
              ["High-risk queue", "12", "Patients flagged today"],
              ["Open reviews", "38", "Awaiting clinical notes"],
              ["Reports scanned", "184", "Past 24 hours"],
            ].map(([label, value, text]) => (
              <div key={label}>
                <p className="text-xs font-bold text-slate-500">{label}</p>
                <h3 className="mt-2 text-3xl font-black text-slate-950">
                  {value}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{text}</p>
              </div>
            ))}
          </div>

          <div className="divide-y divide-slate-100">
            {patients.map((patient) => (
              <div
                key={patient.name}
                className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-600 text-xs font-black text-white">
                    {patient.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>

                  <div>
                    <h4 className="font-black text-slate-950">
                      {patient.name}
                    </h4>
                    <p className="text-xs font-medium text-slate-500">
                      {patient.note}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <p className="text-sm font-bold text-slate-500">
                    {patient.value}
                  </p>

                  <span
                    className={`rounded-full px-4 py-2 text-xs font-black ${
                      patient.color === "red"
                        ? "bg-red-50 text-red-500"
                        : patient.color === "amber"
                          ? "bg-amber-50 text-amber-500"
                          : "bg-emerald-50 text-emerald-500"
                    }`}
                  >
                    {patient.risk}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DoctorPanel;
