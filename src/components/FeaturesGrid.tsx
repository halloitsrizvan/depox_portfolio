import { motion } from "motion/react";
import { Code, Share2, Briefcase, ShoppingBag, PenTool } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Web Design",
    description: "Creating stunning, user-centric interfaces that are both visually beautiful and intuitively easy to navigate. ",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "High-performance websites built with the latest technologies for speed, security, and scalability.",
  },
  {
    icon: Share2,
    title: "Social Media Posters",
    description: "Eye-catching, scroll-stopping visual creatives designed to captivate your audience and boost engagement across platforms.",
  },
  {
    icon: Briefcase,
    title: "Portfolio",
    description: "Captivating digital showcases that highlight your professional journey and achievements.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    description: "Conversion-optimized online stores designed to turn visitors into loyal customers.",
  },
  {
    icon: PenTool,
    title: "Branding & Graphics",
    description: "Distinct visual identities that communicate your brand's story across every platform.",
  },
];

export const FeaturesGrid = () => {
  return (
    <section id="services" className="py-24 px-8 lg:px-16 max-w-7xl mx-auto scroll-mt-24">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-brand-light font-body mb-6 border border-brand/20 shadow-[0_0_15px_rgba(255,59,0,0.1)]">
          Why Us
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          The difference is everything.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="liquid-glass rounded-2xl p-8 flex flex-col items-start space-y-6 group cursor-default transition-all duration-300 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(255,59,0,0.1)]"
          >
            <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-brand group-hover:shadow-[0_0_20px_rgba(255,59,0,0.5)]">
              <feature.icon className="w-6 h-6 text-brand-light group-hover:text-white transition-colors" />
            </div>
            <div className="space-y-3">
              <h4 className="text-2xl font-heading italic text-white group-hover:text-brand-light group-hover:translate-x-1 transition-all duration-300">
                {feature.title}
              </h4>
              <p className="text-white/60 font-body font-light text-base leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                {feature.description}
              </p>
            </div>
            
            {/* Subtle bottom accent line in brand fiery gradient */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-transparent via-brand to-transparent transition-all duration-500 group-hover:w-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
