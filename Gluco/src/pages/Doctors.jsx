import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CalendarCheck, Star } from "lucide-react";

const doctors = [
  {
    name: "Dr. Ananya Sharma",
    role: "Diabetologist",
    exp: "12 years experience",
    rating: "4.9",
  },
  {
    name: "Dr. Raj Mehta",
    role: "Endocrinologist",
    exp: "9 years experience",
    rating: "4.8",
  },
  {
    name: "Dr. Priya Nair",
    role: "Nutrition Specialist",
    exp: "7 years experience",
    rating: "4.7",
  },
];

const Doctors = () => {
  return (
    <main className="min-h-screen bg-[#ecfbff]">
      <Navbar />

      <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl font-black text-slate-950">
            Diabetes Specialists
          </h1>
          <p className="mt-4 text-sm text-slate-600">
            Connect with doctors and health experts for preventive care.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {doctors.map((doctor) => (
              <div key={doctor.name} className="glass-card rounded-3xl p-7">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-700 text-xl font-black text-white">
                  {doctor.name
                    .split(" ")
                    .slice(1)
                    .map((n) => n[0])
                    .join("")}
                </div>

                <h2 className="mt-6 text-xl font-black text-slate-950">
                  {doctor.name}
                </h2>
                <p className="mt-1 text-sm font-bold text-blue-600">
                  {doctor.role}
                </p>
                <p className="mt-2 text-sm text-slate-500">{doctor.exp}</p>

                <div className="mt-5 flex items-center gap-2 text-sm font-black text-amber-500">
                  <Star size={17} fill="currentColor" />
                  {doctor.rating}
                </div>

                <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-200">
                  <CalendarCheck size={17} />
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Doctors;
