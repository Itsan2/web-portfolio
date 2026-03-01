"use client";

import { useState } from "react";
import Preloader from "@/components/common/Preloader";
import Navbar from "@/components/common/Navbar";
import SequenceScroll from "@/components/sections/SequenceScroll";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Marquee from "@/components/sections/Marquee";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative min-h-screen">
      <Preloader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <>
          <Navbar />
          <SequenceScroll
            frameCount={240}
            basePath="/sequence/ezgif-frame-"
            extension=".jpg"
          />
          <div className="-mt-[100vh] relative z-10 pointer-events-none">
            {/* This spacer ensures following content starts after the sticky sequence */}
            <div className="h-screen" />
          </div>

          <div className="relative z-20 bg-black">
            <About />
            <Projects />
            <Services />
            <Testimonials />
            <Marquee />
            <Contact />
            <Footer />
          </div>
        </>
      )}
    </main>
  );
}
