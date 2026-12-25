"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CONCEPTUAL_HOTSPOTS, type FacilityHotspot } from "./asset-manifest";

interface CameraRigProps {
  activeHotspot: FacilityHotspot | null;
  reducedMotion: boolean;
}

function CameraRig({ activeHotspot, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(4.8, 2.8, 6.6));

  useEffect(() => {
    if (activeHotspot) {
      targetPos.current.set(...activeHotspot.cameraPosition);
    } else {
      targetPos.current.set(4.8, 2.8, 6.6);
    }
  }, [activeHotspot]);

  useFrame((_, delta) => {
    if (reducedMotion) {
      camera.position.copy(targetPos.current);
      return;
    }
    camera.position.lerp(targetPos.current, Math.min(1, delta * 2.5));
  });

  return null;
}

interface BuildingMassingProps {
  activeHotspot: FacilityHotspot | null;
  onSelectHotspot: (hotspot: FacilityHotspot) => void;
  reducedMotion: boolean;
}

/**
 * Architectural 3D representation modeled after the uploaded Shiv Plaza exterior photo:
 * - Cream/sandstone structural piers and cornice crown
 * - Terracotta-red recessed window bays on upper floors
 * - Golden-yellow twin fluted columns on the right bay
 * - Vertical royal-blue Dr. Sonagra Medical & Surgical Centre banner
 */
function ShivPlazaExteriorModel({
  activeHotspot,
  onSelectHotspot,
  reducedMotion,
}: BuildingMassingProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || activeHotspot || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.16) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, -0.7, 0]}>
      {/* Street / Ground Plinth */}
      <mesh receiveShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[5.2, 5.5, 0.2, 48]} />
        <meshStandardMaterial color="#d8e2e8" roughness={0.9} metalness={0.04} />
      </mesh>

      {/* Main Shiv Plaza Building Volume (Cream / Sandstone) */}
      <RoundedBox
        args={[5.2, 3.4, 2.8]}
        radius={0.04}
        smoothness={2}
        position={[0, 1.7, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#e8dcc4" roughness={0.55} metalness={0.05} />
      </RoundedBox>

      {/* Terracotta-Red Recessed Upper Facade Bays */}
      <mesh position={[0, 2.15, 1.38]}>
        <boxGeometry args={[4.5, 1.9, 0.08]} />
        <meshStandardMaterial color="#b84a39" roughness={0.6} metalness={0.05} />
      </mesh>

      {/* Dark Tinted Window Bands (2nd & 3rd Floors) */}
      {[1.65, 2.55].map((y) =>
        [-1.35, 0.95].map((x) => (
          <mesh key={`${x}-${y}`} position={[x, y, 1.43]}>
            <boxGeometry args={[1.35, 0.52, 0.04]} />
            <meshStandardMaterial color="#1d2d3a" roughness={0.18} metalness={0.45} />
          </mesh>
        ))
      )}

      {/* Ground-Floor Commercial Band */}
      <mesh position={[0, 0.55, 1.42]}>
        <boxGeometry args={[4.9, 0.95, 0.06]} />
        <meshStandardMaterial color="#c97a3e" roughness={0.6} />
      </mesh>

      {/* Twin Golden-Yellow Classical Columns (Right Bay, matching photo) */}
      {[1.92, 2.22].map((x) => (
        <mesh key={x} position={[x, 1.85, 1.48]} castShadow>
          <cylinderGeometry args={[0.09, 0.1, 2.6, 16]} />
          <meshStandardMaterial color="#d8a93b" roughness={0.4} metalness={0.15} />
        </mesh>
      ))}

      {/* Classical Cornice Crown */}
      <RoundedBox args={[5.45, 0.24, 3.05]} radius={0.03} smoothness={2} position={[0, 3.45, 0]}>
        <meshStandardMaterial color="#dfd1b4" roughness={0.5} />
      </RoundedBox>

      {/* Vertical Royal-Blue "Dr. SONAGRA" Banner (matching photo) */}
      <group position={[0.1, 2.15, 1.56]}>
        <RoundedBox args={[0.68, 2.15, 0.08]} radius={0.02} smoothness={2} castShadow>
          <meshStandardMaterial color="#25438a" roughness={0.35} metalness={0.1} />
        </RoundedBox>
        {/* Circular S Emblem Accent at Top of Banner */}
        <mesh position={[0, 0.82, 0.05]}>
          <cylinderGeometry args={[0.16, 0.16, 0.02, 24]} />
          <meshStandardMaterial color="#d8a93b" roughness={0.3} />
        </mesh>
      </group>

      {/* Horizontal Royal-Blue Signboard Band above Ground Floor */}
      <RoundedBox args={[3.2, 0.34, 0.1]} radius={0.02} smoothness={2} position={[-0.3, 1.08, 1.48]}>
        <meshStandardMaterial color="#25438a" roughness={0.35} />
      </RoundedBox>

      {/* Interactive Hotspots */}
      {CONCEPTUAL_HOTSPOTS.map((spot) => {
        const isActive = activeHotspot?.id === spot.id;
        return (
          <Html key={spot.id} position={spot.position} center distanceFactor={9}>
            <button
              type="button"
              onClick={() => onSelectHotspot(spot)}
              className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                isActive
                  ? "border-teal-300 bg-[#092238] text-white scale-105"
                  : "border-white/80 bg-white/95 text-[#092238] hover:bg-[#176b87] hover:text-white"
              }`}
              aria-label={`Inspect ${spot.label}`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isActive ? "bg-[#29a9a1]" : "bg-[#176b87] group-hover:bg-white"
                }`}
              />
              <span className="whitespace-nowrap">{spot.label}</span>
            </button>
          </Html>
        );
      })}
    </group>
  );
}

interface HospitalSceneProps {
  activeHotspot: FacilityHotspot | null;
  onSelectHotspot: (hotspot: FacilityHotspot) => void;
  reducedMotion: boolean;
}

export default function HospitalScene({
  activeHotspot,
  onSelectHotspot,
  reducedMotion,
}: HospitalSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [4.8, 2.8, 6.6], fov: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#eef5f8"]} />
      <ambientLight intensity={0.95} />
      <directionalLight
        position={[6, 9, 6]}
        intensity={1.65}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <ShivPlazaExteriorModel
        activeHotspot={activeHotspot}
        onSelectHotspot={onSelectHotspot}
        reducedMotion={reducedMotion}
      />
      <Environment preset="city" />
      <CameraRig activeHotspot={activeHotspot} reducedMotion={reducedMotion} />
      <OrbitControls
        enablePan={false}
        minDistance={4.0}
        maxDistance={10.5}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.15}
      />
    </Canvas>
  );
}
