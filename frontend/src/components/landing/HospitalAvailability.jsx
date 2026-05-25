import { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiMapPin,
  FiStar,
  FiBriefcase,
  FiActivity,
} from "react-icons/fi";
import { FaHospital } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";


const mockHospitals = [
  {
    _id: "1",
    name: "Apollo Multispeciality",
    location: "Sector 12, Bengaluru",
    rating: 4.8,
    bedsAvailable: 24,
    totalBeds: 320,
    status: "ER Ready",
    specialties: ["Cardio", "Neuro", "Onco"],
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=500&fit=crop",
  },
  {
    _id: "2",
    name: "Fortis Heart Institute",
    location: "Bannerghatta, Bengaluru",
    rating: 4.7,
    bedsAvailable: 8,
    totalBeds: 180,
    status: "ER Ready",
    specialties: ["Cardio", "Pulmo"],
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=500&fit=crop",
  },
  {
    _id: "3",
    name: "Manipal General",
    location: "Old Airport Rd, Bengaluru",
    rating: 4.6,
    bedsAvailable: 56,
    totalBeds: 450,
    status: "ER Ready",
    specialties: ["Ortho", "Gen", "Pedia"],
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=500&fit=crop",
  },
];

const HospitalAvailability = () => {
  const [hospitals, setHospitals] = useState(mockHospitals);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Later backend connection:
    // const fetchHospitals = async () => {
    //   const res = await fetch("http://localhost:5000/api/hospitals");
    //   const data = await res.json();
    //   setHospitals(data);
    // };
    // fetchHospitals();

    setHospitals(mockHospitals);
  }, []);

  const filteredHospitals = useMemo(() => {
    return hospitals.filter((hospital) => {
      const text =
        `${hospital.name} ${hospital.location} ${hospital.specialties.join(
          " ",
        )}`.toLowerCase();

      return text.includes(search.toLowerCase());
    });
  }, [hospitals, search]);

  return (
    <section id="hospitals" className="bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-600">
              Partner Network
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
              120+ hospitals.{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Live <br className="hidden sm:block" />
                availability.
              </span>
            </h2>
          </div>

          <div className="relative w-full lg:max-w-md">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search hospital, location, specialty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border-2 border-cyan-500 bg-white px-12 py-4 text-sm font-medium text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-600 focus:shadow-lg focus:shadow-cyan-100"
            />
          </div>
        </div>

        {filteredHospitals.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="font-bold text-slate-700">No hospitals found</p>
            <p className="mt-2 text-sm text-slate-500">
              Try searching by hospital name, city, or specialty.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHospitals.map((hospital) => (
              <div
                key={hospital._id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-100/60"
              >
                <div className="relative flex h-36 items-end bg-gradient-to-br from-cyan-100 to-emerald-100 p-5">
                  {hospital.image ? (
                    <img
                      src={hospital.image}
                      alt={hospital.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <FaHospital className="text-5xl text-cyan-400" />
                  )}

                  <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-emerald-600 shadow-sm">
                    <FiStar />
                    {hospital.rating}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-extrabold text-slate-950">
                    {hospital.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-sm font-medium text-slate-500">
                    <FiMapPin />
                    {hospital.location}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {hospital.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <p className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <FiBriefcase className="text-emerald-500" />
                      <span className="text-emerald-600">
                        {hospital.bedsAvailable}
                      </span>
                      / {hospital.totalBeds} beds
                    </p>

                    <p className="flex items-center gap-1 text-xs font-extrabold text-red-500">
                      <FiActivity />
                      {hospital.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <button className="mt-10 group inline-flex items-center gap-3 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-700 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        Find the best Hospitals near you
        <FaArrowRight className="text-blue-500 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </section>
  );
};

export default HospitalAvailability;
