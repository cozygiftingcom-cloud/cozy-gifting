"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Brand colours, matching styles/tokens.css. */
const colours = {
  box: "#1f4f9c",
  gold: "#c9a66b",
  goldLight: "#e8cf9c",
  glow: "#ffe7b0",
  inside: "#f3e6cc",
};

/** [x, z, width, depth] of each box wall and of each ribbon band laid over it. */
const walls = [
  [0, 0.77, 1.6, 0.06],
  [0, -0.77, 1.6, 0.06],
  [0.77, 0, 0.06, 1.48],
  [-0.77, 0, 0.06, 1.48],
] as const;
const ribbons = [
  [0, 0.805, 0.22, 0.02],
  [0, -0.805, 0.22, 0.02],
  [0.805, 0, 0.02, 0.22],
  [-0.805, 0, 0.02, 0.22],
] as const;

type SceneProps = {
  /** 0 = closed, 1 = fully open. Read every frame, so it can change without re-rendering. */
  progress: React.RefObject<number>;
  /** Fewer sparkles and a lower pixel ratio on small or low-power devices. */
  lowPower: boolean;
};

/**
 * The hero's 3D gift box, built from simple shapes (no model download).
 * As `progress` rises the bow loosens, the lid lifts and tilts, and a warm light spills out.
 */
export function GiftBoxScene({ progress, lowPower, onReady }: SceneProps & { onReady?: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 1.4, 6.2], fov: 35 }}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: "low-power" }}
      onCreated={() => onReady?.()}
      style={{ touchAction: "pan-y" }}
    >
      <hemisphereLight args={["#fff6e5", "#0b1a33", 0.9]} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} />
      <pointLight position={[-4, 2, 3]} intensity={18} color={colours.gold} />
      <GiftBox progress={progress} />
      <Sparkles count={lowPower ? 24 : 60} progress={progress} />
    </Canvas>
  );
}

function GiftBox({ progress }: { progress: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const bow = useRef<THREE.Group>(null);
  const glow = useRef<THREE.PointLight>(null);
  const inside = useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>>(null);
  const eased = useRef(0);

  const materials = useMemo(
    () => ({
      box: new THREE.MeshStandardMaterial({ color: colours.box, roughness: 0.45, metalness: 0.05 }),
      lid: new THREE.MeshStandardMaterial({ color: colours.box, roughness: 0.42, metalness: 0.05 }),
      ribbon: new THREE.MeshStandardMaterial({ color: colours.goldLight, roughness: 0.32, metalness: 0.45 }),
      inside: new THREE.MeshStandardMaterial({
        color: colours.inside,
        emissive: colours.glow,
        emissiveIntensity: 0,
        roughness: 0.8,
      }),
    }),
    [],
  );
  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials]);

  useFrame((state, delta) => {
    // Ease towards the target so scroll jumps still look smooth.
    eased.current = THREE.MathUtils.damp(eased.current, progress.current ?? 0, 5, delta);
    const p = eased.current;
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.position.y = Math.sin(t * 1.1) * 0.08 - 0.25;
      group.current.rotation.y = 0.55 + Math.sin(t * 0.4) * 0.12 + state.pointer.x * 0.15;
      group.current.rotation.x = 0.12 + state.pointer.y * -0.06;
    }
    if (lid.current) {
      lid.current.position.y = 0.62 + p * 0.7;
      lid.current.rotation.z = p * 0.45;
      lid.current.position.x = p * -0.55;
    }
    if (bow.current) {
      // The ribbon "loosens": loops relax, then lift away with the lid.
      const loosen = THREE.MathUtils.smoothstep(p, 0, 0.5);
      bow.current.scale.setScalar(1 - loosen * 0.35);
      bow.current.rotation.y = loosen * 0.9;
    }
    const shine = THREE.MathUtils.smoothstep(p, 0.15, 1);
    if (glow.current) glow.current.intensity = shine * 6;
    if (inside.current) inside.current.material.emissiveIntensity = shine * 0.6;
  });

  return (
    <group ref={group}>
      {/* box body: four walls and a floor, so the warm inside shows when the lid lifts */}
      {walls.map(([x, z, w, d], i) => (
        <mesh key={i} material={materials.box} position={[x, 0, z]}>
          <boxGeometry args={[w, 1.2, d]} />
        </mesh>
      ))}
      <mesh material={materials.box} position={[0, -0.57, 0]}>
        <boxGeometry args={[1.6, 0.06, 1.6]} />
      </mesh>
      <mesh ref={inside} material={materials.inside} position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.48, 1.48]} />
      </mesh>
      {/* ribbon bands on the outside of each wall */}
      {ribbons.map(([x, z, w, d], i) => (
        <mesh key={i} material={materials.ribbon} position={[x, 0, z]}>
          <boxGeometry args={[w, 1.21, d]} />
        </mesh>
      ))}
      <pointLight ref={glow} position={[0, 0.55, 0]} color={colours.glow} intensity={0} distance={2.5} />

      {/* lid with bow */}
      <group ref={lid} position={[0, 0.62, 0]}>
        <mesh material={materials.lid}>
          <boxGeometry args={[1.74, 0.3, 1.74]} />
        </mesh>
        <mesh material={materials.ribbon}>
          <boxGeometry args={[0.23, 0.31, 1.76]} />
        </mesh>
        <mesh material={materials.ribbon}>
          <boxGeometry args={[1.76, 0.31, 0.23]} />
        </mesh>
        <group ref={bow} position={[0, 0.3, 0]}>
          <mesh material={materials.ribbon} position={[-0.32, 0.1, 0]} rotation={[0, 0, Math.PI / 5]}>
            <torusGeometry args={[0.28, 0.07, 16, 40]} />
          </mesh>
          <mesh material={materials.ribbon} position={[0.32, 0.1, 0]} rotation={[0, 0, -Math.PI / 5]}>
            <torusGeometry args={[0.28, 0.07, 16, 40]} />
          </mesh>
          <mesh material={materials.ribbon}>
            <sphereGeometry args={[0.12, 20, 20]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** Floating gold sparkles: the playful 15%. They rise faster as the gift opens. */
function Sparkles({ count, progress }: { count: number; progress: React.RefObject<number> }) {
  const points = useRef<THREE.Points>(null);
  const { geometry, material, speeds } = useMemo(() => {
    const random = seededRandom(7);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 5;
      positions[i * 3 + 1] = random() * 3 - 1.2;
      positions[i * 3 + 2] = (random() - 0.5) * 3;
      speeds[i] = 0.1 + random() * 0.25;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: colours.goldLight,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    return { geometry, material, speeds };
  }, [count]);
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((_, delta) => {
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const boost = 1 + (progress.current ?? 0) * 3;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) + speeds[i] * delta * boost;
      if (y > 1.9) y = -1.2;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });

  return <points ref={points} geometry={geometry} material={material} />;
}

/** Small deterministic random generator, so the sparkle layout is the same on every render. */
function seededRandom(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
