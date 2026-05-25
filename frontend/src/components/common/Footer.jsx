import {
  FiBell,
  FiTwitter,
  FiLinkedin,
  FiGithub,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { HeartPulse } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Services", path: "/#services" },
    { label: "Doctors", path: "/#doctors" },
    { label: "Hospitals", path: "/#hospitals" },
    { label: "Reports", path: "/reports" },
  ],
  Company: [
    { label: "About", path: "/#about" },
    { label: "Careers", path: "/careers" },
    { label: "Press", path: "/press" },
    { label: "Contact", path: "/#contact" },
  ],
  Legal: [
    { label: "Privacy", path: "/privacy" },
    { label: "Terms", path: "/terms" },
    { label: "HIPAA", path: "/hipaa" },
    { label: "Security", path: "/security" },
  ],
};

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">
                <HeartPulse size={22} />
              </div>

              <div>
                <h1 className="text-xl font-bold text-slate-900">Aapkaध्यान</h1>
                <p className="text-xs text-slate-500">Smart Healthcare</p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              The complete healthcare ecosystem connecting patients, doctors and
              hospitals — securely and instantly.
            </p>

            <a
              href="/#emergency"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition-all duration-300 hover:-translate-y-1 hover:bg-red-100 hover:shadow-lg"
            >
              <FiBell />
              Emergency SOS
              <FiArrowRight />
            </a>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-base font-extrabold text-slate-950">
                {title}
              </h3>

              <ul className="mt-5 space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.path.includes("#") ? (
                      <a
                        href={link.path}
                        className="text-sm font-medium text-slate-600 transition-colors duration-300 hover:text-cyan-600"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className="text-sm font-medium text-slate-600 transition-colors duration-300 hover:text-cyan-600"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-sm font-medium text-slate-500">
            © 2026 Aapkaध्यान Health Technologies. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-600 hover:shadow-md"
            >
              <FiTwitter />
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-600 hover:shadow-md"
            >
              <FiLinkedin />
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-600 hover:shadow-md"
            >
              <FiGithub />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
