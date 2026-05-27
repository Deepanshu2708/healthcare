import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Activity, HeartPulse, Droplets, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const cards = [
    { icon: Activity, title: "Risk Score", value: "8%", text: "Low risk" },
    { icon: Droplets, title: "Glucose", value: "96", text: "mg/dL normal" },
    { icon: HeartPulse, title: "Heart Rate", value: "72", text: "bpm stable" },
    { icon: TrendingUp, title: "Progress", value: "92%", text: "improving" },
  ];

  return (
    <main className="min-h-screen bg-[#ecfbff]">
      <Navbar />

      <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl font-black text-slate-950">
            Patient Dashboard
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Your real-time diabetes prevention overview.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="glass-card rounded-3xl p-6">
                  <Icon className="text-blue-600" />
                  <p className="mt-5 text-xs font-bold text-slate-500">
                    {card.title}
                  </p>
                  <h2 className="mt-2 text-3xl font-black text-slate-950">
                    {card.value}
                  </h2>
                  <p className="mt-1 text-xs font-bold text-emerald-500">
                    {card.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="glass-card mt-8 rounded-3xl p-8">
            <h2 className="text-xl font-black text-slate-950">Glucose Trend</h2>

            <svg viewBox="0 0 800 220" className="mt-6 h-64 w-full">
              <path
                d="M0,140 C100,80 160,130 240,100 C330,60 390,150 500,95 C590,55 650,120 800,80"
                fill="none"
                stroke="#2563eb"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M0,140 C100,80 160,130 240,100 C330,60 390,150 500,95 C590,55 650,120 800,80 L800,220 L0,220 Z"
                fill="#dbeafe"
              />
            </svg>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Dashboard;
