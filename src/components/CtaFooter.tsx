import { HlsVideo } from "./HlsVideo";

export const CtaFooter = () => {
  return (
    <footer className="relative w-full overflow-hidden">
      <div className="relative w-full min-h-[800px] flex flex-col items-center justify-center pt-24 pb-12">
        {/* Background Video */}
        <HlsVideo
          src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Gradients */}
        <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-black to-transparent z-0" />
        <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-black to-transparent z-0" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.85] mb-8">
            Your next website <br /> starts here.
          </h2>
          <p className="text-white/60 font-body font-light text-sm md:text-base max-w-md mb-10">
            Let's build a digital presence that truly represents your brand. Book a free strategy call to see how we can help you grow.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/918593826375"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-strong rounded-full px-8 py-3 text-sm font-medium hover:bg-white/5 transition-colors"
            >
              Contact Us
            </a>
            <a 
              href="#pricing"
              className="bg-white text-black rounded-full px-8 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
            >
              View Pricing
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="relative z-10 mt-auto w-full max-w-7xl mx-auto px-8 lg:px-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-xs font-body">
            © 2026 depox studio. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/40 text-xs font-body hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
