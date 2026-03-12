import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Problems } from "./components/Problems";
import { Services } from "./components/Services";
import { Plans } from "./components/Plans";
import { Testimonials } from "./components/Testimonials";
import { HowItWorks } from "./components/HowItWorks";
import { CTAFinal } from "./components/CTAFinal";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", color: "#1A1A1A", background: "#ffffff" }}>
      <Navbar />
      <Hero />
      <Problems />
      <Services />
      <Plans />
      <Testimonials />
      <HowItWorks />
      <CTAFinal />
      <Footer />
    </div>
  );
}
