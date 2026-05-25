import Navbar from "../components/common/Navbar"
import EmergencySection from "../components/landing/EmergencySection"
import HealthcareServices from "../components/landing/HealthcareServices"
import HospitalAvailability from "../components/landing/HospitalAvailability"
import HowItWorks from "../components/landing/HowItWorks"
import PremiumCarousel from "../components/landing/PremiumCarousel"
import StatsCounter from "../components/landing/StatsCounter"
import TopDoctors from "../components/landing/TopDoctors"
import WhyUs from "../components/landing/WhyUs"
import Footer from "../components/common/Footer"

const Landing = () => {
  return (
    <div>
          <Navbar />
          <PremiumCarousel />
          <StatsCounter />
          <HealthcareServices />
          <HowItWorks />
          <WhyUs />
          <TopDoctors />
          <HospitalAvailability />
          <EmergencySection />
          <Footer />
    </div>
  )
}

export default Landing
