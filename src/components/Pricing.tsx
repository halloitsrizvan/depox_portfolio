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
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-6">
          Pricing
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          The investment for <br /> your brand's future.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`relative liquid-glass rounded-[2rem] p-8 flex flex-col ${
              plan.popular ? "scale-105 z-10" : "scale-100"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-xl">
                Most Popular
              </div>
            )}
            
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
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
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
                  ? "bg-white text-black hover:bg-white/90" 
                  : "liquid-glass-strong text-white hover:bg-white/5"
              }`}
            >
              Choose {plan.name}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
