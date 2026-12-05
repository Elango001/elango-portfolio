"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroTesseract() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- 1. Scene, Camera, Renderer ---
    const scene = new THREE.Scene();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 340;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // --- 2. 4D Hypercube (Tesseract) Geometry Math ---
    // 16 4D Vertices: (±1, ±1, ±1, ±1)
    const baseVertices4D: number[][] = [];
    for (let i = 0; i < 16; i++) {
      baseVertices4D.push([
        i & 1 ? 1 : -1,
        i & 2 ? 1 : -1,
        i & 4 ? 1 : -1,
        i & 8 ? 1 : -1,
      ]);
    }

    // 32 4D Edges: Connect vertices differing in exactly 1 sign (Hamming distance 1)
    const edges: [number, number][] = [];
    for (let i = 0; i < 16; i++) {
      for (let j = i + 1; j < 16; j++) {
        const diff = i ^ j;
        if ((diff & (diff - 1)) === 0) {
          edges.push([i, j]);
        }
      }
    }

    // --- 3. Three.js Meshes & Materials ---
    const isDarkInitial = document.documentElement.classList.contains("dark");
    const mintColorHex = isDarkInitial ? 0x00ffc2 : 0x00634b;
    const glowColorHex = isDarkInitial ? 0x20e7b7 : 0x004735;

    // Materials
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: mintColorHex,
      transparent: true,
      opacity: isDarkInitial ? 0.8 : 0.65,
      linewidth: 1.5,
    });

    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: glowColorHex,
    });

    const coreMaterial = new THREE.MeshBasicMaterial({
      color: mintColorHex,
      wireframe: true,
      transparent: true,
      opacity: isDarkInitial ? 0.18 : 0.12,
    });

    // 3D Objects Group
    const tesseractGroup = new THREE.Group();
    scene.add(tesseractGroup);

    // Central pulsing geometric core (octahedron)
    const coreGeo = new THREE.OctahedronGeometry(0.45, 1);
    const coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
    tesseractGroup.add(coreMesh);

    // 16 Vertex Node Spheres batched into a single InstancedMesh draw call
    const nodeGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const nodeInstancedMesh = new THREE.InstancedMesh(nodeGeo, nodeMaterial, 16);
    tesseractGroup.add(nodeInstancedMesh);
    const dummyMatrix = new THREE.Matrix4();

    // 32 Line Edges Buffer Geometry (32 edges * 2 points * 3 coords = 192 floats)
    const edgePositions = new Float32Array(edges.length * 2 * 3);
    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(edgePositions, 3)
    );
    const edgeLines = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    tesseractGroup.add(edgeLines);

    // --- 4. Interactive Mouse Tilt & Parallax ---
    let mouseX = 0;
    let mouseY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltX = y * 0.8;
      targetTiltY = x * 0.8;
    };

    const handleMouseLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    // --- 5. 4D Rotation & Projection Animation Loop ---
    let angleXW = 0;
    let angleYZ = 0;
    let angleXZ = 0;
    let animFrameId = 0;
    let frameTimerId: ReturnType<typeof setTimeout> | null = null;
    let isDisposed = false;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const projected3D: THREE.Vector3[] = Array.from(
      { length: 16 },
      () => new THREE.Vector3()
    );

    const renderFrame = (advanceAngles: boolean) => {
      if (advanceAngles) {
        angleXW += 0.018;
        angleYZ += 0.013;
        angleXZ += 0.009;
      }

      const cosXW = Math.cos(angleXW);
      const sinXW = Math.sin(angleXW);

      const cosYZ = Math.cos(angleYZ);
      const sinYZ = Math.sin(angleYZ);

      const cosXZ = Math.cos(angleXZ);
      const sinXZ = Math.sin(angleXZ);

      const d = 2.4; // 4D camera projection distance

      // Project all 16 4D vertices into 3D
      for (let i = 0; i < 16; i++) {
        const [x0, y0, z0, w0] = baseVertices4D[i];

        // 1. Rotate in X-W plane
        const x1 = x0 * cosXW - w0 * sinXW;
        const w1 = x0 * sinXW + w0 * cosXW;

        // 2. Rotate in Y-Z plane
        const y2 = y0 * cosYZ - z0 * sinYZ;
        const z2 = y0 * sinYZ + z0 * cosYZ;

        // 3. Rotate in X-Z plane
        const x3 = x1 * cosXZ - z2 * sinXZ;
        const z3 = x1 * sinXZ + z2 * cosXZ;
        const y3 = y2;
        const w3 = w1;

        // 4. Perspective Projection 4D -> 3D
        const scale = 1.35 / (d - w3);
        const pX = x3 * scale;
        const pY = y3 * scale;
        const pZ = z3 * scale;

        projected3D[i].set(pX, pY, pZ);

        // Update vertex instance matrix
        dummyMatrix.makeTranslation(pX, pY, pZ);
        nodeInstancedMesh.setMatrixAt(i, dummyMatrix);
      }
      nodeInstancedMesh.instanceMatrix.needsUpdate = true;

      // Update 32 edge line positions
      const posArray = edgeGeometry.attributes.position.array as Float32Array;
      let ptr = 0;
      for (let e = 0; e < edges.length; e++) {
        const p1 = projected3D[edges[e][0]];
        const p2 = projected3D[edges[e][1]];

        posArray[ptr++] = p1.x;
        posArray[ptr++] = p1.y;
        posArray[ptr++] = p1.z;

        posArray[ptr++] = p2.x;
        posArray[ptr++] = p2.y;
        posArray[ptr++] = p2.z;
      }
      edgeGeometry.attributes.position.needsUpdate = true;

      // Pulse central core
      if (advanceAngles) {
        coreMesh.rotation.x += 0.015;
        coreMesh.rotation.y += 0.022;
      }
      const corePulse = 0.95 + Math.sin(angleXW * 2) * 0.12;
      coreMesh.scale.set(corePulse, corePulse, corePulse);

      // Smooth mouse tilt parallax
      mouseX += (targetTiltX - mouseX) * 0.05;
      mouseY += (targetTiltY - mouseY) * 0.05;
      tesseractGroup.rotation.x = mouseX;
      tesseractGroup.rotation.y = mouseY;

      // Real-time theme sync check
      const currentDark = document.documentElement.classList.contains("dark");
      const currentMintHex = currentDark ? 0x00ffc2 : 0x00634b;
      const currentGlowHex = currentDark ? 0x20e7b7 : 0x004735;

      if (edgeMaterial.color.getHex() !== currentMintHex) {
        edgeMaterial.color.setHex(currentMintHex);
        edgeMaterial.opacity = currentDark ? 0.8 : 0.65;
        nodeMaterial.color.setHex(currentGlowHex);
        coreMaterial.color.setHex(currentMintHex);
        coreMaterial.opacity = currentDark ? 0.18 : 0.12;
      }

      const renderStart = performance.now();
      renderer.render(scene, camera);
      return performance.now() - renderStart;
    };

    const scheduleNextFrame = (lastFrameMs = 0) => {
      if (isDisposed || !isVisible || document.hidden || prefersReducedMotion) {
        return;
      }
      // Pause continuous background rotation if WebGL frame rendering itself blocks >80ms (e.g., software WebGL)
      if (lastFrameMs > 80) {
        return;
      }
      const delayMs = Math.max(45, lastFrameMs * 3);
      frameTimerId = setTimeout(() => {
        if (!isDisposed && isVisible && !document.hidden) {
          animFrameId = requestAnimationFrame(animate);
        }
      }, delayMs);
    };

    const animate = () => {
      if (isDisposed || !isVisible || document.hidden) return;
      const frameMs = renderFrame(true);
      scheduleNextFrame(frameMs);
    };

    const initialFrameMs = renderFrame(false);
    if (!prefersReducedMotion) {
      scheduleNextFrame(initialFrameMs);
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          scheduleNextFrame();
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const handleVisibilityChange = () => {
      if (!document.hidden && isVisible) {
        scheduleNextFrame();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // --- 6. Resize Handling with ResizeObserver ---
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 380;
      const newHeight = container.clientHeight || 340;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);
    requestAnimationFrame(handleResize);

    // --- 7. Cleanup ---
    return () => {
      isDisposed = true;
      cancelAnimationFrame(animFrameId);
      if (frameTimerId !== null) clearTimeout(frameTimerId);
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      nodeGeo.dispose();
      nodeMaterial.dispose();
      coreGeo.dispose();
      coreMaterial.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      style={{ width: "100%", height: "340px" }}
      className="w-full max-w-[420px] h-[320px] sm:h-[350px] flex items-center justify-center relative select-none bg-transparent cursor-grab active:cursor-grabbing"
      aria-label="Interactive 4D Tesseract Animation"
    />
  );
}
