import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "BrightPath",
    subtitle: "Intelligence for Education.",
    description: "A premium, high-fidelity management portal designed for modern tuition centers and educational institutions. It provides a comprehensive 'Executive Command Center' for administrators, streamlined tools for teachers, and performance-centric dashboards for students.",
    image: "/project-1.png",
    link: "https://www.brightpatheduvora.com/",
  },
  {
    title: "Sales Edappal",
    subtitle: "Modern Real Estate.",
    description: "A comprehensive real estate platform designed for Sameer Edappal, a trusted consultant in Kerala. The platform enables users to browse, list, and inquire about properties with powerful management tools for admins.",
    image: "/project-2.png",
    link: "https://www.salesedappal.com/",
  },
  {
    title: "FLIGHT99",
    subtitle: "Travel Management.",
    description: "FLIGHT99 Travel Enterprises has grown from a small ticketing agency to a comprehensive travel management company, providing seamless solutions for the modern traveler.",
    image: "/project-3.png",
    link: "https://www.flight99.co.in/",
  }
];

export const FeaturesChess = () => {
  return (
    <section id="work" className="py-24 px-8 lg:px-16 flex flex-col gap-32 max-w-7xl mx-auto scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-brand-light font-body mb-6 border border-brand/20 shadow-[0_0_15px_rgba(255,59,0,0.1)]">
          Our Works
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          Selected projects. Global impact.
        </h2>
      </div>

      {/* Projects */}
      <div className="flex flex-col gap-32">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`flex flex-col items-center gap-12 lg:gap-24 ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading italic text-white leading-tight">
                {project.title}. <br /> <span className="text-white/80">{project.subtitle}</span>
              </h3>
              <p className="text-white/60 font-body font-light text-base md:text-lg leading-relaxed">
                {project.description}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 liquid-glass-strong rounded-full px-8 py-3.5 text-sm font-medium text-white hover:text-white hover:border-brand/50 hover:shadow-[0_0_25px_rgba(255,59,0,0.3)] transition-all duration-300 group"
              >
                <span>Visit Project</span>
                <ArrowUpRight className="w-4 h-4 text-brand-light group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
            <div className="flex-1 w-full">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block liquid-glass rounded-2xl overflow-hidden shadow-2xl group cursor-pointer hover:border-brand/40 transition-all duration-500"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                </div>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
