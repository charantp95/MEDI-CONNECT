"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export interface AnatomyHotspot {
  id: string;
  label: string;
  value: string;
  detail: string;
  position: [number, number, number];
  color: string;
}

export const HOTSPOTS: AnatomyHotspot[] = [
  {
    id: "heart-rate",
    label: "Heart Rate",
    value: "72 bpm",
    detail: "Normal sinus rhythm · Left ventricle",
    position: [0.38, -0.18, 0.54],
    color: "#FF7A59",
  },
  {
    id: "neural",
    label: "Neural Impulse",
    value: "98 m/s",
    detail: "Cerebral & cervical nerve conduction",
    position: [-0.52, 0.92, 0.05],
    color: "#38BDF8",
  },
  {
    id: "spo2",
    label: "SpO2",
    value: "98.5%",
    detail: "Optimal arterial oxygenation",
    position: [-0.62, -0.25, 0.28],
    color: "#0E7C86",
  },
  {
    id: "bp",
    label: "BP",
    value: "116/70",
    detail: "mmHg · Aortic arch outflow",
    position: [0.34, 0.56, 0.22],
    color: "#FF7A59",
  },
];

function ResponsiveAnatomyRig({ children }: { children: React.ReactNode }) {
  const { viewport } = useThree();
  const scale = useMemo(() => {
    const minDim = Math.min(viewport.width, viewport.height);
    return THREE.MathUtils.clamp(minDim / 3.9, 0.58, 0.98);
  }, [viewport.width, viewport.height]);

  return <group scale={scale}>{children}</group>;
}

/**
 * Anatomically sculpted human heart:
 * - Asymmetric left/right ventricular mass with interventricular sulcus
 * - Left & right auricles/atria
 * - Ascending aorta, aortic arch, 3 supra-aortic trunks, descending aorta
 * - Bifurcating pulmonary trunk (left/right pulmonary arteries)
 * - Superior & inferior vena cava
 * - Branching anterior coronary artery tree (LAD + circumflex)
 */
