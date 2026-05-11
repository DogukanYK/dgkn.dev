import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import WhyMe from "@/components/WhyMe";
import Security from "@/components/Security";
import About from "@/components/About";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function LocalePage() {
  return (
    <>
      <main className="relative">
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <WhyMe />
        <Security />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
