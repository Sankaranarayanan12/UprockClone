import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

import ManImage from "../assets/Man.jpg";
import SecondMan from "../assets/SecondMan.jpg";
import ThirdMan from "../assets/ThirdMan.jpg";

const slides = [
  {
    image: ManImage,
    text: [
      { color: "#4b2e2e", letters: "Fe" },
      { color: "white", letters: "eling lonel" },
      { color: "#4b2e2e", letters: "y?" },
    ],
  },
  {
    image: SecondMan,
    text: [
      { color: "#4b2e2e", letters: "Your" },
      { color: "white", letters: " words unh" },
      { color: "#4b2e2e", letters: "eard?" },
    ],
  },
  {
    image: ThirdMan,
    text: [
      { color: "#4b2e2e", letters: "Feeling" },
      { color: "white", letters: " misunder" },
      { color: "#4b2e2e", letters: "stood?" },
    ],
  },
];

export default function HeroFixedFirst() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [firstVisible, setFirstVisible] = useState(false);

  const SLIDE_SCROLL_HEIGHT = window.innerHeight * slides.length;

  // Force start at top
  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => setFirstVisible(true), 100);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      if (scrollY < SLIDE_SCROLL_HEIGHT) {
        setCurrentSlide(Math.floor(scrollY / vh));
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative bg-white">

      {/* ================= SLIDES SCROLL ZONE ================= */}
      <div style={{ height: `${slides.length * 100}vh` }}>
        {slides.map((slide, index) => {
          const isActive = currentSlide === index;

          return (
            <motion.div
              key={index}
              className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-screen flex items-center justify-center"
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={slide.image}
                alt="slide"
                className="w-full h-full object-cover"
              />

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex text-[140px] font-bold whitespace-nowrap"
                initial={{ opacity: 0 }}
                animate={{
                  opacity:
                    index === 0
                      ? firstVisible && isActive
                        ? 1
                        : 0
                      : isActive
                      ? 1
                      : 0,
                }}
                transition={{ duration: 1, delay: index === 0 ? 0.5 : 0 }}
              >
                {slide.text.map((t, i) => (
                  <span key={i} style={{ color: t.color }}>
                    {t.letters}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

     
      
      

       

    </div>
  );
}
