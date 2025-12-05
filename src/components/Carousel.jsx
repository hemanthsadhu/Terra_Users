// // src/components/Carousel.jsx
// import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import HeroBackground3D from "../components/HeroBackground3D";

// const Carousel = () => {
//   const petRef = useRef(null);

//   useEffect(() => {
//     if (!petRef.current) return;

//     // timeline: run left-right + jump (playing)
//     const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

//     // run a bit
//     tl.to(petRef.current, {
//       x: 80,
//       duration: 1.4,
//       ease: "sine.inOut",
//     })
//       // jump
//       .to(
//         petRef.current,
//         {
//           y: -40,
//           duration: 0.35,
//           ease: "power2.out",
//         },
//         "-=0.9"
//       )
//       .to(petRef.current, {
//         y: 0,
//         duration: 0.4,
//         ease: "bounce.out",
//       })
//       // run back
//       .to(petRef.current, {
//         x: 0,
//         duration: 1.4,
//         ease: "sine.inOut",
//       })
//       // small playful wiggle
//       .to(petRef.current, {
//         rotation: 10,
//         duration: 0.2,
//         yoyo: true,
//         repeat: 3,
//         ease: "sine.inOut",
//       });
//   }, []);

//   return (
//     <div className="relative w-full h-[420px] md:h-[480px] lg:h-[520px] overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-green-100 via-white to-green-50">
//       {/* 3D: ground + tree moving with air */}
//       <HeroBackground3D />

//       {/* Pet playing layer */}
//       <div className="absolute inset-0 z-10 pointer-events-none">
//         {/* "pet" – simple circle with ear-like shapes */}
//         <div
//           ref={petRef}
//           className="absolute bottom-16 left-[15%] w-14 h-14 rounded-full bg-orange-400 shadow-xl border border-white/80 flex items-center justify-center"
//         >
//           {/* ears */}
//           <div className="absolute -top-3 left-2 w-4 h-4 bg-orange-400 rounded-full border border-white/70" />
//           <div className="absolute -top-3 right-2 w-4 h-4 bg-orange-400 rounded-full border border-white/70" />
//           {/* nose/face hint */}
//           <div className="w-3 h-3 bg-white/90 rounded-full" />
//         </div>
//       </div>

//       {/* Text content */}
//       <div className="relative z-20 flex items-center justify-center h-full">
//         <div className="text-center px-4">
//           <p className="inline-block px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-white/80 border border-green-200 text-green-700 shadow-sm">
//             Terra · Pets Playing · Trees Swaying
//           </p>
//           <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-green-800 leading-snug">
//             Playful Pets &{" "}
//             <span className="text-emerald-600">Living Trees</span>
//           </h1>
//           <p className="mt-3 text-sm md:text-base text-gray-700 max-w-xl mx-auto">
//             A Terra experience where your furry friends play happily while
//             lush trees dance gently in the breeze.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel;
