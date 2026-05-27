import EmergencySection from "../components/landing/EmergencySection";
import HealthcareServices from "../components/landing/HealthcareServices";
import HospitalAvailability from "../components/landing/HospitalAvailability";
import HowItWorks from "../components/landing/HowItWorks";
import PremiumCarousel from "../components/landing/PremiumCarousel";
import StatsCounter from "../components/landing/StatsCounter";
import TopDoctors from "../components/landing/TopDoctors";
import WhyUs from "../components/landing/WhyUs";

const Landing = () => {
  return (
    <div>
      <PremiumCarousel />
      <StatsCounter />
      <HealthcareServices />
      <HowItWorks />
      <WhyUs />
      <TopDoctors />
      <HospitalAvailability />
      <EmergencySection />
    </div>
  );
};

export default Landing;