function RealisticHumanHeart({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const ventricleGeom = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.56, 56, 56);
    const pos = geom.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const yNorm = THREE.MathUtils.clamp((v.y + 0.56) / 1.12, 0, 1);
      // Asymmetric tapering toward the cardiac apex (pointing left-inferior-anterior)
      const taper = 0.34 + 0.72 * Math.pow(yNorm, 0.55);
      v.x *= taper * 0.96;
      v.z *= taper * 0.78;
      v.y *= 1.24;
      // Interventricular groove indentation along anterior-inferior axis
      const groove = Math.exp(-Math.pow((v.x - 0.04) * 5.2, 2)) * (v.z > 0 ? 0.055 : 0.03);
      v.z -= groove;
      // Tilt apex toward anatomical left (+x in viewer)
      v.x += (1 - yNorm) * 0.19;
      v.z += (1 - yNorm) * 0.06;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  const tubes = useMemo(() => {
    const makeTube = (pts: THREE.Vector3[], r: number, segs = 28) =>
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), segs, r, 16, false);

    return {
      aorta: makeTube(
        [
          new THREE.Vector3(-0.04, 0.36, 0.04),
          new THREE.Vector3(-0.09, 0.68, 0.08),
          new THREE.Vector3(0.06, 0.88, 0.0),
          new THREE.Vector3(0.24, 0.76, -0.14),
          new THREE.Vector3(0.2, 0.15, -0.26),
        ],
        0.105,
        36
      ),
      brachiocephalic: makeTube(
        [new THREE.Vector3(-0.02, 0.82, 0.03), new THREE.Vector3(-0.09, 1.06, 0.04)],
        0.038,
        14
      ),
      leftCarotid: makeTube(
        [new THREE.Vector3(0.06, 0.87, -0.01), new THREE.Vector3(0.07, 1.1, -0.02)],
        0.032,
        14
      ),
      leftSubclavian: makeTube(
        [new THREE.Vector3(0.15, 0.84, -0.07), new THREE.Vector3(0.22, 1.04, -0.11)],
        0.032,
        14
      ),
      pulmonaryMain: makeTube(
        [
          new THREE.Vector3(0.06, 0.32, 0.18),
          new THREE.Vector3(0.14, 0.56, 0.15),
          new THREE.Vector3(0.2, 0.62, 0.06),
        ],
        0.082,
        20
      ),
      pulmonaryLeft: makeTube(
        [new THREE.Vector3(0.18, 0.6, 0.08), new THREE.Vector3(0.46, 0.64, -0.02)],
        0.056,
        16
      ),
      pulmonaryRight: makeTube(
        [new THREE.Vector3(0.16, 0.58, 0.06), new THREE.Vector3(-0.24, 0.58, -0.06)],
        0.054,
        16
      ),
      svc: makeTube(
        [new THREE.Vector3(-0.32, 0.32, -0.04), new THREE.Vector3(-0.34, 0.88, -0.06)],
        0.078,
        18
      ),
      ivc: makeTube(
        [new THREE.Vector3(-0.26, -0.28, -0.12), new THREE.Vector3(-0.28, -0.62, -0.14)],
        0.075,
        14
      ),
      // Coronary arteries (LAD + Diagonal + Circumflex)
      lad: makeTube(
        [
          new THREE.Vector3(-0.02, 0.38, 0.36),
          new THREE.Vector3(0.05, 0.14, 0.42),
          new THREE.Vector3(0.14, -0.18, 0.35),
          new THREE.Vector3(0.22, -0.5, 0.18),
        ],
        0.017,
        24
      ),
      diag1: makeTube(
        [
          new THREE.Vector3(0.05, 0.14, 0.42),
          new THREE.Vector3(0.24, -0.04, 0.36),
          new THREE.Vector3(0.36, -0.24, 0.22),
        ],
        0.012,
        16
      ),
      diag2: makeTube(
        [
          new THREE.Vector3(0.12, -0.1, 0.37),
          new THREE.Vector3(-0.08, -0.22, 0.35),
          new THREE.Vector3(-0.2, -0.38, 0.22),
        ],
        0.011,
        16
      ),
    };
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    const cycle = (t * 1.15) % 1;
    const lub = Math.exp(-Math.pow((cycle - 0.15) * 14, 2)) * 0.055;
    const dub = Math.exp(-Math.pow((cycle - 0.32) * 16, 2)) * 0.036;
    groupRef.current.scale.setScalar(0.86 * (1 + lub + dub));
    // Gentle anatomical breathing sway, always facing forward
    groupRef.current.rotation.y = 0.14 + Math.sin(t * 0.48) * 0.12;
  });

  return (
    <group
      ref={groupRef}
      position={[0.06, -0.18, 0.12]}
      rotation={[0.04, 0.14, 0]}
      scale={0.86}
    >
      {/* Ventricular Myocardium */}
      <mesh geometry={ventricleGeom} castShadow>
        <meshPhysicalMaterial
          color="#d12335"
          emissive="#4a0912"
          emissiveIntensity={0.28}
          roughness={0.24}
          metalness={0.04}
          clearcoat={0.9}
          clearcoatRoughness={0.16}
        />
      </mesh>

      {/* Right Atrium + Auricle */}
      <mesh position={[-0.31, 0.34, 0.06]} scale={[0.25, 0.23, 0.22]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshPhysicalMaterial color="#b91c2c" roughness={0.26} clearcoat={0.85} />
      </mesh>

      {/* Left Atrium + Auricle */}
      <mesh position={[0.22, 0.36, -0.02]} scale={[0.22, 0.2, 0.2]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshPhysicalMaterial color="#b91c2c" roughness={0.26} clearcoat={0.85} />
      </mesh>

      {/* Aorta & Supra-aortic Arch Branches */}
      <mesh geometry={tubes.aorta}>
        <meshPhysicalMaterial color="#dc2f40" roughness={0.24} clearcoat={0.85} />
      </mesh>
      <mesh geometry={tubes.brachiocephalic}>
        <meshPhysicalMaterial color="#dc2f40" roughness={0.24} clearcoat={0.85} />
      </mesh>
      <mesh geometry={tubes.leftCarotid}>
        <meshPhysicalMaterial color="#dc2f40" roughness={0.24} clearcoat={0.85} />
      </mesh>
      <mesh geometry={tubes.leftSubclavian}>
        <meshPhysicalMaterial color="#dc2f40" roughness={0.24} clearcoat={0.85} />
      </mesh>

      {/* Pulmonary Trunk & Arteries */}
      <mesh geometry={tubes.pulmonaryMain}>
        <meshPhysicalMaterial
          color="#2563eb"
          emissive="#0e7c86"
          emissiveIntensity={0.35}
          roughness={0.28}
          clearcoat={0.8}
        />
      </mesh>
      <mesh geometry={tubes.pulmonaryLeft}>
        <meshPhysicalMaterial color="#2563eb" emissive="#0e7c86" emissiveIntensity={0.3} roughness={0.28} />
      </mesh>
      <mesh geometry={tubes.pulmonaryRight}>
        <meshPhysicalMaterial color="#2563eb" emissive="#0e7c86" emissiveIntensity={0.3} roughness={0.28} />
      </mesh>

      {/* Vena Cava */}
      <mesh geometry={tubes.svc}>
        <meshPhysicalMaterial color="#1d4ed8" emissive="#0e7c86" emissiveIntensity={0.3} roughness={0.28} />
      </mesh>
      <mesh geometry={tubes.ivc}>
        <meshPhysicalMaterial color="#1d4ed8" emissive="#0e7c86" emissiveIntensity={0.3} roughness={0.28} />
      </mesh>

      {/* Coronary Artery Tree */}
      <mesh geometry={tubes.lad}>
        <meshStandardMaterial color="#ff7a59" emissive="#e11d48" emissiveIntensity={0.5} />
      </mesh>
      <mesh geometry={tubes.diag1}>
        <meshStandardMaterial color="#ff7a59" emissive="#e11d48" emissiveIntensity={0.45} />
      </mesh>
      <mesh geometry={tubes.diag2}>
        <meshStandardMaterial color="#ff7a59" emissive="#e11d48" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Full Nervous System matching the reference:
 * - Glowing cerebral hemispheres + brainstem
 * - Full cervical-thoracic-lumbar spinal cord + vertebrae rings
 * - Cranial/cervical nerve arborization
 * - Bilateral brachial plexus + thoracic intercostal nerves + translucent ribcage
 */
function CompleteNervousSystem({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const nerveGeometries = useMemo(() => {
    const makeCurve = (pts: THREE.Vector3[], radius: number) =>
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, radius, 8, false);

    const paths: THREE.TubeGeometry[] = [
      // Central Spinal Cord (Cervical -> Lumbar)
      makeCurve(
        [
          new THREE.Vector3(0, 1.38, -0.34),
          new THREE.Vector3(0, 0.85, -0.44),
          new THREE.Vector3(0, 0.1, -0.48),
          new THREE.Vector3(0, -0.7, -0.44),
          new THREE.Vector3(0, -1.28, -0.38),
        ],
        0.026
      ),
      // Left & Right Vagus / Carotid Cranial Nerves (neck & head arborization)
      makeCurve(
        [
          new THREE.Vector3(-0.04, 0.85, -0.4),
          new THREE.Vector3(-0.16, 1.15, -0.25),
          new THREE.Vector3(-0.24, 1.48, -0.18),
        ],
        0.013
      ),
      makeCurve(
        [
          new THREE.Vector3(0.04, 0.85, -0.4),
          new THREE.Vector3(0.16, 1.15, -0.25),
          new THREE.Vector3(0.24, 1.48, -0.18),
        ],
        0.013
      ),
      // Bilateral Brachial Plexus (Shoulders & Arms)
      makeCurve(
        [
          new THREE.Vector3(0, 0.72, -0.44),
          new THREE.Vector3(-0.46, 0.66, -0.26),
          new THREE.Vector3(-0.92, 0.42, -0.05),
          new THREE.Vector3(-1.12, -0.18, 0.1),
          new THREE.Vector3(-1.18, -0.78, 0.16),
        ],
        0.016
      ),
      makeCurve(
        [
          new THREE.Vector3(0, 0.72, -0.44),
          new THREE.Vector3(0.46, 0.66, -0.26),
          new THREE.Vector3(0.92, 0.42, -0.05),
          new THREE.Vector3(1.12, -0.18, 0.1),
          new THREE.Vector3(1.18, -0.78, 0.16),
        ],
        0.016
      ),
      // Secondary Brachial Branches
      makeCurve(
        [
          new THREE.Vector3(-0.46, 0.66, -0.26),
          new THREE.Vector3(-0.78, 0.34, 0.04),
          new THREE.Vector3(-0.92, -0.15, 0.2),
        ],
        0.01
      ),
      makeCurve(
        [
          new THREE.Vector3(0.46, 0.66, -0.26),
          new THREE.Vector3(0.78, 0.34, 0.04),
          new THREE.Vector3(0.92, -0.15, 0.2),
        ],
        0.01
      ),
    ];

    // Thoracic Intercostal Nerves (4 bilateral pairs)
    [-0.55, -0.22, 0.1, 0.4].forEach((y) => {
      paths.push(
        makeCurve(
          [
            new THREE.Vector3(0, y, -0.46),
            new THREE.Vector3(-0.48, y - 0.05, -0.22),
            new THREE.Vector3(-0.78, y - 0.12, 0.16),
          ],
          0.01
        ),
        makeCurve(
          [
            new THREE.Vector3(0, y, -0.46),
            new THREE.Vector3(0.48, y - 0.05, -0.22),
            new THREE.Vector3(0.78, y - 0.12, 0.16),
          ],
          0.01
        )
      );
    });

    // Lower Lumbar / Sciatic Roots
    paths.push(
      makeCurve(
        [
          new THREE.Vector3(0, -1.0, -0.42),
          new THREE.Vector3(-0.26, -1.24, -0.24),
          new THREE.Vector3(-0.36, -1.48, -0.1),
        ],
        0.014
      ),
      makeCurve(
        [
          new THREE.Vector3(0, -1.0, -0.42),
          new THREE.Vector3(0.26, -1.24, -0.24),
          new THREE.Vector3(0.36, -1.48, -0.1),
        ],
        0.014
      )
    );

    return paths;
  }, []);

  const vertebrae = useMemo(
    () => Array.from({ length: 12 }, (_, i) => -1.1 + i * 0.21),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.35) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Glowing Cerebral Hemispheres */}
      <group position={[0, 1.48, -0.26]}>
        <mesh position={[-0.14, 0.04, 0]} scale={[0.2, 0.24, 0.26]}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#0EA5E9"
            emissiveIntensity={1.1}
            transparent
            opacity={0.42}
            wireframe
          />
        </mesh>
        <mesh position={[0.14, 0.04, 0]} scale={[0.2, 0.24, 0.26]}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#0EA5E9"
            emissiveIntensity={1.1}
            transparent
            opacity={0.42}
            wireframe
          />
        </mesh>
      </group>

      {/* Neural Pathways */}
      {nerveGeometries.map((geom, i) => (
        <mesh key={i} geometry={geom}>
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#0E7C86"
            emissiveIntensity={1.55}
            transparent
            opacity={0.82}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Vertebral Column */}
      {vertebrae.map((y, idx) => (
        <mesh key={idx} position={[0, y, -0.45]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.095, 0.02, 10, 22]} />
          <meshStandardMaterial
            color="#BAE6FD"
            emissive="#0EA5E9"
            emissiveIntensity={0.8}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}

      {/* Translucent Ribcage Silhouette */}
      {[-0.42, -0.14, 0.14, 0.42].map((y, idx) => (
        <mesh
          key={`rib-${idx}`}
          position={[0, y, -0.08]}
          rotation={[Math.PI / 2.15, 0, 0]}
        >
          <torusGeometry args={[0.82 - idx * 0.05, 0.011, 10, 48]} />
          <meshStandardMaterial
            color="#7DD3FC"
            emissive="#0E7C86"
            emissiveIntensity={0.55}
            transparent
            opacity={0.28}
          />
        </mesh>
      ))}
    </group>
  );
}

function HotspotMarker({
  hotspot,
  active,
  onSelect,
}: {
  hotspot: AnatomyHotspot;
  active: boolean;
  onSelect: (spot: AnatomyHotspot) => void;
}) {
  return (
    <group position={hotspot.position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(hotspot);
        }}
      >
        <sphereGeometry args={[active ? 0.07 : 0.052, 16, 16]} />
        <meshStandardMaterial
          color={hotspot.color}
          emissive={hotspot.color}
          emissiveIntensity={active ? 2.4 : 1.4}
        />
      </mesh>
      <Html center distanceFactor={7.2} zIndexRange={[20, 0]}>
        <button
          type="button"
          onClick={() => onSelect(hotspot)}
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold shadow-lg backdrop-blur-md transition-transform hover:scale-105 ${
            active
              ? "border-white bg-[#0E7C86] text-white scale-105"
              : "border-white/50 bg-white/85 text-[#1F2A37] dark:border-white/25 dark:bg-[#0B1220]/85 dark:text-white"
          }`}
        >
          <span
            className="h-2 w-2 rounded-full shrink-0"
            style={{ backgroundColor: hotspot.color }}
          />
          <span>{hotspot.label}</span>
          <span
            className={
              active
                ? "font-bold text-white"
                : "font-bold text-[#0E7C86] dark:text-[#3CCAD6]"
            }
          >
            {hotspot.value}
          </span>
        </button>
      </Html>
    </group>
  );
}

export function AnatomyScene({
  selectedHotspot,
  onSelectHotspot,
  reducedMotion,
}: {
  selectedHotspot: AnatomyHotspot | null;
  onSelectHotspot: (spot: AnatomyHotspot) => void;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.08, 5.2], fov: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 5]} intensity={1.85} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={1.6} color="#38BDF8" />
      <pointLight position={[2, -2, 2]} intensity={1.2} color="#FF7A59" />

      <ResponsiveAnatomyRig>
        <Float
          speed={reducedMotion ? 0 : 1.15}
          rotationIntensity={0}
          floatIntensity={reducedMotion ? 0 : 0.14}
        >
          <group>
            <RealisticHumanHeart reducedMotion={reducedMotion} />
            <CompleteNervousSystem reducedMotion={reducedMotion} />
            {HOTSPOTS.map((spot) => (
              <HotspotMarker
                key={spot.id}
                hotspot={spot}
                active={selectedHotspot?.id === spot.id}
                onSelect={onSelectHotspot}
              />
            ))}
          </group>
        </Float>
      </ResponsiveAnatomyRig>

      {!reducedMotion && (
        <Sparkles
          count={36}
          scale={[3.2, 3.2, 2.0]}
          size={1.9}
          speed={0.35}
          color="#38BDF8"
          opacity={0.55}
        />
      )}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </Canvas>
  );
}
