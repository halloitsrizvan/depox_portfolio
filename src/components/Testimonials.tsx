const testimonials = [
  {
    quote: "A complete rebuild in five days. The result outperformed everything we'd spent months building before.",
    name: "Sameer",
    role: "CEO, Sales Edappal",
  }, 
  {
    quote: "Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.",
    name: "Robinh R",
    role: "Founder, ROB Architects & Design Studio",
  },
  {
    quote: "They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.",
    name: "Hibathulla",
    role: "Founder, Brightpath Eduvora",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-brand-light font-body mb-6 border border-brand/20 shadow-[0_0_15px_rgba(255,59,0,0.1)]">
          What They Say
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          Don't take our word for it.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="liquid-glass rounded-2xl p-8 flex flex-col justify-between space-y-8 hover:border-brand/30 transition-all duration-300 group"
          >
            <p className="text-white/80 font-body font-light text-sm italic leading-relaxed group-hover:text-white transition-colors">
              "{t.quote}"
            </p>
            <div>
              <div className="text-white font-body font-medium text-sm group-hover:text-brand-light transition-colors">
                {t.name}
              </div>
              <div className="text-white/50 font-body font-light text-xs">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
