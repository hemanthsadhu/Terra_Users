// // src/components/HeroBackground3D.jsx
// import React, { Suspense, useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";

// const Tree = () => {
//   const trunkRef = useRef();
//   const crownRef = useRef();

//   useFrame(({ clock }) => {
//     const t = clock.getElapsedTime();
//     const sway = Math.sin(t * 1.2) * 0.12;
//     if (trunkRef.current) trunkRef.current.rotation.z = sway;
//     if (crownRef.current) {
//       crownRef.current.rotation.z = sway * 1.5;
//       crownRef.current.position.x = Math.sin(t * 1.2) * 0.08;
//     }
//   });

//   return (
//     <group position={[2, -1.3, 0]}>
//       {/* trunk */}
//       <mesh ref={trunkRef} position={[0, 0, 0]}>
//         ylinderGeometry args={[0.07, 0.12, 2, 12]} />
//         <meshStandardMaterial color="#8B5A2B" />
//       </mesh>
//       {/* crown */}
//       <mesh ref={crownRef} position={[0, 1.2, 0]}>
//         <sphereGeometry args={[0.7, 24, 24]} />
//         <meshStandardMaterial color="#22C55E" />
//       </mesh>
//     </group>
//   );
// };

// const Ground = () => (
//   <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
//     <planeGeometry args={[14, 6]} />
//     <meshStandardMaterial color="#bbf7d0" />
//   </mesh>
// );

// const HeroBackground3D = () => {
//   return (
//     <Canvas
//       camera={{ position: [0, 1, 6], fov: 55 }}
//       style={{ position: "absolute", inset: 0, zIndex: 0 }}
//     >
//       lor attach="background" args={["#E0FBE2"]} />
//       <ambientLight intensity={0.8} />
//       <directionalLight
//         position={[3, 5, 2]}
//         intensity={1.1}
//         color="#facc15"
//       />
//       <Suspense fallback={null}>
//         <Ground />
//         <Tree />
//       </Suspense>
//       <OrbitControls
//         enableZoom={false}
//         enablePan={false}
//         enableRotate={false}
//         autoRotate
//         autoRotateSpeed={0.25}
//       />
//     </Canvas>
//   );
// };

// export default HeroBackground3D;
