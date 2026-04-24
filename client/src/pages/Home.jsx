import { useEffect } from "react";
import { Hero } from "../components/sections/Hero";
import { Stats } from "../components/sections/Stats";
import { About } from "../components/sections/About";
import { Wines } from "../components/sections/Wines";
import { Benefits } from "../components/sections/Benefits";
import { Testimonials } from "../components/sections/Testimonials";
import { CTA } from "../components/sections/CTA";
import { Contact } from "../components/sections/Contact";

export default function Home({ scrollTo }) {
  useEffect(() => {
    if (!scrollTo) return;
    const t = setTimeout(() => {
      document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    return () => clearTimeout(t);
  }, [scrollTo]);

  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Wines />
      <Benefits />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
