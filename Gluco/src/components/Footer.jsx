import { MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-10 border-t border-cyan-100 bg-white/40 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs font-semibold text-slate-500 sm:flex-row">
        <p>
          © 2026 GlucoVerse AI. Your AI-powered diabetes prevention universe.
        </p>

        <div className="flex gap-5">
          <a href="#" className="hover:text-blue-700">
            Privacy
          </a>
          <a href="#" className="hover:text-blue-700">
            Terms
          </a>
          <a href="#" className="hover:text-blue-700">
            Contact
          </a>
        </div>
      </div>

      <button className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-white shadow-2xl shadow-blue-300">
        <MessageCircle size={22} />
      </button>
    </footer>
  );
};

export default Footer;
