import { useState } from "react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import TechGrid from "@/components/layout/TechGrid";
import Noise from "@/components/layout/Noise";
import Preloader from "@/features/home/sections/Preloader";
import Hero from "@/features/home/sections/Hero";
import Scrollytelling from "@/features/home/sections/Scrollytelling";
import About from "@/features/home/sections/About";
import Services from "@/features/home/sections/Services";
import Methodology from "@/features/home/sections/Methodology";
import Differentials from "@/features/home/sections/Differentials";
import Team from "@/features/home/sections/Team";
import ContactCTA from "@/features/home/sections/ContactCTA";
import { useLenis } from "@/hooks/useLenis";

const Index = () => {
  const [ready, setReady] = useState(() => typeof window !== "undefined" && sessionStorage.getItem("vln_loaded") === "1");
  useLenis();

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <TechGrid />
      <Noise />
      <Nav />
      <main className="relative z-10">
        <Hero start={ready} />
        <Scrollytelling />
        <About />
        <Services />
        <Methodology />
        <Differentials />
        <Team />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
};

export default Index;
