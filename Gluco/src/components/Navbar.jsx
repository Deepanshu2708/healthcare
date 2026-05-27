import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Predict", path: "/predict" },
    { name: "Scan Report", path: "/scan-report" },
    { name: "Doctors", path: "/doctors" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-3">
      <nav className="glass-card mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100 text-cyan-600">
            <Activity size={19} />
          </div>
          <div>
            <h1 className="text-sm font-black leading-none text-slate-900">
              GlucoVerse AI
            </h1>
            <p className="text-[10px] font-medium text-slate-500">
              Diabetes prevention universe
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "bg-blue-100 text-blue-700"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/predict"
          className="hidden rounded-full bg-blue-700 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-800 md:block"
        >
          Check My Risk
        </Link>

        <button onClick={() => setOpen(!open)} className="md:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="glass-card mx-auto mt-3 max-w-7xl rounded-3xl p-4 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50"
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
