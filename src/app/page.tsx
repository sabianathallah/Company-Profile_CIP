import About from "@/components/About";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import InvestmentPhilosophy from "@/components/InvestmentPhilosophy";
import InvestmentProcess from "@/components/InvestmentProcess";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Background />
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <InvestmentPhilosophy />
        <InvestmentProcess />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
