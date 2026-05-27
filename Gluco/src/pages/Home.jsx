import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import OCRSection from "../components/OCRSection";
import DoctorPanel from "../components/DoctorPanel";
import SecuritySection from "../components/SecuritySection";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#ecfbff]">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <OCRSection />
      <DoctorPanel />
      <SecuritySection />
      <CTA />
      <Footer />
    </main>
  );
};

export default Home;
