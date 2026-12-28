import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const getThemeColors = () => {
  const isLight = document.documentElement.dataset.theme === 'light';
  return {
    wire: isLight ? 0x2563eb : 0x60a5fa,
    core: isLight ? 0x1d4ed8 : 0x3b82f6,
    ring: isLight ? 0x3b82f6 : 0x93c5fd,
    nodes: isLight ? 0x1e40af : 0xbfdbfe,
    particles: isLight ? 0x60a5fa : 0x3b82f6,
    wireOpacity: isLight ? 0.42 : 0.34,
    coreOpacity: isLight ? 0.22 : 0.18,
  };
};

/**
 * Interactive Three.js geometric constellation placed beside the hero headline.
 * Adapts to light/dark themes, responds to cursor movement & drag, and
 * respects prefers-reduced-motion.
 */
export const Hero3DScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 6.0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const colors = getThemeColors();
    const root = new THREE.Group();
    scene.add(root);

    // Outer icosahedron wireframe
    const icoGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: colors.wire,
      wireframe: true,
      transparent: true,
      opacity: colors.wireOpacity,
    });
    const outerMesh = new THREE.Mesh(icoGeo, wireMat);
    root.add(outerMesh);

    // Vertex nodes on the icosahedron
    const nodeMat = new THREE.PointsMaterial({
      color: colors.nodes,
      size: 0.065,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const nodes = new THREE.Points(icoGeo, nodeMat);
    root.add(nodes);

    // Inner counter-rotating octahedron core
    const coreGeo = new THREE.OctahedronGeometry(0.68, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: colors.core,
      wireframe: true,
      transparent: true,
      opacity: colors.coreOpacity,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // Orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.78, 0.011, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: colors.ring,
      transparent: true,
      opacity: 0.34,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    root.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.98, 0.009, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: colors.wire,
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.32;
    root.add(ring2);

    // Ambient floating particles (kept well inside the frustum)
    const particleCount = 56;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.85 + Math.random() * 0.65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3),
    );
    const particleMat = new THREE.PointsMaterial({
      color: colors.particles,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer interaction state
    let targetX = 0;
    let targetY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      targetY = nx * 0.7;
      targetX = ny * 0.55;

      if (isDragging) {
        dragOffsetY += (event.clientX - lastPointerX) * 0.008;
        dragOffsetX += (event.clientY - lastPointerY) * 0.008;
        lastPointerX = event.clientX;
        lastPointerY = event.clientY;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    // Resize handling: adjust camera distance so the model never clips
    const updateSize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;
      const aspect = width / height;
      camera.aspect = aspect;
      camera.position.z = aspect < 1 ? 6.0 / aspect : 6.0;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    updateSize();

    // Sync colors when light/dark theme toggles
    const themeObserver = new MutationObserver(() => {
      const next = getThemeColors();
      wireMat.color.setHex(next.wire);
      wireMat.opacity = next.wireOpacity;
      coreMat.color.setHex(next.core);
      coreMat.opacity = next.coreOpacity;
      ringMat1.color.setHex(next.ring);
      ringMat2.color.setHex(next.wire);
      nodeMat.color.setHex(next.nodes);
      particleMat.color.setHex(next.particles);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let frameId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      root.rotation.y += (targetY + dragOffsetY + elapsed * 0.22 - root.rotation.y) * 0.06;
      root.rotation.x += (targetX + dragOffsetX + Math.sin(elapsed * 0.45) * 0.12 - root.rotation.x) * 0.06;

      coreMesh.rotation.y = -elapsed * 0.45;
      coreMesh.rotation.x = elapsed * 0.3;
      ring1.rotation.z = elapsed * 0.18;
      ring2.rotation.z = -elapsed * 0.14;
      particles.rotation.y = elapsed * 0.06;

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    if (reducedMotion) {
      root.rotation.set(0.25, 0.45, 0);
      renderer.render(scene, camera);
    } else {
      frameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);

      icoGeo.dispose();
      wireMat.dispose();
      nodeMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-[260px] w-full cursor-grab active:cursor-grabbing sm:h-[320px] lg:h-[370px]"
    />
  );
};
