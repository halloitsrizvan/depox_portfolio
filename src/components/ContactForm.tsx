import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, AlertCircle, Mail, MessageSquare, Phone, Sparkles } from "lucide-react";

const services = [
  "Web Design",
  "Web Development",
  "Social Media Posters",
  "Portfolio",
  "E-Commerce",
  "Branding & Graphics",
  "Other",
];

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Web Design",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectService = (service: string) => {
    setFormData((prev) => ({ ...prev, service }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setStatus("success");
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(
        err.message || "An unexpected error occurred while sending your inquiry."
      );
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "Web Design",
      message: "",
    });
    setStatus("idle");
    setErrorMessage("");
  };

  const waFallbackText = encodeURIComponent(
    `Hello depox studio! My name is ${formData.name || "[Name]"}. I'm interested in ${formData.service}.\n\nMessage: ${formData.message || "[Inquiry]"}`
  );

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 lg:px-16 max-w-7xl mx-auto scroll-mt-24 relative">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand/10 rounded-full blur-[160px] pointer-events-none -z-0" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 relative z-10">
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-brand-light font-body mb-6 border border-brand/20 shadow-[0_0_15px_rgba(255,59,0,0.1)] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-brand" />
          <span>Start A Conversation</span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
          Let's create something <br className="hidden sm:inline" /> remarkable together.
        </h2>
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-xl mx-auto">
          Have an idea or need a design that commands attention? Send us your inquiry and we'll reply to your inbox within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Side: Contact Information & Perks */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="liquid-glass rounded-3xl p-8 border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.4)]">
            <h3 className="text-2xl font-heading italic text-white mb-3">
              Direct Contact
            </h3>
            <p className="text-white/60 font-body text-sm font-light mb-8">
              Prefer an instant message or direct mail? You can always reach us directly anytime.
            </p>

            <div className="space-y-4 font-body">
              <a
                href="mailto:clgrizvan@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl liquid-glass-strong hover:border-brand/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Email Us</div>
                  <div className="text-sm font-medium text-white group-hover:text-brand-light transition-colors">
                    clgrizvan@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="https://wa.me/918593826375"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl liquid-glass-strong hover:border-brand/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">WhatsApp / Call</div>
                  <div className="text-sm font-medium text-white group-hover:text-brand-light transition-colors">
                    +91 85938 26375
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl liquid-glass-strong">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Turnaround Time</div>
                  <div className="text-sm font-medium text-white">
                    Guaranteed response under 24 hrs
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mini Guarantee Card */}
          <div className="liquid-glass rounded-3xl p-6 border border-brand/20 bg-gradient-to-br from-brand/10 to-transparent">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-light font-body">
                Available for New Projects
              </span>
            </div>
            <p className="text-xs font-light text-white/70 font-body leading-relaxed">
              We take on a limited number of clients each month to maintain exceptional craftsmanship, pixel-perfection, and dedicated attention.
            </p>
          </div>
        </div>

        {/* Right Side: The Contact Form */}
        <div className="lg:col-span-7">
          <div className="liquid-glass rounded-3xl p-8 sm:p-10 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 flex flex-col items-center text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-brand/20 border border-brand flex items-center justify-center text-brand shadow-[0_0_30px_rgba(255,59,0,0.4)]">
                    <CheckCircle2 className="w-8 h-8 text-brand-light" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-heading italic text-white mb-2">
                      Inquiry Sent Successfully!
                    </h3>
                    <p className="text-white/70 font-body font-light text-sm sm:text-base max-w-md mx-auto">
                      Thank you, <span className="text-white font-medium">{formData.name}</span>! Your message has been routed directly to <span className="text-brand-light font-medium">clgrizvan@gmail.com</span>. We'll be in touch shortly.
                    </p>
                  </div>

                  <div className="liquid-glass-strong rounded-2xl p-4 w-full max-w-md text-left text-xs font-body space-y-1.5 border border-white/10">
                    <div className="text-white/50 uppercase tracking-wider mb-2 font-medium">Inquiry Summary:</div>
                    <div className="text-white/80"><span className="text-white/50">Service:</span> {formData.service}</div>
                    <div className="text-white/80"><span className="text-white/50">Reply To:</span> {formData.email}</div>
                  </div>

                  <button
                    onClick={handleReset}
                    type="button"
                    className="bg-brand hover:bg-brand-hover text-white rounded-full px-8 py-3 text-sm font-medium font-body transition-all duration-300 shadow-[0_0_20px_rgba(255,59,0,0.3)]"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 font-body"
                >
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/60 mb-2 font-medium">
                        Your Name <span className="text-brand">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/60 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/60 mb-2 font-medium">
                        Email Address <span className="text-brand">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/60 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/60 mb-2 font-medium">
                      WhatsApp or Phone <span className="text-white/40 lowercase text-[11px]">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/60 transition-all"
                    />
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/60 mb-2.5 font-medium">
                      Service Required
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((srv) => {
                        const isSelected = formData.service === srv;
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => handleSelectService(srv)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                              isSelected
                                ? "bg-brand text-white border-brand shadow-[0_0_15px_rgba(255,59,0,0.4)]"
                                : "bg-white/[0.03] text-white/70 border-white/10 hover:border-brand/30 hover:text-white"
                            }`}
                          >
                            {srv}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/60 mb-2 font-medium">
                      Project Details / Message <span className="text-brand">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell us about your brand, goals, target deadline, or any specific ideas you have in mind..."
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/60 transition-all resize-y"
                    />
                  </div>

                  {/* Error Notification */}
                  {status === "error" && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-red-400 text-xs">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                      <div className="text-[11px] text-white/60 pt-1 border-t border-red-500/20 flex items-center justify-between">
                        <span>Need immediate assistance?</span>
                        <a
                          href={`https://wa.me/918593826375?text=${waFallbackText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand hover:underline font-medium"
                        >
                          Send via WhatsApp &rarr;
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-60 text-white rounded-xl py-4 font-medium text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,59,0,0.35)] hover:shadow-[0_0_35px_rgba(255,59,0,0.6)] transition-all duration-300 group"
                  >
                    {status === "loading" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
