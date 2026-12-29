import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createPlayerCharacter } from './Temple3DScene';

export default function CharacterPreview3D({ avatarStyle, focusFace = false }) {
  const mountRef = useRef(null);
  const yawOffsetRef = useRef(Math.PI + 0.35);
  const pauseAutoRotateUntilRef = useRef(0);
  const focusFaceRef = useRef(focusFace);
  focusFaceRef.current = focusFace;
  const camPosRef = useRef(new THREE.Vector3(0, 1.15, 3.15));
  const lookTargetRef = useRef(new THREE.Vector3(0, 0.85, 0));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.copy(camPosRef.current);
    camera.lookAt(lookTargetRef.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfffbeb, 0x78350f, 1.15);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xfff3d6, 1.5);
    keyLight.position.set(2.5, 4, 3);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xfbbf24, 0.65);
    rimLight.position.set(-2.5, 2, -2);
    scene.add(rimLight);

    // Subtle lotus-gold pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.72, 0.1, 28),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.45, roughness: 0.35 })
    );
    pedestal.position.y = -0.05;
    scene.add(pedestal);

    const { root } = createPlayerCharacter(avatarStyle);
    root.rotation.y = yawOffsetRef.current;
    scene.add(root);

    let dragging = false;
    let lastX = 0;
    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      pauseAutoRotateUntilRef.current = performance.now() + 5000;
    };
    const onMove = (e) => {
      if (!dragging) return;
      yawOffsetRef.current += (e.clientX - lastX) * 0.015;
      lastX = e.clientX;
      pauseAutoRotateUntilRef.current = performance.now() + 5000;
    };
    const onUp = () => {
      if (dragging) {
        pauseAutoRotateUntilRef.current = performance.now() + 5000;
      }
      dragging = false;
    };
    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let animId;
    let last = performance.now();
    const desiredCamPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const isFace = focusFaceRef.current;
      const isPaused = now < pauseAutoRotateUntilRef.current;
      if (isFace) {
        desiredCamPos.set(0, 1.33, 1.08);
        desiredLook.set(0, 1.31, 0);
        if (!dragging && !isPaused) {
          const targetYaw = Math.PI;
          const delta = Math.atan2(Math.sin(targetYaw - yawOffsetRef.current), Math.cos(targetYaw - yawOffsetRef.current));
          yawOffsetRef.current += delta * Math.min(1, dt * 8);
        }
      } else {
        desiredCamPos.set(0, 1.15, 3.15);
        desiredLook.set(0, 0.85, 0);
        if (!dragging && !isPaused) {
          yawOffsetRef.current += dt * 0.55;
        }
      }
      const smooth = Math.min(1, dt * 7.5);
      camPosRef.current.lerp(desiredCamPos, smooth);
      lookTargetRef.current.lerp(desiredLook, smooth);
      camera.position.copy(camPosRef.current);
      camera.lookAt(lookTargetRef.current);
      root.rotation.y = yawOffsetRef.current;
      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      scene.traverse((node) => {
        if (!node.isMesh) return;
        node.geometry?.dispose();
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.filter(Boolean).forEach((m) => m.dispose());
      });
      renderer.dispose();
    };
  }, [avatarStyle]);

  return (
    <div className="relative w-full h-56 sm:h-72 rounded-[22px] bg-gradient-to-b from-amber-100/80 via-orange-50/70 to-amber-200/60 border border-amber-300/60 shadow-inner overflow-hidden">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />
      <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white/80 text-[10px] font-semibold text-amber-900 shadow-sm whitespace-nowrap">
        Kéo để xoay xem trước
      </span>
    </div>
  );
}
