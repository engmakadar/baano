import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortalsSection from "@/components/PortalsSection";
import EcosystemFlow from "@/components/EcosystemFlow";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PortalsSection />
      <EcosystemFlow />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Index;
