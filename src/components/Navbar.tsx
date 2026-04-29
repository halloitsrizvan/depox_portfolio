import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3 flex items-center justify-between">
      <div className="flex items-center">
        <img src="/logo-icon.png" alt="Logo" className="h-12 w-12 object-contain" />
      </div>

      <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1">
        {["Home", "Services", "Work", "Process", "Pricing"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="px-3 py-2 text-sm font-medium text-foreground/90 font-body hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      <button className="bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium flex items-center gap-1 hover:bg-white/90 transition-colors">
        Get Started
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
