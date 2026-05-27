import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { UploadCloud, FileCheck2 } from "lucide-react";

const ScanReport = () => {
  const [file, setFile] = useState(null);

  return (
    <main className="min-h-screen bg-[#ecfbff]">
      <Navbar />

      <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-black text-slate-950">
            Scan Medical Report
          </h1>
          <p className="mt-4 text-sm text-slate-600">
            Upload PDF, JPG, or PNG report. This page is ready for OCR backend
            integration.
          </p>

          <div className="glass-card mt-8 rounded-3xl p-8">
            <label className="flex min-h-65 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-blue-200 bg-blue-50/50 text-center">
              <UploadCloud size={50} className="text-blue-600" />
              <p className="mt-4 text-lg font-black text-slate-900">
                Upload your report
              </p>
              <p className="mt-2 text-sm text-slate-500">
                PDF, JPG, PNG supported
              </p>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>

            {file && (
              <div className="mt-8 rounded-3xl bg-white p-6">
                <div className="flex items-center gap-3">
                  <FileCheck2 className="text-emerald-500" />
                  <div>
                    <h3 className="font-black text-slate-950">{file.name}</h3>
                    <p className="text-xs font-semibold text-slate-500">
                      File selected successfully
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    ["HbA1c", "5.4%"],
                    ["Glucose", "96 mg/dL"],
                    ["BMI", "22.4"],
                    ["LDL", "98 mg/dL"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-cyan-50 px-5 py-4"
                    >
                      <p className="text-xs font-bold text-slate-500">
                        {label}
                      </p>
                      <h4 className="mt-1 text-xl font-black text-slate-950">
                        {value}
                      </h4>
                    </div>
                  ))}
                </div>

                <button className="mt-6 rounded-full bg-blue-700 px-6 py-3 text-sm font-black text-white">
                  Send to Prediction
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ScanReport;
