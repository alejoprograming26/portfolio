import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const getThemeColors = () => {
  const isLight = document.documentElement.dataset.theme === 'light';
  return {
    node: isLight ? 0x1d4ed8 : 0x60a5fa,
    seed: isLight ? 0x1e3a8a : 0xbfdbfe,
    edge: isLight ? 0x3b82f6 : 0x3b82f6,
    pulse: isLight ? 0x0284c7 : 0x93c5fd,
    edgeOpacity: isLight ? 0.42 : 0.36,
    nodeSize: isLight ? 0.11 : 0.105,
  };
};

interface EdgeDef {
  from: number;
  to: number;
  birthProgress: number;
}

/**
 * Progressive 3D neural network in Three.js.
 * Starts from a single seed node, spawns nodes and synapses one by one,
 * sends traveling pulses along active connections, and responds to cursor/drag.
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
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 5.85;

    const maxDpr = window.innerWidth < 640 ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    let currentColors = getThemeColors();
    const root = new THREE.Group();
    scene.add(root);

    // 1. Generate 38 neural nodes ordered from center outward (starting at 1 seed node)
    const NODE_COUNT = 38;
    const nodePositions: THREE.Vector3[] = [new THREE.Vector3(0, 0, 0)];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 1; i < NODE_COUNT; i++) {
      const t = i / (NODE_COUNT - 1);
      const radius = 0.58 + Math.pow(t, 0.72) * 1.62;
      const y = 1 - ((i % 19) / 18) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i * 2.1;

      nodePositions.push(
        new THREE.Vector3(
          Math.cos(theta) * rAtY * radius,
          y * radius * 0.92,
          Math.sin(theta) * rAtY * radius,
        ),
      );
    }

    // 2. Build progressive edges: each new node connects to 2-3 nearest existing nodes
    const edges: EdgeDef[] = [];
    for (let i = 1; i < NODE_COUNT; i++) {
      const candidates: { idx: number; dist: number }[] = [];
      for (let j = 0; j < i; j++) {
        candidates.push({
          idx: j,
          dist: nodePositions[i].distanceTo(nodePositions[j]),
        });
      }
      candidates.sort((a, b) => a.dist - b.dist);

      const links = i < 4 ? 1 : i < 14 ? 2 : 3;
      for (let k = 0; k < Math.min(links, candidates.length); k++) {
        edges.push({
          from: candidates[k].idx,
          to: i,
          birthProgress: i / NODE_COUNT + k * 0.015,
        });
      }
    }

    // 3. Individual node meshes so each one pops in smoothly from 0 -> 1
    const nodeGeo = new THREE.SphereGeometry(0.052, 8, 8);
    const seedMat = new THREE.MeshBasicMaterial({ color: currentColors.seed });
    const nodeMat = new THREE.MeshBasicMaterial({
      color: currentColors.node,
      transparent: true,
      opacity: 0.92,
    });

    const nodeMeshes: THREE.Mesh[] = nodePositions.map((pos, idx) => {
      const mesh = new THREE.Mesh(nodeGeo, idx === 0 ? seedMat : nodeMat);
      mesh.position.copy(pos);
      mesh.scale.setScalar(idx === 0 ? 1.35 : 0.001);
      root.add(mesh);
      return mesh;
    });

    // Subtle halo ring around the initial seed node
    const seedRingGeo = new THREE.RingGeometry(0.095, 0.125, 24);
    const seedRingMat = new THREE.MeshBasicMaterial({
      color: currentColors.pulse,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const seedRing = new THREE.Mesh(seedRingGeo, seedRingMat);
    root.add(seedRing);

    // 4. Dynamic edge LineSegments updated progressively per frame
    const edgePositions = new Float32Array(edges.length * 6);
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(edgePositions, 3),
    );
    edgeGeo.setDrawRange(0, 0);

    const edgeMat = new THREE.LineBasicMaterial({
      color: currentColors.edge,
      transparent: true,
      opacity: currentColors.edgeOpacity,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    root.add(edgeLines);

    // 5. Traveling data pulses moving along active synapses
    const PULSE_COUNT = 16;
    const pulsePositions = new Float32Array(PULSE_COUNT * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(pulsePositions, 3),
    );
    const pulseMat = new THREE.PointsMaterial({
      color: currentColors.pulse,
      size: currentColors.nodeSize,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
    });
    const pulses = new THREE.Points(pulseGeo, pulseMat);
    root.add(pulses);

    const pulseStates = Array.from({ length: PULSE_COUNT }, (_, idx) => ({
      edgeIndex: idx % edges.length,
      t: Math.random(),
      speed: 0.55 + Math.random() * 0.6,
    }));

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
      targetY = nx * 0.75;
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

    // Resize handling
    const updateSize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;
      const aspect = width / height;
      camera.aspect = aspect;
      camera.position.z = aspect < 1 ? 5.15 / aspect : 5.85;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    updateSize();

    // Sync colors on light/dark theme toggle
    const themeObserver = new MutationObserver(() => {
      currentColors = getThemeColors();
      seedMat.color.setHex(currentColors.seed);
      nodeMat.color.setHex(currentColors.node);
      edgeMat.color.setHex(currentColors.edge);
      edgeMat.opacity = currentColors.edgeOpacity;
      pulseMat.color.setHex(currentColors.pulse);
      pulseMat.size = currentColors.nodeSize;
      seedRingMat.color.setHex(currentColors.pulse);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const CYCLE_DURATION = 16; // seconds: ~7.5s progressive build, ~7s live hold, ~1.5s reset
    const GROW_END = 7.5;
    const HOLD_END = 14.5;

    const updateNetworkAtProgress = (progress: number, fadeFactor: number) => {
      // Update nodes
      for (let i = 0; i < NODE_COUNT; i++) {
        const birth = i === 0 ? 0 : i / NODE_COUNT;
        const local = Math.max(0, Math.min(1, (progress - birth) / 0.06));
        const baseScale = i === 0 ? 1.4 : 0.75 + (1 - i / NODE_COUNT) * 0.45;
        const s =
          i === 0
            ? baseScale * (0.4 + 0.6 * fadeFactor)
            : Math.max(0.001, local * baseScale * fadeFactor);
        nodeMeshes[i].scale.setScalar(s);
      }

      // Update progressive edges
      let activeEdges = 0;
      const posAttr = edgeGeo.getAttribute('position') as THREE.BufferAttribute;

      for (let e = 0; e < edges.length; e++) {
        const edge = edges[e];
        if (progress < edge.birthProgress) continue;

        const grow = Math.min(1, (progress - edge.birthProgress) / 0.045);
        const start = nodePositions[edge.from];
        const end = nodePositions[edge.to];

        const offset = activeEdges * 6;
        edgePositions[offset] = start.x;
        edgePositions[offset + 1] = start.y;
        edgePositions[offset + 2] = start.z;
        edgePositions[offset + 3] = start.x + (end.x - start.x) * grow;
        edgePositions[offset + 4] = start.y + (end.y - start.y) * grow;
        edgePositions[offset + 5] = start.z + (end.z - start.z) * grow;
        activeEdges++;
      }

      posAttr.needsUpdate = true;
      edgeGeo.setDrawRange(0, activeEdges * 2);
      edgeMat.opacity = currentColors.edgeOpacity * fadeFactor;

      return activeEdges;
    };

    let frameId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let isVisible = true;
    const tmpVec = new THREE.Vector3();

    const renderFrame = (now: number) => {
      if (!isVisible) {
        frameId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const cycleTime = elapsed % CYCLE_DURATION;
      let progress = 1;
      let fadeFactor = 1;

      if (cycleTime < GROW_END) {
        progress = cycleTime / GROW_END;
      } else if (cycleTime < HOLD_END) {
        progress = 1;
      } else {
        progress = 1;
        fadeFactor = 1 - (cycleTime - HOLD_END) / (CYCLE_DURATION - HOLD_END);
      }

      const activeEdges = updateNetworkAtProgress(progress, fadeFactor);

      // Seed ring subtle pulse
      const ringScale = 1 + Math.sin(elapsed * 3) * 0.22;
      seedRing.scale.setScalar(ringScale);
      seedRing.lookAt(camera.position);

      // Update traveling pulses along active edges
      const pulseAttr = pulseGeo.getAttribute(
        'position',
      ) as THREE.BufferAttribute;
      let visiblePulses = 0;
      if (activeEdges > 0) {
        for (let p = 0; p < PULSE_COUNT; p++) {
          const state = pulseStates[p];
          state.t += dt * state.speed;
          if (state.t >= 1) {
            state.t = 0;
            state.edgeIndex = Math.floor(Math.random() * activeEdges);
          }

          const edge = edges[state.edgeIndex];
          if (!edge || progress < edge.birthProgress + 0.045) continue;

          tmpVec.lerpVectors(
            nodePositions[edge.from],
            nodePositions[edge.to],
            state.t,
          );
          pulsePositions[visiblePulses * 3] = tmpVec.x;
          pulsePositions[visiblePulses * 3 + 1] = tmpVec.y;
          pulsePositions[visiblePulses * 3 + 2] = tmpVec.z;
          visiblePulses++;
        }
      }
      pulseAttr.needsUpdate = true;
      pulseGeo.setDrawRange(0, visiblePulses);
      pulseMat.opacity = 0.95 * fadeFactor;

      root.rotation.y +=
        (targetY + dragOffsetY + elapsed * 0.18 - root.rotation.y) * 0.06;
      root.rotation.x +=
        (targetX + dragOffsetX + Math.sin(elapsed * 0.4) * 0.1 - root.rotation.x) *
        0.06;

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    // Pause animation loop when scrolled out of view to free GPU/CPU
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion && frameId === 0) {
          lastTime = performance.now();
          frameId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(container);

    if (reducedMotion) {
      updateNetworkAtProgress(1, 1);
      pulseGeo.setDrawRange(0, 0);
      root.rotation.set(0.22, 0.45, 0);
      renderer.render(scene, camera);
    } else {
      frameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);

      nodeGeo.dispose();
      seedMat.dispose();
      nodeMat.dispose();
      seedRingGeo.dispose();
      seedRingMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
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
