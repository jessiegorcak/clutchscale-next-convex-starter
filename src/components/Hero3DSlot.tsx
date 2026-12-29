"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ThreeDSlotProps {
  slotId?: string;
  headline?: string;
  sublabel?: string;
  accentColor?: string;
  heightClass?: string;
  children?: React.ReactNode;
}

/**
 * Drop-in 3D / Three.js Slot.
 * Renders a procedural interactive Three.js orbital geometry scene by default.
 * Swap in a custom GLTF model, React Three Fiber canvas, or Signature 3D Kit scene via children.
 */
export function Hero3DSlot({
  slotId = "hero-3d-slot",
  headline = "Interactive 3D Viewport Slot",
  sublabel = "Three.js WebGL · Ready for custom GLTF / Signature 3D Kit scenes",
  accentColor = "#38bdf8",
  heightClass = "h-[380px] md:h-[440px]",
  children,
}: ThreeDSlotProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    if (children) return;
    const container = mountRef.current;
    if (!container) return;

    let frameId = 0;
    let disposed = false;
    let cleanupFn: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed || !container) return;

        const width = container.clientWidth || 640;
        const height = container.clientHeight || 400;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.z = 5.2;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        const icoGeo = new THREE.IcosahedronGeometry(1.45, 1);
        const wireMat = new THREE.MeshStandardMaterial({
          color: accentColor,
          wireframe: true,
          emissive: accentColor,
          emissiveIntensity: 0.35,
          roughness: 0.2,
          metalness: 0.8,
        });
        const core = new THREE.Mesh(icoGeo, wireMat);
        group.add(core);

        const ringGeo = new THREE.TorusGeometry(2.15, 0.035, 16, 96);
        const ringMat = new THREE.MeshStandardMaterial({
          color: "#818cf8",
          emissive: "#6366f1",
          emissiveIntensity: 0.45,
          metalness: 0.9,
          roughness: 0.15,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.6;
        group.add(ring);

        const ambient = new THREE.AmbientLight(0xffffff, 0.7);
        const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
        keyLight.position.set(4, 5, 5);
        scene.add(ambient, keyLight);

        setWebglReady(true);

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || 640;
          const h = container.clientHeight || 400;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        const animate = () => {
          if (disposed) return;
          frameId = requestAnimationFrame(animate);
          core.rotation.y += 0.0055;
          core.rotation.x += 0.0025;
          ring.rotation.z -= 0.004;
          renderer.render(scene, camera);
        };
        animate();

        cleanupFn = () => {
          window.removeEventListener("resize", onResize);
          cancelAnimationFrame(frameId);
          icoGeo.dispose();
          wireMat.dispose();
          ringGeo.dispose();
          ringMat.dispose();
          renderer.dispose();
        };
      } catch {
        setWebglReady(false);
      }
    })();

    return () => {
      disposed = true;
      if (cleanupFn) cleanupFn();
    };
  }, [accentColor, children]);

  return (
    <div
      data-slot={slotId}
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950/80 shadow-2xl`}
    >
      {children ? (
        children
      ) : (
        <div ref={mountRef} className="h-full w-full" aria-label={headline} />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-4 py-3 text-xs text-slate-300">
        <div>
          <span className="font-semibold text-white">{headline}</span>
          <span className="ml-2 text-slate-400">{sublabel}</span>
        </div>
        <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
          {webglReady ? "WebGL Live" : "3D Slot Ready"}
        </span>
      </div>
    </div>
  );
}
