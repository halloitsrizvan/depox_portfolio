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
        <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-[#080808] to-transparent z-0" />
        <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-[#080808] to-transparent z-0" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-16 h-16 mb-6 rounded-2xl liquid-glass flex items-center justify-center border border-brand/30 shadow-[0_0_30px_rgba(255,59,0,0.2)]">
            <img src="/images/logo-no_bg.png" alt="depox studio" className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(255,59,0,0.5)]" />
          </div>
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
              className="bg-brand hover:bg-brand-hover text-white rounded-full px-8 py-3.5 text-sm font-medium shadow-[0_0_25px_rgba(255,59,0,0.35)] hover:shadow-[0_0_35px_rgba(255,59,0,0.6)] transition-all duration-300"
            >
              Contact Us
            </a>
            <a 
              href="#pricing"
              className="liquid-glass-strong rounded-full px-8 py-3.5 text-sm font-medium text-white hover:border-brand/40 hover:text-white transition-all duration-300"
            >
              View Pricing
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="relative z-10 mt-auto w-full max-w-7xl mx-auto px-8 lg:px-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/images/logo-no_bg.png" alt="Logo" className="h-6 w-6 object-contain" />
            <span className="text-white/80 text-sm font-heading italic">depox studio</span>
            <span className="text-white/40 text-xs font-body ml-2">© 2026. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/40 text-xs font-body hover:text-brand-light transition-colors"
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
