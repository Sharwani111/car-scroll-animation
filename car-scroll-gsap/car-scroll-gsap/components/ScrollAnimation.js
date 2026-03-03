"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimation() {
  const sectionRef = useRef(null);
  const carRef = useRef(null);
  const greenRef = useRef(null);

  useEffect(() => {
  const ctx = gsap.context(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true,
      }
    });

    // 🚗 Car movement
    tl.to(carRef.current, {
      x: "85vw",
      ease: "power1.out"
    }, 0);

    // 🟢 Green strip expansion
    tl.to(greenRef.current, {
      width: "100%",
      ease: "power1.out"
    }, 0);

    // 📦 Boxes reveal STARTS IMMEDIATELY
    tl.fromTo(
      ".top-box",
      { opacity: 0, y: 80, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, ease: "power2.out", stagger: 0.1 },
      0
    );

    tl.fromTo(
      ".bottom-box",
      { opacity: 0, y: 80, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, ease: "power2.out", stagger: 0.1 },
      0
    );

  });

  return () => ctx.revert();
}, []);

  return (
    <main className="overflow-x-hidden">
      <section
        ref={sectionRef}
        className="h-screen bg-gray-300 flex items-center justify-center relative overflow-hidden"
      >

        {/* TOP RIGHT BOXES */}
        <div className="absolute top-16 right-16 flex gap-6 z-30">
          <div
            className="top-box w-64 h-32 rounded-2xl p-6 flex flex-col justify-center shadow-xl"
            style={{ backgroundColor: "#DEF54F" }}
          >
            <h2 className="text-4xl font-bold">58%</h2>
            <p>Increase in pick up point use</p>
          </div>

          <div
            className="top-box w-64 h-32 rounded-2xl p-6 flex flex-col justify-center text-white shadow-xl"
            style={{ backgroundColor: "#333333" }}
          >
            <h2 className="text-4xl font-bold">27%</h2>
            <p>Increase in pick up point use</p>
          </div>
        </div>

        {/* ROAD */}
        <div className="relative w-full h-32 bg-slate-800 overflow-hidden">

          {/* Yellow line */}
          <div className="absolute top-1/2 left-0 w-full h-1.5 bg-yellow-400 -translate-y-1/2 z-0"></div>

          {/* Green Strip */}
          <div
            ref={greenRef}
            className="absolute left-0 top-0 h-full bg-green-500 flex items-center justify-center overflow-hidden z-10"
            style={{ width: "0%" }}
          >
            <h1 className="text-6xl font-extrabold text-black whitespace-nowrap tracking-wider">
              WELCOME ITFIZZ
            </h1>
          </div>
        </div>

        {/* CAR */}
        <img
          ref={carRef}
          src="/img/car.png"
          alt="Car"
          className="w-96 absolute left-0 top-1/2 -translate-y-1/2 z-20"
        />

        {/* BOTTOM RIGHT BOXES */}
        <div className="absolute bottom-16 right-16 flex gap-6 z-30">
          <div
            className="bottom-box w-64 h-32 rounded-2xl p-6 flex flex-col justify-center shadow-xl"
            style={{ backgroundColor: "#6AC9FF" }}
          >
            <h2 className="text-4xl font-bold">23%</h2>
            <p>Decreased in customer phone calls</p>
          </div>

          <div
            className="bottom-box w-64 h-32 rounded-2xl p-6 flex flex-col justify-center shadow-xl"
            style={{ backgroundColor: "#FA7328" }}
          >
            <h2 className="text-4xl font-bold">40%</h2>
            <p>Decreased in customer phone calls</p>
          </div>
        </div>

      </section>
    </main>
  );
}