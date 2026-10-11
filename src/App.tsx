import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StartSection } from "./components/StartSection";
import { FeaturesChess } from "./components/FeaturesChess";
import { FeaturesGrid } from "./components/FeaturesGrid";
import { Stats } from "./components/Stats";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { ContactForm } from "./components/ContactForm";
import { CtaFooter } from "./components/CtaFooter";

function App() {
  return (
    <div className="bg-[#080808] min-h-screen text-white selection:bg-brand selection:text-white overflow-x-hidden relative">
      {/* Ambient background glows matching brand theme */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand/10 rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="fixed bottom-1/4 right-0 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[160px] pointer-events-none -z-0" />

      <Navbar />
      <main className="relative">
        <Hero />
        <div className="bg-[#080808] relative z-10">
          <StartSection />
          <FeaturesGrid />
          <FeaturesChess />
          <Stats />
          <Testimonials />
          <Pricing />
          <ContactForm />
          <CtaFooter />
        </div>
      </main>
    </div>
  );
}

export default App;
