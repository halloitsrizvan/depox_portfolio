import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "./BlurText";

export const Hero = () => {
  return (
    <section id="home" className="relative w-full h-[1000px] overflow-visible flex flex-col items-center scroll-mt-24">
      {/* Background Video */}
      <div className="absolute top-[12%] left-0 w-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-contain opacity-85 [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_80%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_80%,transparent_100%)]"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Ambient Flame Glow behind hero */}
      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-brand/15 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Bottom transition blend */}
      <div className="absolute bottom-0 left-0 w-full h-[320px] bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent z-0 pointer-events-none" />

      {/* Global subtle dark overlay */}
      <div className="absolute inset-0 bg-black/15 z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center pt-[150px] px-4 max-w-5xl mx-auto h-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-1.5 py-1 flex items-center gap-2 mb-8 border border-brand/20 shadow-[0_0_20px_rgba(255,59,0,0.15)]"
        >
          <span className="bg-brand text-white rounded-full px-3 py-1 text-xs font-semibold shadow-[0_0_12px_rgba(255,59,0,0.6)]">
            New
          </span>
          <span className="text-white text-xs font-medium pr-3">
            Welcome to depox studio.
          </span>
        </motion.div>

        <BlurText
          text="The Website Your Brand Deserves"
          as="h1"
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px] mb-8 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        />

        <motion.p
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-sm md:text-base text-white/80 font-body font-light leading-tight max-w-lg mb-10"
        >
          We design websites that shape how customers feel online. Stunning design, blazing performance, and results that matter.
        </motion.p>

        <motion.div
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <a
            href="https://wa.me/918593826375"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand hover:bg-brand-hover text-white rounded-full px-8 py-3.5 text-sm font-medium flex items-center gap-2 shadow-[0_0_30px_rgba(255,59,0,0.4)] hover:shadow-[0_0_40px_rgba(255,59,0,0.7)] transition-all duration-300 group"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Partners Bar */}
        <div className="mt-auto w-full pb-8 pt-14">
          <div className="flex flex-col items-center gap-6">
            <div className="liquid-glass rounded-full px-4 py-1.5 text-[10px] uppercase tracking-wider text-brand-light/80 border border-brand/20 font-medium">
              the teams behind
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8">
              {[
                {
                  name: "Muhammed Rizwan",
                  role: "Co-Founder & Design",
                  image: "/images/team_rizwan.jpg",
                },
                {
                  name: "Muhammed Sabith",
                  role: "Co-Founder & Tech",
                  image: "/images/team_sabith.jpg",
                },
                {
                  name: "Badrul Husain",
                  role: "Creative Director",
                  image: "/images/team_badrul.jpg",
                },
              ].map((member) => (
                <div
                  key={member.name}
                  className="group flex items-center gap-3.5 px-4 py-2 rounded-full liquid-glass hover:border-brand/50 hover:bg-white/[0.05] transition-all duration-300 hover:scale-[1.03] cursor-default shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                >
                  <div className="relative w-11 h-11 md:w-13 md:h-13 rounded-full overflow-hidden border border-white/20 group-hover:border-brand transition-colors duration-300 shrink-0 shadow-md">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-left pr-2">
                    <span className="block text-lg md:text-xl font-heading italic text-white/90 group-hover:text-brand-light transition-colors leading-tight">
                      {member.name}
                    </span>
                    <span className="text-[11px] font-body text-white/45 tracking-wider uppercase">
                      {member.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
