import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StartSection } from "./components/StartSection";
import { FeaturesChess } from "./components/FeaturesChess";
import { FeaturesGrid } from "./components/FeaturesGrid";
import { Stats } from "./components/Stats";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { CtaFooter } from "./components/CtaFooter";

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-white selection:text-black overflow-x-hidden">
      <Navbar />
      <main className="relative">
        <Hero />
        <div className="bg-black relative z-10">
          <StartSection />
          <FeaturesGrid />
          <FeaturesChess />
          <Stats />
          <Testimonials /> 
          <Pricing />
          <CtaFooter />
        </div>
      </main>
    </div>
  );
}

export default App;
