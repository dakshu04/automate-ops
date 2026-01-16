import Footer from "@/components/footer";
import ContactSection from "@/components/formSection";
import HeroSection from "@/components/herosection";
import ProcessSection from "@/components/processsection";
import ServicesSection from "@/components/servicessection";
import TechStackSection from "@/components/techstacksection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ProcessSection />
      <ServicesSection />
      <TechStackSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
