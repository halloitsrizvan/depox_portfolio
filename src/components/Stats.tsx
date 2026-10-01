import { HlsVideo } from "./HlsVideo";

const stats = [
  { value: "20+", label: "Sites launched" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3.2x", label: "More conversions" },
  { value: "5 days", label: "Average delivery" },
];
 
export const Stats = () => {
  return (
    <section className="relative w-full py-24 flex items-center justify-center overflow-hidden">
      <HlsVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 grayscale"
      />

      {/* Gradients */}
      <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-[#080808] to-transparent z-0" />
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-[#080808] to-transparent z-0" />

      <div className="relative z-10 w-full max-w-6xl px-4">
        <div className="liquid-glass rounded-3xl p-12 md:p-16 border border-white/10 shadow-[0_0_50px_rgba(255,59,0,0.08)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-2 group">
                <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight group-hover:text-brand-light transition-colors duration-300">
                  {stat.value}
                </span>
                <span className="text-white/60 font-body font-light text-xs md:text-sm uppercase tracking-wider group-hover:text-white/90 transition-colors duration-300">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
