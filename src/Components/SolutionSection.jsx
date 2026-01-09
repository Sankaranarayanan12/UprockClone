import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import HandVideo from "../assets/HandVideo.mp4";
import Video_book from "../assets/Video_book.mp4";
export default function SolutionSection() {
  const sectionRef = useRef(null);
  const controls = useAnimation();
  const [hasAnimated, setHasAnimated] = useState(false);

  // Scroll to top on refresh
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Intersection observer to trigger animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated) {
          controls.start({ opacity: 1, y: 0 });
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [controls, hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-white to-orange-400 relative"
    >
      {/* ================= TOP BUTTONS (FADE IN ON SCROLL) ================= */}
      <motion.div
        className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-5 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={controls}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <button className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-md hover:bg-yellow-400 hover:text-white transition">
          About
        </button>

        <button className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-md hover:bg-yellow-400 hover:text-white transition">
          Functions
        </button>

        <button className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-md hover:bg-yellow-400 hover:text-white transition">
          Advantages
        </button>

        <button className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-md hover:bg-yellow-400 hover:text-white transition">
          Specifications
        </button>

        <button className="px-8 py-4 bg-yellow-400 text-black text-lg font-semibold rounded-md hover:bg-orange-500 hover:text-white transition">
          Pre-order
        </button>
      </motion.div>

      {/* ================= SOLUTION TEXT ================= */}
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-[15.3vw] font-bold text-orange-600 leading-none">
          Solution
        </h1>
      </div>

      {/* ================= WHITE SCROLL AREA (COMPANION + VIDEO + DESCRIPTION) ================= */}
      <div className="bg-white min-h-screen flex flex-col items-center justify-center gap-12 relative">

        {/* COMPANION TITLE */}
        <h2 className="text-[8vw] font-semibold text-[#4b2e2e] z-10">
          Companion
        </h2>

        {/* VIDEO */}
        <video
          src={HandVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-[70%] max-w-[700px] rounded-xl shadow-lg z-10"
        />

        {/* DESCRIPTION TEXT (bottom-right near video) */}
        <p className="absolute bottom-10 right-10 text-[#4b2e2e] text-lg md:text-xl max-w-lg z-10">
          Companion is a personal AI device that learns thousands of conversations
          from different people with an open line of psychological support.
        </p>
        
      </div>
      <div className="bg-gradient-to-b from-white to-orange-400 min-h-screen pl-16 pr-0 py-20">

  {/* TOP HEADING */}
  <p className="text-[5vw] font-semibold text-[#4b2e2e] mb-16">
    How can a companion help?
  </p>

  {/* CONTENT ROW */}
  <div className="flex items-center">

    {/* LEFT TEXT */}
    <div className="max-w-[520px]">
      <p className="text-[8vw] font-bold text-orange-600 leading-none mb-8">
        Listen
      </p>

      <p className="text-[#4b2e2e] font-semibold text-lg md:text-xl">
        The Companion actively listens and analyzes your words, tone of voice,
        and even pauses to truly understand your emotional state.
      </p>
    </div>

    {/* RIGHT VIDEO — CLOSE + RIGHT EDGE */}
    <video
      src={Video_book}
      autoPlay
      loop
      muted
      playsInline
      className="w-[70%] max-w-[1000px] ml-auto  shadow-lg"
    />

  </div>
</div>


    </section>
    
  );
}
