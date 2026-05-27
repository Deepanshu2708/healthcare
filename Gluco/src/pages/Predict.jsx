import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Predict = () => {
  const [form, setForm] = useState({
    glucose: "",
    bmi: "",
    age: "",
    insulin: "",
  });

  const [result, setResult] = useState(null);

  const handlePredict = (e) => {
    e.preventDefault();

    const glucose = Number(form.glucose);
    const bmi = Number(form.bmi);
    const age = Number(form.age);
    const insulin = Number(form.insulin);

    let score = 5;

    if (glucose > 125) score += 35;
    else if (glucose > 100) score += 18;

    if (bmi > 30) score += 25;
    else if (bmi > 25) score += 12;

    if (age > 45) score += 15;
    if (insulin > 20) score += 10;

    score = Math.min(score, 95);

    setResult({
      score,
      level:
        score > 60 ? "High Risk" : score > 30 ? "Moderate Risk" : "Low Risk",
    });
  };

  return (
    <main className="min-h-screen bg-[#ecfbff]">
      <Navbar />

      <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-black text-slate-950">
              AI Risk Prediction
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Enter basic health values and get an instant demo risk score.
            </p>

            <form
              onSubmit={handlePredict}
              className="glass-card mt-8 rounded-3xl p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  ["glucose", "Fasting Glucose"],
                  ["bmi", "BMI"],
                  ["age", "Age"],
                  ["insulin", "Insulin"],
                ].map(([name, label]) => (
                  <div key={name}>
                    <label className="text-xs font-bold text-slate-500">
                      {label}
                    </label>
                    <input
                      type="number"
                      required
                      value={form[name]}
                      onChange={(e) =>
                        setForm({ ...form, [name]: e.target.value })
                      }
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>

              <button className="mt-6 w-full rounded-full bg-blue-700 px-6 py-3 text-sm font-black text-white shadow-xl shadow-blue-200">
                Predict Risk
              </button>
            </form>
          </div>

          <div className="glass-card flex min-h-105 items-center justify-center rounded-3xl p-8">
            {result ? (
              <div className="text-center">
                <p className="text-xs font-black uppercase tracking-widest text-blue-600">
                  Prediction Result
                </p>
                <h2 className="mt-4 text-7xl font-black text-slate-950">
                  {result.score}%
                </h2>
                <p
                  className={`mt-4 text-xl font-black ${
                    result.level === "High Risk"
                      ? "text-red-500"
                      : result.level === "Moderate Risk"
                        ? "text-amber-500"
                        : "text-emerald-500"
                  }`}
                >
                  {result.level}
                </p>
                <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-slate-600">
                  This is a frontend demo result. Real prediction will come from
                  your backend ML model/API.
                </p>
              </div>
            ) : (
              <p className="text-center text-sm font-semibold text-slate-500">
                Fill the form to generate risk prediction.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Predict;
