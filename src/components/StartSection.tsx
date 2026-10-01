import { HlsVideo } from "./HlsVideo";

export const StartSection = () => {
  return (
    <section id="process" className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden py-24 scroll-mt-24">
      {/* Background Video */}
      <HlsVideo
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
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
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-brand-light font-body mb-6 border border-brand/20 shadow-[0_0_15px_rgba(255,59,0,0.1)]">
          How It Works
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic tracking-tight leading-[0.9] text-white mb-6">
          You dream it. We ship it.
        </h2>
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-lg mb-10">
          Share your vision. Our team handles the rest—wireframes, design, code, launch. All in days, not quarters.
        </p>
        <a
          href="https://wa.me/918593826375"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand hover:bg-brand-hover text-white rounded-full px-8 py-3 text-sm font-medium shadow-[0_0_25px_rgba(255,59,0,0.35)] hover:shadow-[0_0_35px_rgba(255,59,0,0.6)] transition-all duration-300"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
};
