"use client";
import { useEffect } from "react";
import sal from "sal.js";
import "sal.js/dist/sal.css";
import SpotlightBackground from "./components/SpotlightBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Hint from "./components/Hint";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Road from "./components/Road";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    const scrollAnim = sal({
      threshold: 0.05,
      once: true,
    });

    return () => {
      if (scrollAnim && typeof scrollAnim.reset === "function") {
        scrollAnim.reset();
      }
    };
  }, []);

  return (
    <main
      className="relative z-70 min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col"
      dir="rtl"
    >
      <SpotlightBackground />
      <Navbar />
      <Hero />

      <div
        data-sal="slide-up"
        data-sal-duration="700"
        data-sal-easing="ease-out"
      >
        <Hint />
      </div>

      <div
        data-sal="slide-up"
        data-sal-duration="700"
        data-sal-delay="120"
        data-sal-easing="ease-out"
      >
        <Skills />
      </div>

      <div
        data-sal="slide-up"
        data-sal-duration="700"
        data-sal-delay="120"
        data-sal-easing="ease-out"
      >
        <Project />
      </div>

      <div
        data-sal="slide-up"
        data-sal-duration="700"
        data-sal-delay="120"
        data-sal-easing="ease-out"
      >
        <Road />
      </div>

      <div
        data-sal="slide-up"
        data-sal-duration="700"
        data-sal-delay="120"
        data-sal-easing="ease-out"
      >
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
