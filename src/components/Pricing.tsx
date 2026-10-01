import { Check } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Starter",
    price: "₹2,999",
    description: "Perfect for personal brands and simple landing pages.",
    features: [
      "Single Page Design",
      "Liquid Glass Effects",
      "Mobile Responsive",
      "Basic SEO",
      "5-Day Delivery",
    ],
  }, 
  {
    name: "Growth",
    price: "₹9,999",
    description: "Ideal for startups and businesses ready to scale.",
    features: [  
      "Up to 5 Pages",
      "Custom Animations",
      "E-Commerce Ready",
      "Advanced SEO",
      "Priority Support",
      "7-Day Delivery",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "Custom",
    description: "Enterprise-grade solutions for global impact.",
    features: [
      "Unlimited Pages",
      "Full Design System",
      "Complex Integrations",
      "Strategic Consultation",
      "Dedicated Team",
      "Flexible Timeline",
    ],
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-8 lg:px-16 max-w-7xl mx-auto scroll-mt-24">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-brand-light font-body mb-6 border border-brand/20 shadow-[0_0_15px_rgba(255,59,0,0.1)]">
          Pricing
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          The investment for <br /> your brand's future.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`relative flex flex-col pt-3 ${
              plan.popular ? "md:-translate-y-2 z-10" : ""
            }`}
          >
           

            <div
              className={`relative liquid-glass rounded-[2rem] p-8 flex flex-col flex-1 transition-all duration-300 ${
                plan.popular
                  ? "border-brand/50 shadow-[0_0_50px_rgba(255,59,0,0.2)]"
                  : "hover:border-white/20"
              }`}
            >
              <div className="mb-8">
                <h3 className="text-xl font-heading italic text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-heading italic text-white">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-white/40 text-sm font-body">/project</span>}
                </div>
                <p className="mt-4 text-white/60 font-body font-light text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? "bg-brand/20 text-brand-light" : "bg-white/5 text-white/80"
                      }`}
                    >
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-white/80 font-body font-light text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href={`https://wa.me/918593826375?text=${encodeURIComponent(
                  `Hi depox studio! I'm interested in the ${plan.name} plan. Can we discuss further?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 rounded-full text-sm font-medium transition-all duration-300 text-center ${
                  plan.popular 
                    ? "bg-brand hover:bg-brand-hover text-white shadow-[0_0_25px_rgba(255,59,0,0.35)] hover:shadow-[0_0_35px_rgba(255,59,0,0.6)]" 
                    : "liquid-glass-strong text-white hover:border-brand/40 hover:text-white"
                }`}
              >
                Choose {plan.name}
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
