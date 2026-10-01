import { ArrowUpRight } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6 sm:px-8 lg:px-16 py-3 flex items-center justify-between">
      <a href="#home" className="flex items-center gap-2.5 group">
        <img
          src="/images/logo-no_bg.png"
          alt="depox studio"
          className="h-9 w-9 object-contain drop-shadow-[0_0_12px_rgba(255,59,0,0.4)] transition-transform duration-300 group-hover:scale-105"
        />
        <span className="text-white text-xl font-heading italic tracking-tight group-hover:text-brand-light transition-colors">
          depox studio
        </span>
      </a>

      <div className="hidden md:flex items-center liquid-glass rounded-full px-2 py-1 gap-1">
        {["Home", "Process", "Services", "Work", "Pricing"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="px-3.5 py-1.5 text-sm font-medium text-white/80 font-body hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
          >
            {link}
          </a>
        ))}
      </div>

      <a
        href="https://wa.me/918593826375"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-brand hover:bg-brand-hover text-white rounded-full px-4 py-2 text-sm font-medium flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,59,0,0.35)] hover:shadow-[0_0_25px_rgba(255,59,0,0.6)] transition-all duration-300 group"
      >
        <span>Contact Us</span>
        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>
    </nav>
  );
};
