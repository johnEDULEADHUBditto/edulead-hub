import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyBrazil from "@/components/WhyBrazil";
import Programs from "@/components/Programs";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyBrazil />
      <Programs />
      <HowItWorks />
      <FAQ />
      <ContactSection />
      <Footer />
    </main>
  );
}
