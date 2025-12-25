import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  MeshTransmissionMaterial, 
  Environment, 
  Sparkles, 
  PerspectiveCamera,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

// The "CyberNode" - A 3-Layer 3D Object
function CyberNode() {
  const meshRef = useRef();

  // Smooth, hypnotic rotation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x -= delta * 0.1;
      meshRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <group ref={meshRef} rotation={[0, -0.5, 0]}>
      
      {/* 1. INNER CORE (The Logic/AI) - Glowing Cyan */}
      <mesh scale={0.5}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color="#22d3ee" 
          emissive="#06b6d4"
          emissiveIntensity={4} 
          toneMapped={false}
        />
      </mesh>

      {/* 2. OUTER SHELL (Dark Refractive Glass) */}
      <mesh scale={1.1}>
        <icosahedronGeometry args={[1, 0]} /> 
        <MeshTransmissionMaterial
            backside
            backsideThickness={1}
            thickness={0.5}
            roughness={0.1}       
            transmission={0.98}   
            ior={1.5}             
            chromaticAberration={0.1} // Subtle rainbow edges
            anisotropy={1}
            distortion={0.4}      // Liquid-like distortion
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#1e3a8a"       // Dark Navy Tint (Fixes white glare)
            bg="#020617"          // Matches background
        />
      </mesh>

      {/* 3. WIREFRAME (The "Code" Structure) */}
      <mesh scale={1.6}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial 
            color="#38bdf8" 
            wireframe 
            transparent 
            opacity={0.1} 
        />
      </mesh>
    </group>
  );
}

const HeroCanvas = () => {
  return (
    <section 
      aria-hidden 
      className="hero-canvas" 
      style={{ 
        width: '100%', 
        height: '100%',
        minHeight: '400px',
        position: 'absolute', // Sits behind content
        top: 0,
        left: 0,
        zIndex: 0, // Behind text
        pointerEvents: 'none' // Allows clicking text through the 3D layer
      }}
    >
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: false }}>
        
        {/* Camera positioned to view the object cleanly */}
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={35} />
        
        {/* Lighting Setup for Dark Mode (Blue/Cyan) */}
        <ambientLight intensity={0.3} />
        <spotLight position={[5, 5, 5]} angle={0.15} penumbra={1} intensity={10} color="#3b82f6" />
        <pointLight position={[-5, -5, -5]} intensity={5} color="#22d3ee" />

        <Suspense fallback={null}>
          
          {/* Float Animation Wrapper */}
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            {/* Shifted slightly to right (x={1.5}) to not overlap left-aligned text */}
            <group position={[1.5, 0, 0]}> 
                <CyberNode />
            </group>
          </Float>

          {/* Data Particles */}
          <Sparkles 
            count={40} 
            scale={5} 
            size={3} 
            speed={0.3} 
            opacity={0.5} 
            color="#60a5fa" 
          />

          {/* Environment for Reflections (Low intensity = Darker Glass) */}
          <Environment preset="city" environmentIntensity={0.2} />

          {/* Post Processing for the "Glow" */}
          <EffectComposer disableNormalPass>
             <Bloom 
                luminanceThreshold={1.5} 
                mipmapBlur 
                intensity={1.2} 
                radius={0.5} 
             />
          </EffectComposer>

        </Suspense>
      </Canvas>
    </section>
  );
};

export default HeroCanvas;