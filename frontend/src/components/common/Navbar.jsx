import { Link, NavLink } from "react-router-dom";
import { Menu, X, HeartPulse } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/#services" },
    { name: "Doctors", path: "/doctors" },
    { name: "Hospitals", path: "/hospitals" },
    { name: "Emergency SOS", path: "/emergency-sos" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/20 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">
            <HeartPulse size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">Aapkaध्यान</h1>
            <p className="text-xs text-slate-500">Smart Healthcare</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.path.startsWith("/#") ? (
              <a
                key={link.name}
                href={link.path}
                className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
              >
                {link.name}
              </Link>
            ),
          )}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <select className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none">
            <option value="Ln">Lang</option>
            <option>English</option>
            <option>हिंदी</option>
          </select>

          <NavLink
            to="/login"
            className="rounded-full px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
          >
            Get Started
          </NavLink>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl bg-slate-100 p-2 lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) =>
              link.path.startsWith("/#") ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-slate-700"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-slate-700"
                >
                  {link.name}
                </Link>
              ),
            )}

            <select className="rounded-xl border border-slate-200 px-3 py-2 text-sm">
              <option>English</option>
              <option>हिंदी</option>
            </select>

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-slate-100 px-4 py-3 text-center font-semibold text-slate-700"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
