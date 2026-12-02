"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Shows a product's 3D model (a GLB file from Shopify's CDN). Drag or swipe to turn it,
 * pinch or scroll to zoom. It turns slowly on its own until the shopper touches it.
 * Must be rendered inside <Suspense> (the model streams in) and an error boundary.
 */
export function ModelViewerScene({ url, label }: { url: string; label: string }) {
  return (
    <Canvas
      role="img"
      aria-label={label}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.9, 4.2], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <hemisphereLight args={["#fff6e5", "#0b1a33", 1.1]} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#c9a66b" />
      <Model url={url} />
      <Controls />
    </Canvas>
  );
}

/** Centres the model and scales it to fit a 1.3-unit box, whatever size it was exported at. */
function Model({ url }: { url: string }) {
  const gltf = useLoader(GLTFLoader, url);
  const { scene, scale, offset } = useMemo(() => {
    const scene = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const scale = 1.3 / Math.max(size.x, size.y, size.z, 0.001);
    const centre = box.getCenter(new THREE.Vector3());
    return { scene, scale, offset: centre.multiplyScalar(-scale) };
  }, [gltf]);

  return (
    <group position={offset} scale={scale}>
      <primitive object={scene} />
    </group>
  );
}

function Controls() {
  const { camera, gl } = useThree();
  const controls = useRef<OrbitControls | null>(null);

  useEffect(() => {
    const c = new OrbitControls(camera, gl.domElement);
    c.enableDamping = true;
    c.enablePan = false;
    c.minDistance = 2.2;
    c.maxDistance = 6;
    c.autoRotate = true;
    c.autoRotateSpeed = 1.2;
    // Stop the slow spin for good once the shopper takes over.
    const stopSpin = () => (c.autoRotate = false);
    c.addEventListener("start", stopSpin);
    controls.current = c;
    return () => {
      c.removeEventListener("start", stopSpin);
      c.dispose();
      controls.current = null;
    };
  }, [camera, gl]);

  useFrame((_, delta) => controls.current?.update(delta));
  return null;
}
