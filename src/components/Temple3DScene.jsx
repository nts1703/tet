import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

function createRoofTileTexture(variant = 'terracotta') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (variant === 'imperial_gold') {
    ctx.fillStyle = '#c26d18';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 20) {
      for (let x = 0; x < 256; x += 20) {
        const grad = ctx.createLinearGradient(x, y, x + 20, y + 20);
        grad.addColorStop(0, '#f59e0b');
        grad.addColorStop(0.5, '#d97706');
        grad.addColorStop(1, '#92400e');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x + 10, y + 10, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
  } else {
    ctx.fillStyle = '#b95c32';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 22) {
      for (let x = 0; x < 256; x += 22) {
        ctx.fillStyle = '#cf6d3e';
        ctx.beginPath();
        ctx.arc(x + 11, y + 11, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7e391b';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 5);
  return tex;
}

function createWoodTexture(isCrimson = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = isCrimson ? '#7f1d1d' : '#5c2416';
  ctx.fillRect(0, 0, 128, 256);
  ctx.strokeStyle = isCrimson ? '#450a0a' : '#3a140b';
  ctx.lineWidth = 2;
  for (let x = 6; x < 128; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + Math.sin(x) * 3, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createStoneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e4dfd3';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#c8c0b0';
  ctx.lineWidth = 1.5;
  for (let y = 0; y <= 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  for (let x = 0; x <= 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(30, 38);
  return tex;
}

// Painted dougong / green-blue-gold traditional beam frieze texture (như ảnh 1)
function createPaintedFriezeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#115e59';
  ctx.fillRect(0, 0, 512, 128);

  // Top & bottom red/gold borders
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(0, 0, 512, 18);
  ctx.fillRect(0, 110, 512, 18);

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 22, 504, 84);

  // Repeating lotus & cloud medallions in turquoise, blue, red, gold
  for (let x = 32; x < 512; x += 64) {
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.arc(x, 64, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(x, 64, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(x, 64, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

// Gilded filigree Cửa Võng & Hoành Phi texture (như ảnh 2)
function createCuaVongFiligreeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Deep vermilion lacquer background
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(0, 0, 512, 256);

  // Intricate gold dragon-cloud scroll filigree
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 236);
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 472, 216);

  for (let y = 40; y < 230; y += 36) {
    for (let x = 36; x < 490; x += 44) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 1.65);
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(x + 4, y - 3, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Central Pearl / "Chữ Thọ" emblem
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(256, 128, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 5;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function createPlaqueTextTexture(text, bgHex = '#7f1d1d', textHex = '#fde047') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 144);
  ctx.lineWidth = 2.5;
  ctx.strokeRect(18, 18, 476, 124);

  ctx.fillStyle = textHex;
  ctx.font = 'bold 54px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 84);

  return new THREE.CanvasTexture(canvas);
}

// Brown Buddhist monk robe texture
function createMonkRobeTexture(variant = 'brown') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = variant === 'kasaya' ? '#7c3f1d' : '#5c3824';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(255, 235, 205, 0.045)';
  for (let y = 0; y < 256; y += 4) {
    ctx.fillRect(0, y, 256, 1);
  }

  ctx.strokeStyle = variant === 'kasaya' ? '#d97706' : '#3a2012';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(85, 0);
  ctx.lineTo(155, 135);
  ctx.lineTo(155, 256);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(170, 0);
  ctx.lineTo(125, 85);
  ctx.stroke();

  if (variant === 'kasaya') {
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 4;
    for (let y = 48; y < 256; y += 52) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    for (let x = 32; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#381e11';
    ctx.fillRect(0, 118, 256, 18);
  }

  ctx.strokeStyle = 'rgba(245, 190, 80, 0.35)';
  ctx.lineWidth = 2;
  for (let x = 24; x < 256; x += 48) {
    ctx.beginPath();
    ctx.arc(x, 232, 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Standard Vietnamese multi-tier roof for side halls
function createVietnameseTempleRoof(width, depth, height, roofMat, goldMat, woodMat) {
  const group = new THREE.Group();

  const eave1 = new THREE.Mesh(new THREE.BoxGeometry(width + 2.4, 0.35, depth + 2.4), roofMat);
  eave1.position.y = 0.18;
  eave1.castShadow = true;
  eave1.receiveShadow = true;
  group.add(eave1);

  const slope1 = new THREE.Mesh(new THREE.BoxGeometry(width + 1.1, height * 0.38, depth + 1.1), roofMat);
  slope1.position.y = 0.35 + height * 0.19;
  slope1.castShadow = true;
  group.add(slope1);

  const neck = new THREE.Mesh(new THREE.BoxGeometry(width * 0.72, height * 0.22, depth * 0.72), woodMat);
  neck.position.y = 0.35 + height * 0.45;
  group.add(neck);

  const eave2 = new THREE.Mesh(new THREE.BoxGeometry(width * 0.84, 0.3, depth * 0.84), roofMat);
  eave2.position.y = 0.35 + height * 0.58;
  eave2.castShadow = true;
  group.add(eave2);

  const topRoof = new THREE.Mesh(new THREE.BoxGeometry(width * 0.58, height * 0.34, depth * 0.58), roofMat);
  topRoof.position.y = 0.35 + height * 0.78;
  topRoof.castShadow = true;
  group.add(topRoof);

  const ridge = new THREE.Mesh(new THREE.BoxGeometry(width * 0.62, 0.24, 0.32), goldMat);
  ridge.position.y = 0.35 + height * 0.98;
  group.add(ridge);

  [-1, 1].forEach((sx) => {
    const kims = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.65, 8), goldMat);
    kims.position.set(sx * (width * 0.3), 0.35 + height * 1.12, 0);
    group.add(kims);
  });

  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].forEach(([sx, sz]) => {
    const corner = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.05, 6), goldMat);
    corner.position.set(sx * (width * 0.5 + 1.15), 0.48, sz * (depth * 0.5 + 1.15));
    corner.rotation.z = -sx * 0.65;
    corner.rotation.x = sz * 0.65;
    group.add(corner);
  });

  return group;
}

function addRoofEdgeLights(group, width, depth, y, enabled) {
  if (!enabled) return;
  const hw = width / 2;
  const hd = depth / 2;
  const lift = Math.min(0.48, 0.24 + Math.min(width, depth) * 0.025);
  const corners = [
    new THREE.Vector3(-hw, y + lift, -hd - 0.12),
    new THREE.Vector3(hw, y + lift, -hd - 0.12),
    new THREE.Vector3(hw + 0.12, y + lift, hd),
    new THREE.Vector3(-hw - 0.12, y + lift, hd),
  ];
  const curve = new THREE.CurvePath();
  corners.forEach((start, i) => {
    const end = corners[(i + 1) % corners.length];
    const control = start.clone().add(end).multiplyScalar(0.5);
    control.y = y;
    curve.add(new THREE.QuadraticBezierCurve3(start, control, end));
  });
  const wireMat = new THREE.MeshStandardMaterial({
    color: 0xffd579,
    emissive: 0xffa91f,
    emissiveIntensity: 2.1,
    metalness: 0.12,
    roughness: 0.28,
  });
  const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(48, Math.ceil((width + depth) * 5)), 0.035, 6, true), wireMat);
  wire.userData.nightLed = true;
  group.add(wire);

  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe1a0 });
  const bulbGeo = new THREE.SphereGeometry(0.045, 7, 6);
  const bulbCount = Math.max(24, Math.ceil((width + depth) * 1.6));
  const bulbInstances = new THREE.InstancedMesh(bulbGeo, bulbMat, bulbCount);
  const bulbTransform = new THREE.Object3D();
  for (let i = 0; i < bulbCount; i++) {
    bulbTransform.position.copy(curve.getPointAt(i / bulbCount));
    bulbTransform.updateMatrix();
    bulbInstances.setMatrixAt(i, bulbTransform.matrix);
  }
  bulbInstances.instanceMatrix.needsUpdate = true;
  group.add(bulbInstances);
}

// Grand Imperial Double-Eave Roof inspired by Reference Image 1 (Mái chồng diêm ngói vàng lưu ly, cổ lầu & lan can)
function createGrandImperialRoof(width, depth, imperialRoofMat, crimsonWoodMat, goldMat, friezeMat) {
  const group = new THREE.Group();

  // 1. Lower Grand Eave (Mái dưới vươn rộng)
  const lowerEave = new THREE.Mesh(new THREE.BoxGeometry(width + 3.8, 0.42, depth + 4.4), imperialRoofMat);
  lowerEave.position.y = 0.21;
  lowerEave.castShadow = true;
  lowerEave.receiveShadow = true;
  group.add(lowerEave);

  // Scalloped golden eave trim along lower roof edge
  const waveCount = Math.floor((width + 3.4) / 0.7);
  for (let i = 0; i <= waveCount; i++) {
    const wx = -(width + 3.4) / 2 + i * 0.7;
    const scallop = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 12), goldMat);
    scallop.rotation.x = Math.PI / 2;
    scallop.position.set(wx, -0.02, (depth + 4.4) / 2 + 0.02);
    group.add(scallop);
  }

  const lowerSlope = new THREE.Mesh(new THREE.BoxGeometry(width + 1.6, 1.45, depth + 2.0), imperialRoofMat);
  lowerSlope.position.y = 1.1;
  lowerSlope.castShadow = true;
  group.add(lowerSlope);

  // 2. Decorative Upper Clerestory Gallery (Cổ lầu tầng mái ngoài với lan can & hoành phi)
  const galleryW = width * 0.78;
  const galleryD = depth * 0.74;
  const galleryH = 1.95;
  const galleryY = 1.82 + galleryH / 2;

  const galleryCore = new THREE.Mesh(new THREE.BoxGeometry(galleryW, galleryH, galleryD), crimsonWoodMat);
  galleryCore.position.y = galleryY;
  group.add(galleryCore);

  // Painted turquoise-gold frieze band around clerestory
  const galleryFrieze = new THREE.Mesh(new THREE.BoxGeometry(galleryW + 0.16, 0.48, galleryD + 0.16), friezeMat);
  galleryFrieze.position.y = 1.82 + galleryH - 0.24;
  group.add(galleryFrieze);

  // Clerestory balustrade (lan can gỗ chạm khắc quanh cổ lầu)
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(galleryW + 1.1, 0.14, galleryD + 1.1), crimsonWoodMat);
  railBar.position.y = 2.38;
  group.add(railBar);
  for (let rx = -galleryW / 2 - 0.4; rx <= galleryW / 2 + 0.4; rx += 0.55) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.08), crimsonWoodMat);
    post.position.set(rx, 2.1, galleryD / 2 + 0.5);
    group.add(post);
  }

  // Front columns on upper clerestory
  for (let cx = -galleryW / 2 + 0.6; cx <= galleryW / 2 - 0.6; cx += 2.2) {
    const uCol = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, galleryH, 12), crimsonWoodMat);
    uCol.position.set(cx, galleryY, galleryD / 2 + 0.18);
    group.add(uCol);
  }

  // Upper horizontal plaque ("ĐẠI HÙNG BẢO ĐIỆN" / "TỊNH THÀNH QUỐC TỰ")
  const upperPlaqueTex = createPlaqueTextTexture('淨 城 國 寺', '#1e3a8a', '#fde047');
  const upperPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.85, 0.18),
    new THREE.MeshStandardMaterial({ map: upperPlaqueTex, roughness: 0.35 })
  );
  upperPlaque.position.set(0, galleryY + 0.25, galleryD / 2 + 0.24);
  group.add(upperPlaque);

  // 3. Upper Grand Roof & Ridge (Mái thượng chồng diêm uy nghi)
  const upperBaseY = 1.82 + galleryH;
  const upperEave = new THREE.Mesh(new THREE.BoxGeometry(galleryW + 2.8, 0.38, galleryD + 2.8), imperialRoofMat);
  upperEave.position.y = upperBaseY + 0.18;
  upperEave.castShadow = true;
  group.add(upperEave);

  const upperSlope = new THREE.Mesh(new THREE.BoxGeometry(galleryW + 0.8, 1.55, galleryD + 0.8), imperialRoofMat);
  upperSlope.position.y = upperBaseY + 1.1;
  upperSlope.castShadow = true;
  group.add(upperSlope);

  const topRidge = new THREE.Mesh(new THREE.BoxGeometry(galleryW + 1.1, 0.34, 0.44), goldMat);
  topRidge.position.y = upperBaseY + 1.98;
  group.add(topRidge);

  // Ridge finials (Đầu kìm / Lưỡng long chầu nguyệt)
  [-1, 1].forEach((sx) => {
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.05, 10), goldMat);
    finial.position.set(sx * (galleryW * 0.5 + 0.45), upperBaseY + 2.35, 0);
    finial.rotation.z = -sx * 0.22;
    group.add(finial);
  });
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 16), goldMat);
  pearl.position.set(0, upperBaseY + 2.32, 0);
  group.add(pearl);

  // 8 Upturned Corner Eaves (4 góc mái dưới + 4 góc mái trên cong vút)
  [
    { w: width + 3.8, d: depth + 4.4, y: 0.45, scale: 1.25 },
    { w: galleryW + 2.8, d: galleryD + 2.8, y: upperBaseY + 0.38, scale: 1.05 },
  ].forEach((tier) => {
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(([sx, sz]) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.36 * tier.scale, 1.35 * tier.scale, 8), goldMat);
      horn.position.set(sx * (tier.w / 2 + 0.15), tier.y + 0.3, sz * (tier.d / 2 + 0.15));
      horn.rotation.z = -sx * 0.72;
      horn.rotation.x = sz * 0.72;
      group.add(horn);
    });
  });

  return group;
}

// Traditional lattice wooden window (seeThrough=true uses clear glass instead of opaque backing)
function createTempleWindow(width, height, woodMat, withTetDecor = true, seeThrough = false, daylight = 1) {
  const win = new THREE.Group();
  const frameColor = new THREE.MeshStandardMaterial({ color: 0x3b150c, roughness: 0.55 });
  const backingMat = seeThrough
    ? new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.14,
        roughness: 0.15,
        depthWrite: false,
      })
    : new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        emissive: 0x78350f,
        emissiveIntensity: 0.28,
        roughness: 0.7,
      });

  const back = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.04), backingMat);
  win.add(back);

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.14, 0.18), frameColor);
  topBar.position.y = height / 2;
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.14, 0.18), frameColor);
  botBar.position.y = -height / 2;
  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, height + 0.14, 0.18), frameColor);
  leftBar.position.x = -width / 2;
  const rightBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, height + 0.14, 0.18), frameColor);
  rightBar.position.x = width / 2;
  win.add(topBar, botBar, leftBar, rightBar);

  // Warm LED bulbs follow the scene's day/night cycle. Only decorated windows get the string.
  if (withTetDecor) {
    const ledGlow = 0.12 + (1 - daylight) * 0.82;
    const ledMat = new THREE.MeshStandardMaterial({ color: 0xffd56a, emissive: 0xffa927, emissiveIntensity: ledGlow, roughness: 0.3 });
    const ledGeo = new THREE.SphereGeometry(0.035, 7, 6);
    const bulbCount = Math.max(6, Math.floor(width * 5));
    const bulbInstances = new THREE.InstancedMesh(ledGeo, ledMat, bulbCount);
    const bulbTransform = new THREE.Object3D();
    for (let i = 0; i < bulbCount; i++) {
      const t = i / (bulbCount - 1);
      const around = t < 0.25 ? [-width / 2 + t * 4 * width, height / 2 + 0.1]
        : t < 0.5 ? [width / 2 + 0.1, height / 2 - (t - 0.25) * 4 * height]
          : t < 0.75 ? [width / 2 - (t - 0.5) * 4 * width, -height / 2 - 0.1]
            : [-width / 2 - 0.1, -height / 2 + (t - 0.75) * 4 * height];
      bulbTransform.position.set(around[0], around[1], 0.14);
      bulbTransform.updateMatrix();
      bulbInstances.setMatrixAt(i, bulbTransform.matrix);
    }
    bulbInstances.instanceMatrix.needsUpdate = true;
    win.add(bulbInstances);
  }

  const bars = Math.max(3, Math.floor(width / 0.34));
  for (let i = 1; i < bars; i++) {
    const x = -width / 2 + (i / bars) * width;
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, height, 0.12), woodMat);
    mullion.position.x = x;
    win.add(mullion);
  }
  const midCross = new THREE.Mesh(new THREE.BoxGeometry(width, 0.07, 0.12), woodMat);
  win.add(midCross);

  if (withTetDecor) {
    const redPaperMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
    const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5, roughness: 0.35 });

    const diamond = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.06), redPaperMat);
    diamond.rotation.z = Math.PI / 4;
    diamond.position.set(0, height / 2 + 0.28, 0.09);
    const diamondCenter = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.07), goldTrimMat);
    diamondCenter.rotation.z = Math.PI / 4;
    diamondCenter.position.set(0, height / 2 + 0.28, 0.1);
    win.add(diamond, diamondCenter);

    [-1, 1].forEach((side) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, height * 0.92, 0.05), redPaperMat);
      strip.position.set(side * (width / 2 + 0.22), 0, 0.08);
      const goldDot = new THREE.Mesh(new THREE.BoxGeometry(0.08, height * 0.72, 0.06), goldTrimMat);
      goldDot.position.set(side * (width / 2 + 0.22), 0, 0.09);
      win.add(strip, goldDot);
    });
  }

  return win;
}

function buildSideWallWithWindows(hallGroup, wx, baseY, D, H, wallT, winZs, winW, winH, winCenterY, wallMaterial, trimWoodMat, withTetDecor, daylight = 1) {
  const sorted = [...winZs].sort((a, b) => a - b);
  const botH = Math.max(0.2, winCenterY - winH / 2 - baseY);
  const topStart = winCenterY + winH / 2;
  const topH = Math.max(0.2, baseY + H - topStart);

  // Wall piers between/around windows
  let cursorZ = -D / 2;
  sorted.forEach((wz) => {
    const segLen = wz - winW / 2 - cursorZ;
    if (segLen > 0.05) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, segLen), wallMaterial);
      pier.position.set(wx, baseY + H / 2, cursorZ + segLen / 2);
      pier.castShadow = true;
      pier.receiveShadow = true;
      hallGroup.add(pier);
    }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(wallT, botH, winW), wallMaterial);
    sill.position.set(wx, baseY + botH / 2, wz);
    sill.castShadow = true;
    sill.receiveShadow = true;
    hallGroup.add(sill);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(wallT, topH, winW), wallMaterial);
    lintel.position.set(wx, topStart + topH / 2, wz);
    lintel.castShadow = true;
    lintel.receiveShadow = true;
    hallGroup.add(lintel);

    const win = createTempleWindow(winW, winH, trimWoodMat, withTetDecor, true, daylight);
    win.rotation.y = wx > 0 ? Math.PI / 2 : -Math.PI / 2;
    win.position.set(wx, winCenterY, wz);
    hallGroup.add(win);

    cursorZ = wz + winW / 2;
  });

  const endLen = D / 2 - cursorZ;
  if (endLen > 0.05) {
    const endPier = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, endLen), wallMaterial);
    endPier.position.set(wx, baseY + H / 2, cursorZ + endLen / 2);
    endPier.castShadow = true;
    endPier.receiveShadow = true;
    hallGroup.add(endPier);
  }
}

// Wooden pillar with carved stone pedestal (cột gỗ lim / cột sơn son + chân tảng đá)
function createWoodenColumn(height, woodMat, radius = 0.26) {
  const col = new THREE.Group();
  const stonePedestalMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.65 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.32, radius * 1.62, 0.38, 18), stonePedestalMat);
  base.position.y = 0.19;
  base.castShadow = true;
  col.add(base);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius, height - 0.38, 20), woodMat);
  shaft.position.y = 0.38 + (height - 0.38) / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  col.add(shaft);

  return col;
}

// Enhanced 7-tier pagoda tower
function createPagodaTower(roofMat, wallMat, goldMat, woodMat, isNight = false) {
  const pagoda = new THREE.Group();
  const tiers = 7;
  const redBannerMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 });

  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.55, 6.4), wallMat);
  basePlinth.position.y = 0.275;
  basePlinth.receiveShadow = true;
  pagoda.add(basePlinth);

  for (let i = 0; i < tiers; i++) {
    const tScale = 1 - i * 0.085;
    const yBase = 0.55 + i * 2.45;
    const bodyW = 4.8 * tScale;
    const bodyH = 1.72;

    const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyW), wallMat);
    body.position.y = yBase + bodyH / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    pagoda.add(body);

    const winW = Math.max(0.85, bodyW * 0.36);
    const winH = Math.max(0.7, bodyH * 0.56);
    [
      [0, 0, bodyW / 2 + 0.03, 0],
      [0, 0, -bodyW / 2 - 0.03, Math.PI],
      [bodyW / 2 + 0.03, 0, 0, Math.PI / 2],
      [-bodyW / 2 - 0.03, 0, 0, -Math.PI / 2],
    ].forEach(([wx, _, wz, ry]) => {
      const win = createTempleWindow(winW, winH, woodMat, i === 0, false, isNight ? 0 : 1);
      win.position.set(wx, yBase + bodyH * 0.52, wz);
      win.rotation.y = ry;
      pagoda.add(win);
    });

    const cOff = bodyW / 2 - 0.08;
    [
      [-cOff, -cOff],
      [cOff, -cOff],
      [-cOff, cOff],
      [cOff, cOff],
    ].forEach(([cx, cz]) => {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * tScale, 0.13 * tScale, bodyH, 10), woodMat);
      pil.position.set(cx, yBase + bodyH / 2, cz);
      pagoda.add(pil);
    });

    const eaveW = 6.5 * tScale;
    const eave = new THREE.Mesh(new THREE.BoxGeometry(eaveW, 0.34, eaveW), roofMat);
    eave.position.y = yBase + bodyH + 0.14;
    eave.castShadow = true;
    pagoda.add(eave);
    addRoofEdgeLights(pagoda, eaveW, eaveW, eave.position.y, isNight);

    const upperTier = new THREE.Mesh(new THREE.BoxGeometry(3.8 * tScale, 0.42, 3.8 * tScale), roofMat);
    upperTier.position.y = yBase + bodyH + 0.48;
    pagoda.add(upperTier);

    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(([sx, sz]) => {
      const corner = new THREE.Mesh(new THREE.ConeGeometry(0.24 * tScale, 0.78 * tScale, 6), goldMat);
      corner.position.set(sx * (eaveW / 2 + 0.15), yBase + bodyH + 0.32, sz * (eaveW / 2 + 0.15));
      corner.rotation.z = -sx * 0.65;
      corner.rotation.x = sz * 0.65;
      pagoda.add(corner);

      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.11 * tScale, 0.24 * tScale, 8), goldMat);
      bell.position.set(sx * (eaveW / 2 + 0.22), yBase + bodyH - 0.02, sz * (eaveW / 2 + 0.22));
      pagoda.add(bell);
    });

    if (i === 0) {
      [-1.5, 1.5].forEach((bx) => {
        const banner = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.25, 0.06), redBannerMat);
        banner.position.set(bx, yBase + 1.0, bodyW / 2 + 0.08);
        pagoda.add(banner);
      });
    }
  }

  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.1, 12), goldMat);
  spire.position.y = 0.55 + tiers * 2.45 + 1.3;
  pagoda.add(spire);

  return pagoda;
}

// Seated Golden Buddha Statue
function createBuddhaStatue(scale = 1) {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5be3b,
    metalness: 0.78,
    roughness: 0.2,
  });
  const lotusMat = new THREE.MeshStandardMaterial({
    color: 0xe06d7d,
    roughness: 0.42,
  });
  const backWallMat = new THREE.MeshStandardMaterial({
    color: 0x7a1c14,
    roughness: 0.5,
  });

  const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.24, 24), backWallMat);
  arch.rotation.x = Math.PI / 2;
  arch.position.set(0, 1.95, -0.58);
  group.add(arch);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.48, 24), goldMat);
  base.position.y = 0.24;
  base.castShadow = true;
  group.add(base);

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.45, 8), lotusMat);
    petal.position.set(Math.cos(angle) * 1.1, 0.55, Math.sin(angle) * 1.1);
    petal.rotation.z = -Math.cos(angle) * 0.45;
    petal.rotation.x = Math.sin(angle) * 0.45;
    group.add(petal);
  }

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 1.1, 1.4, 24), goldMat);
  body.position.y = 1.3;
  body.castShadow = true;
  group.add(body);

  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.76, 20, 16), goldMat);
  shoulders.scale.set(1.25, 0.55, 0.85);
  shoulders.position.y = 1.9;
  group.add(shoulders);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 20), goldMat);
  head.name = 'statue-default-head';
  head.position.y = 2.48;
  head.castShadow = true;
  group.add(head);

  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), goldMat);
  bun.name = 'statue-default-bun';
  bun.position.y = 2.88;
  group.add(bun);

  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.055, 12, 32), goldMat);
  halo.position.set(0, 2.35, -0.36);
  group.add(halo);

  group.scale.setScalar(scale);
  return group;
}

// Standing Guanyin Bodhisattva Statue (Tượng Quan Âm Bồ Tát cầm bình cam lồ & nhành dương liễu)
function createGuanyinStatue(scale = 1) {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    metalness: 0.76,
    roughness: 0.22,
  });
  const jadeMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    metalness: 0.25,
    roughness: 0.3,
  });
  const lotusMat = new THREE.MeshStandardMaterial({
    color: 0xf472b6,
    roughness: 0.42,
  });

  // Lotus pedestal
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 0.42, 20), goldMat);
  base.position.y = 0.21;
  group.add(base);

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.38, 8), lotusMat);
    petal.position.set(Math.cos(a) * 0.82, 0.46, Math.sin(a) * 0.82);
    petal.rotation.z = -Math.cos(a) * 0.45;
    petal.rotation.x = Math.sin(a) * 0.45;
    group.add(petal);
  }

  // Slender standing flowing robe
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.65, 1.65, 20), goldMat);
  skirt.position.y = 1.24;
  skirt.castShadow = true;
  group.add(skirt);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.72, 18), goldMat);
  torso.position.y = 2.38;
  group.add(torso);

  // Flowing celestial scarf (dải lụa tiên)
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 10, 28, Math.PI * 1.35), goldMat);
  scarf.position.set(0, 2.25, 0.05);
  scarf.rotation.z = Math.PI * 0.82;
  group.add(scarf);

  // Head + High Bodhisattva Crown (Mũ Thiên Quan)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 18), goldMat);
  head.name = 'statue-default-head';
  head.position.y = 3.02;
  group.add(head);

  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.46, 12), goldMat);
  crown.name = 'statue-default-crown';
  crown.position.y = 3.42;
  group.add(crown);

  // Mandorla Halo (Hào quang lá đề phía sau)
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.045, 10, 32), goldMat);
  halo.position.set(0, 2.95, -0.28);
  group.add(halo);

  // Left hand holding Pure Water Vase (Bình Cam Lồ ngọc bích)
  const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.65, 10), goldMat);
  armL.position.set(-0.36, 2.3, 0.22);
  armL.rotation.x = 0.75;
  armL.rotation.z = -0.2;
  group.add(armL);

  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 0.26, 12), jadeMat);
  vase.position.set(-0.32, 2.15, 0.48);
  group.add(vase);

  // Right hand raised holding willow branch (Nhành dương liễu)
  const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.62, 10), goldMat);
  armR.position.set(0.38, 2.45, 0.2);
  armR.rotation.x = 0.55;
  armR.rotation.z = 0.28;
  group.add(armR);

  const willow = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.025, 0.55, 6), jadeMat);
  willow.position.set(0.42, 2.75, 0.36);
  willow.rotation.z = -0.3;
  group.add(willow);

  group.scale.setScalar(scale);
  return group;
}

// Compact koi pond and white Guanyin feature near the inside-left corner of Tam Quan.
// The moving water uses a small grid and the fish share one instanced mesh to keep draw calls low.
function createGuanyinKoiPond(isNight, stoneTexture) {
  const group = new THREE.Group();
  group.position.set(-17.5, 0, 34);

  const rockMat = new THREE.MeshStandardMaterial({
    map: stoneTexture,
    color: 0x77746c,
    roughness: 0.96,
  });
  const darkRockMat = new THREE.MeshStandardMaterial({ color: 0x393b3b, roughness: 1 });
  const ledgeMat = new THREE.MeshStandardMaterial({ color: 0x827d72, roughness: 0.92 });
  const rockGeo = new THREE.IcosahedronGeometry(1, 0);

  const caveWall = new THREE.Mesh(new THREE.BoxGeometry(1.35, 5.1, 7.5), rockMat);
  caveWall.position.set(-4.55, 2.55, 0);
  group.add(caveWall);
  const caveOpening = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.9, 3.9), darkRockMat);
  caveOpening.position.set(-3.84, 2.5, 0);
  group.add(caveOpening);

  [
    [-4.65, 4.85, -3.4, 1.35, 1.2, 1.15], [-4.55, 4.55, 3.2, 1.35, 1.4, 1.25],
    [-4.45, 1.2, -3.65, 1.25, 1.35, 1.1], [-4.4, 1.05, 3.55, 1.3, 1.25, 1.15],
    [-4.9, 3.2, -4.1, 1.15, 1.75, 1.15], [-4.85, 3.45, 4.0, 1.2, 1.65, 1.15],
    [-4.15, 0.45, 0, 2.35, 0.5, 4.25],
  ].forEach(([x, y, z, sx, sy, sz], i) => {
    const rock = new THREE.Mesh(rockGeo, i === 6 ? ledgeMat : rockMat);
    rock.position.set(x, y, z);
    rock.scale.set(sx, sy, sz);
    group.add(rock);
  });

  const statue = createGuanyinStatue(1.12);
  statue.position.set(-4.15, 0.7, 0);
  statue.rotation.y = Math.PI / 2;
  statue.traverse((node) => {
    if (!node.isMesh || !node.material?.color) return;
    node.material.color.set(0xf0eee7);
    node.material.metalness = 0.02;
    node.material.roughness = 0.76;
    node.castShadow = false;
    node.receiveShadow = false;
  });
  group.add(statue);

  const waterWidth = 10.4;
  const waterDepth = 7.1;
  const waterCenterX = 1.75;
  const waterGeometry = new THREE.PlaneGeometry(waterWidth, waterDepth, 14, 10);
  const waterBasePositions = waterGeometry.attributes.position.array.slice();
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0x17494b,
    roughness: 0.24,
    metalness: 0.08,
    transparent: true,
    opacity: 0.92,
  });
  const water = new THREE.Mesh(waterGeometry, waterMaterial);
  water.rotation.x = -Math.PI / 2;
  water.position.set(waterCenterX, 0.28, 0);
  water.receiveShadow = false;
  group.add(water);

  const shoreRockPositions = [
    [-3.4, 0.34, -3.45, 0.72], [-1.8, 0.33, -3.65, 0.66], [0.2, 0.34, -3.7, 0.7],
    [2.4, 0.34, -3.65, 0.68], [4.5, 0.34, -3.45, 0.74], [6.5, 0.34, -2.8, 0.72],
    [-3.4, 0.34, 3.4, 0.72], [-1.1, 0.33, 3.65, 0.68], [1.4, 0.34, 3.65, 0.72],
    [4.0, 0.34, 3.45, 0.76], [6.4, 0.34, 2.8, 0.7],
  ];
  shoreRockPositions.forEach(([x, y, z, scale]) => {
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.position.set(x, y, z);
    rock.scale.set(scale * 1.18, scale * 0.7, scale);
    group.add(rock);
  });

  const steppingStoneMat = new THREE.MeshStandardMaterial({ color: 0x888479, roughness: 0.94 });
  [
    [-0.7, 0.55, -0.8, 1.05, 0.45, 0.9], [1.35, 0.48, 0.65, 0.95, 0.4, 0.82],
    [3.55, 0.52, -0.35, 1.0, 0.44, 0.86], [5.35, 0.48, 1.15, 0.82, 0.38, 0.78],
  ].forEach(([x, y, z, sx, sy, sz]) => {
    const stone = new THREE.Mesh(rockGeo, steppingStoneMat);
    stone.position.set(x, y, z);
    stone.scale.set(sx, sy, sz);
    group.add(stone);
  });

  const fishShape = new THREE.Shape();
  fishShape.moveTo(0.58, 0);
  fishShape.quadraticCurveTo(0.37, 0.2, 0.08, 0.18);
  fishShape.quadraticCurveTo(-0.27, 0.14, -0.5, 0.07);
  fishShape.lineTo(-0.88, 0.3);
  fishShape.lineTo(-0.78, 0);
  fishShape.lineTo(-0.88, -0.3);
  fishShape.lineTo(-0.5, -0.07);
  fishShape.quadraticCurveTo(-0.24, -0.19, 0.1, -0.17);
  fishShape.quadraticCurveTo(0.4, -0.14, 0.58, 0);
  const fishGeometry = new THREE.ShapeGeometry(fishShape, 1);
  const fishMaterial = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.58 });
  const fishCount = 10;
  const fishInstances = new THREE.InstancedMesh(fishGeometry, fishMaterial, fishCount);
  const fishColors = [0xe66b34, 0xf1eee2, 0xd94332, 0xe1a62b, 0xf0eee7, 0xb9352b, 0xd9782e, 0xf4f0df, 0xe9a42a, 0xb83b2f];
  const fishData = [];
  for (let i = 0; i < fishCount; i++) {
    fishInstances.setColorAt(i, new THREE.Color(fishColors[i]));
    fishData.push({
      phase: (i / fishCount) * Math.PI * 2,
      speed: 0.28 + (i % 4) * 0.035,
      radiusX: 3.45 + (i % 3) * 0.48,
      radiusZ: 1.75 + (i % 4) * 0.24,
      size: 0.48 + (i % 3) * 0.08,
    });
  }
  fishInstances.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(fishInstances);

  if (isNight) {
    const pondGlow = new THREE.PointLight(0xffd29a, 0.72, 10, 2);
    pondGlow.position.set(-2.9, 3.25, 0.8);
    group.add(pondGlow);
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffd99a })
    );
    lamp.position.set(-2.9, 3.25, 0.8);
    group.add(lamp);
  }

  const fishTransform = new THREE.Object3D();
  const baseFishRotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  const yawRotation = new THREE.Quaternion();
  const unitUp = new THREE.Vector3(0, 1, 0);
  const update = (time) => {
    const waterPositions = waterGeometry.attributes.position.array;
    for (let i = 0; i < waterPositions.length; i += 3) {
      const x = waterBasePositions[i];
      const z = waterBasePositions[i + 1];
      waterPositions[i + 2] = 0.018 * Math.sin(x * 1.15 + time * 1.1) + 0.012 * Math.cos(z * 1.55 - time * 0.85);
    }
    waterGeometry.attributes.position.needsUpdate = true;
    waterGeometry.computeVertexNormals();

    fishData.forEach((fish, i) => {
      const angle = fish.phase + time * fish.speed;
      const x = waterCenterX + Math.cos(angle) * fish.radiusX;
      const z = Math.sin(angle) * fish.radiusZ;
      const dx = -Math.sin(angle) * fish.radiusX;
      const dz = Math.cos(angle) * fish.radiusZ;
      fishTransform.position.set(x, 0.43 + Math.sin(angle * 2 + i) * 0.025, z);
      yawRotation.setFromAxisAngle(unitUp, Math.atan2(-dz, dx));
      fishTransform.quaternion.copy(yawRotation).multiply(baseFishRotation);
      fishTransform.scale.setScalar(fish.size);
      fishTransform.updateMatrix();
      fishInstances.setMatrixAt(i, fishTransform.matrix);
    });
    fishInstances.instanceMatrix.needsUpdate = true;
  };

  update(0);
  return { group, update };
}

// Hong Hai Nhi / Thien Tai Dong Tu Statue (Tượng Hồng Hài Nhi / Thiện Tài Đồng Tử chắp tay hầu cận Quan Âm)
function createHongHaiNhiStatue(scale = 1) {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.72,
    roughness: 0.25,
  });
  const redSilkMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.42,
  });

  // Small lotus base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 0.28, 16), goldMat);
  base.position.y = 0.14;
  group.add(base);

  // Youthful body with crimson-gold belly apron (yếm đào đỏ & đai vàng)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.92, 16), goldMat);
  body.position.y = 0.74;
  body.castShadow = true;
  group.add(body);

  const apron = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.48, 0.12), redSilkMat);
  apron.position.set(0, 0.78, 0.24);
  group.add(apron);

  // Head with twin topknots (hai búi tóc đồng tử đặc trưng của Hồng Hài Nhi)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 16), goldMat);
  head.name = 'statue-default-head';
  head.position.y = 1.44;
  group.add(head);

  [-0.22, 0.22].forEach((bx) => {
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), goldMat);
    knot.position.set(bx, 1.68, 0);
    const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 14), redSilkMat);
    ribbon.position.set(bx, 1.62, 0);
    ribbon.rotation.x = Math.PI / 2;
    group.add(knot, ribbon);
  });

  // Clasped hands in devotion (chắp tay hướng về Quan Âm / Phật)
  const hands = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), goldMat);
  hands.scale.set(0.85, 1.35, 0.85);
  hands.position.set(0, 1.02, 0.32);
  group.add(hands);

  group.scale.setScalar(scale);
  return group;
}

// Grand Bronze Courtyard Cauldron / Lư Hương Đỉnh Đồng (như ảnh 1 trước bậc thang)
function createGrandBronzeCauldron() {
  const group = new THREE.Group();
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0x5c4738,
    metalness: 0.74,
    roughness: 0.28,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.7,
    roughness: 0.3,
  });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.75 });

  // Stone platform
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.24, 1.8), stoneMat);
  plinth.position.y = 0.12;
  plinth.receiveShadow = true;
  group.add(plinth);

  // 4 bronze legs
  [
    [-0.65, -0.45],
    [0.65, -0.45],
    [-0.65, 0.45],
    [0.65, 0.45],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.65, 12), bronzeMat);
    leg.position.set(lx, 0.56, lz);
    leg.castShadow = true;
    group.add(leg);
  });

  // Rectangular cauldron body
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.95, 1.15), bronzeMat);
  body.position.y = 1.25;
  body.castShadow = true;
  group.add(body);

  const relief = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.55, 1.22), goldTrimMat);
  relief.position.y = 1.25;
  group.add(relief);

  // Twin side handles (tai đỉnh đồng)
  [-0.95, 0.95].forEach((hx) => {
    const ear = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 16), bronzeMat);
    ear.position.set(hx, 1.65, 0);
    group.add(ear);
  });

  // Tiered pagoda lid
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.22, 1.28), bronzeMat);
  lid.position.y = 1.82;
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.48, 10), goldTrimMat);
  finial.position.y = 2.15;
  group.add(lid, finial);

  return group;
}

function createIncenseBurner(isNight = false) {
  const group = new THREE.Group();
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0x4b3b2b,
    metalness: 0.68,
    roughness: 0.32,
  });
  const ashMat = new THREE.MeshStandardMaterial({ color: 0xc2bcb0, roughness: 0.9 });
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff5500 });

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.38, 0.65, 24), bronzeMat);
  bowl.position.y = 0.55;
  bowl.castShadow = true;
  group.add(bowl);

  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 0.22, 24), bronzeMat);
  foot.position.y = 0.11;
  group.add(foot);

  const ash = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.08, 20), ashMat);
  ash.position.y = 0.86;
  group.add(ash);

  [-0.12, 0, 0.12].forEach((xOff, idx) => {
    const stick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.85, 8),
      new THREE.MeshStandardMaterial({ color: 0x9e2a1c })
    );
    stick.position.set(xOff, 1.25, (idx - 1) * 0.06);
    stick.rotation.z = -xOff * 0.35;
    group.add(stick);

    const ember = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), emberMat);
    ember.position.set(stick.position.x - xOff * 0.14, 1.67, stick.position.z);
    group.add(ember);
  });

  if (isNight) {
    const emberGlow = new THREE.PointLight(0xff8b38, 0.85, 8, 2);
    emberGlow.position.set(0, 1.45, 0);
    group.add(emberGlow);
  }

  return group;
}

function createLantern(isNight = false) {
  const group = new THREE.Group();
  const redMat = new THREE.MeshStandardMaterial({
    color: 0xd92b2b,
    emissive: 0x7a1208,
    emissiveIntensity: isNight ? 1.25 : 0.55,
    roughness: 0.35,
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4c44e, metalness: 0.6, roughness: 0.3 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), redMat);
  body.scale.set(1, 1.15, 1);
  group.add(body);

  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.09, 14), goldMat);
  capTop.position.y = 0.35;
  group.add(capTop);

  const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.09, 14), goldMat);
  capBot.position.y = -0.35;
  group.add(capBot);

  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.28, 8), goldMat);
  tassel.position.y = -0.52;
  group.add(tassel);

  return group;
}

// Detailed Peach (Hoa Đào) & Apricot (Hoa Mai) Trees with twisted woody branches, individual 5-petal flowers, stamen & green leaves (InstancedMesh for crisp 60fps)
function createDetailedBlossomTree(x, z, type = 'mai', scale = 1, daylight = 1) {
  const group = new THREE.Group();
  const isDao = type === 'dao';

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3e2723, roughness: 0.88 });
  const potMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.42 });
  const goldRimMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.3 });
  const lixiMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });

  // Ceramic Tet pot with gold rim
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.46, 0.56, 18), potMat);
  pot.position.y = 0.28;
  pot.castShadow = true;
  group.add(pot);

  const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 10, 22), goldRimMat);
  potRim.rotation.x = Math.PI / 2;
  potRim.position.y = 0.56;
  group.add(potRim);

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.57, 0.57, 0.05, 16),
    new THREE.MeshStandardMaterial({ color: 0x291d18, roughness: 0.95 })
  );
  soil.position.y = 0.54;
  group.add(soil);

  // Curved organic main trunk using TubeGeometry
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.5, 0),
    new THREE.Vector3(0.08, 1.05, -0.05),
    new THREE.Vector3(-0.06, 1.65, 0.07),
    new THREE.Vector3(0.04, 2.2, -0.03),
  ]);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 14, 0.13, 10, false);
  // Taper trunk radius slightly
  const posAttr = trunkGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const py = posAttr.getY(i);
    const t = THREE.MathUtils.clamp((py - 0.5) / 1.7, 0, 1);
    const factor = 1.25 - t * 0.55;
    const cx = posAttr.getX(i);
    const cz = posAttr.getZ(i);
    posAttr.setX(i, cx * factor);
    posAttr.setZ(i, cz * factor);
  }
  trunkGeo.computeVertexNormals();
  const trunkMesh = new THREE.Mesh(trunkGeo, trunkMat);
  trunkMesh.castShadow = true;
  group.add(trunkMesh);

  // Deterministic pseudo-random generator per tree position
  let seed = Math.abs(Math.floor(x * 73 + z * 137 + (isDao ? 19 : 7))) + 1;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Generate multi-level woody branches & twigs
  const blossomAnchors = [];
  const leafAnchors = [];
  const primaryCount = 6;

  for (let b = 0; b < primaryCount; b++) {
    const angle = (b / primaryCount) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    const startY = 1.35 + (b / primaryCount) * 0.85;
    const reach = 0.85 + rand() * 0.45;
    const rise = 0.55 + rand() * 0.5;

    const p0 = new THREE.Vector3(0, startY, 0);
    const p1 = new THREE.Vector3(
      Math.cos(angle) * reach * 0.48,
      startY + rise * 0.55,
      Math.sin(angle) * reach * 0.48
    );
    const p2 = new THREE.Vector3(
      Math.cos(angle) * reach,
      startY + rise,
      Math.sin(angle) * reach
    );

    const bCurve = new THREE.CatmullRomCurve3([p0, p1, p2]);
    const bMesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 10, 0.048, 7, false), trunkMat);
    bMesh.castShadow = true;
    group.add(bMesh);

    // Hang red lucky envelope (Bao lì xì) on 3 branches
    if (b % 2 === 0) {
      const env = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.17, 0.018), lixiMat);
      env.position.set(p2.x * 0.82, p2.y - 0.14, p2.z * 0.82);
      env.rotation.y = angle;
      group.add(env);
    }

    // Secondary sub-twigs branching off each primary limb
    for (let s = 0; s < 3; s++) {
      const tPos = bCurve.getPoint(0.45 + s * 0.26);
      const subAngle = angle + (s - 1) * 0.68 + (rand() - 0.5) * 0.25;
      const subLen = 0.42 + rand() * 0.26;
      const sEnd = new THREE.Vector3(
        tPos.x + Math.cos(subAngle) * subLen,
        tPos.y + 0.18 + rand() * 0.28,
        tPos.z + Math.sin(subAngle) * subLen
      );
      const sCurve = new THREE.CatmullRomCurve3([
        tPos,
        tPos.clone().lerp(sEnd, 0.5).add(new THREE.Vector3(0, 0.06, 0)),
        sEnd,
      ]);
      const sMesh = new THREE.Mesh(new THREE.TubeGeometry(sCurve, 6, 0.024, 6, false), trunkMat);
      group.add(sMesh);

      // Collect dense blossom & leaf attachment points along twigs
      for (let k = 0; k < 11; k++) {
        const pt = sCurve.getPoint(0.2 + rand() * 0.8);
        pt.x += (rand() - 0.5) * 0.24;
        pt.y += (rand() - 0.5) * 0.2;
        pt.z += (rand() - 0.5) * 0.24;
        blossomAnchors.push(pt);
      }
      for (let l = 0; l < 8; l++) {
        const lpt = sCurve.getPoint(0.25 + rand() * 0.75);
        lpt.x += (rand() - 0.5) * 0.26;
        lpt.y += (rand() - 0.5) * 0.22;
        lpt.z += (rand() - 0.5) * 0.26;
        leafAnchors.push(lpt);
      }
    }
  }

  // Build single 5-petal flower BufferGeometry (từng bông hoa 5 cánh chi tiết)
  const petalShape = new THREE.Shape();
  for (let p = 0; p < 5; p++) {
    const a0 = (p / 5) * Math.PI * 2;
    const aMid = a0 + Math.PI / 5;
    const a1 = ((p + 1) / 5) * Math.PI * 2;
    const rInner = 0.016;
    const rOuter = 0.072;
    if (p === 0) petalShape.moveTo(Math.cos(a0) * rInner, Math.sin(a0) * rInner);
    petalShape.quadraticCurveTo(
      Math.cos(aMid - 0.22) * rOuter,
      Math.sin(aMid - 0.22) * rOuter,
      Math.cos(aMid) * (rOuter * 1.04),
      Math.sin(aMid) * (rOuter * 1.04)
    );
    petalShape.quadraticCurveTo(
      Math.cos(aMid + 0.22) * rOuter,
      Math.sin(aMid + 0.22) * rOuter,
      Math.cos(a1) * rInner,
      Math.sin(a1) * rInner
    );
  }
  const flowerGeo = new THREE.ShapeGeometry(petalShape, 6);
  const flowerMat = new THREE.MeshStandardMaterial({
    color: isDao ? 0xf472b6 : 0xfacc15,
    emissive: isDao ? 0x9d174d : 0x854d0e,
    emissiveIntensity: 0.16,
    roughness: 0.42,
    side: THREE.DoubleSide,
  });

  // Flower stamen centers (nhị hoa đỏ/cam giữa mỗi bông)
  const stamenGeo = new THREE.SphereGeometry(0.017, 6, 6);
  const stamenMat = new THREE.MeshStandardMaterial({
    color: isDao ? 0xbe123c : 0xea580c,
    roughness: 0.4,
  });

  const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, blossomAnchors.length);
  const stamenInst = new THREE.InstancedMesh(stamenGeo, stamenMat, blossomAnchors.length);
  const dummy = new THREE.Object3D();

  blossomAnchors.forEach((pt, idx) => {
    dummy.position.copy(pt);
    dummy.rotation.set(
      (rand() - 0.5) * 2.4,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 2.4
    );
    const fScale = 0.78 + rand() * 0.55;
    dummy.scale.setScalar(fScale);
    dummy.updateMatrix();
    flowerInst.setMatrixAt(idx, dummy.matrix);
    stamenInst.setMatrixAt(idx, dummy.matrix);
  });
  flowerInst.instanceMatrix.needsUpdate = true;
  stamenInst.instanceMatrix.needsUpdate = true;
  group.add(flowerInst, stamenInst);

  // Build individual pointed leaf BufferGeometry (từng chiếc lá non xanh biếc)
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.028, 0.045, 0, 0.105);
  leafShape.quadraticCurveTo(-0.028, 0.045, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 4);
  const leafMat = new THREE.MeshStandardMaterial({
    color: isDao ? 0x4d7c0f : 0x65a30d,
    roughness: 0.5,
    side: THREE.DoubleSide,
  });

  const leafInst = new THREE.InstancedMesh(leafGeo, leafMat, leafAnchors.length);
  leafAnchors.forEach((lpt, idx) => {
    dummy.position.copy(lpt);
    dummy.rotation.set(
      (rand() - 0.5) * 2.2,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 2.2
    );
    dummy.scale.setScalar(0.8 + rand() * 0.5);
    dummy.updateMatrix();
    leafInst.setMatrixAt(idx, dummy.matrix);
  });
  leafInst.instanceMatrix.needsUpdate = true;
  group.add(leafInst);

  // A restrained strand of warm fairy lights follows the outside of the canopy.
  const ledMaterial = new THREE.MeshStandardMaterial({
    color: isDao ? 0xffb5d2 : 0xffe18a,
    emissive: isDao ? 0xff4f91 : 0xffb21d,
    emissiveIntensity: 0.14 + (1 - daylight) * 0.9,
    roughness: 0.28,
  });
  const ledGeometry = new THREE.SphereGeometry(0.045, 7, 6);
  const ledCount = 28;
  const ledInstances = new THREE.InstancedMesh(ledGeometry, ledMaterial, ledCount);
  const ledTransform = new THREE.Object3D();
  for (let i = 0; i < ledCount; i++) {
    const t = i / 28;
    const angle = t * Math.PI * 7;
    const radius = 0.52 + 0.34 * Math.sin(t * Math.PI);
    ledTransform.position.set(Math.cos(angle) * radius, 1.65 + t * 1.38, Math.sin(angle) * radius);
    ledTransform.updateMatrix();
    ledInstances.setMatrixAt(i, ledTransform.matrix);
  }
  ledInstances.instanceMatrix.needsUpdate = true;
  group.add(ledInstances);

  group.scale.setScalar(scale);
  group.position.set(x, 0, z);
  return group;
}

// Indoor decorative vase with detailed 5-petal pink Peach Blossom branches
function createIndoorPeachVase() {
  const group = new THREE.Group();
  const vaseMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    metalness: 0.25,
    roughness: 0.3,
  });
  const goldBandMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.3 });
  const branchMat = new THREE.MeshStandardMaterial({ color: 0x3f2314, roughness: 0.8 });
  const pinkFlowerMat = new THREE.MeshStandardMaterial({
    color: 0xf9a8d4,
    emissive: 0x9d174d,
    emissiveIntensity: 0.2,
    roughness: 0.42,
    side: THREE.DoubleSide,
  });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, side: THREE.DoubleSide });

  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.72, 18), vaseMat);
  vase.position.y = 0.36;
  vase.castShadow = true;
  group.add(vase);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 10, 20), goldBandMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.72;
  group.add(rim);

  const petalGeo = new THREE.CircleGeometry(0.065, 5);
  const leafGeo = new THREE.PlaneGeometry(0.035, 0.085);

  [
    { rotZ: 0.28, rotX: 0.12, h: 1.38 },
    { rotZ: -0.32, rotX: -0.1, h: 1.24 },
    { rotZ: 0.08, rotX: -0.22, h: 1.3 },
  ].forEach((b, bIdx) => {
    const branchGroup = new THREE.Group();
    branchGroup.position.y = 0.68;
    branchGroup.rotation.z = b.rotZ;
    branchGroup.rotation.x = b.rotX;

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.042, b.h, 8), branchMat);
    stem.position.y = b.h / 2;
    branchGroup.add(stem);

    for (let i = 0; i < 16; i++) {
      const by = 0.35 + (i / 16) * (b.h - 0.25);
      const ang = i * 1.9 + bIdx;
      const rad = 0.06 + (i % 3) * 0.045;
      const flower = new THREE.Mesh(petalGeo, pinkFlowerMat);
      flower.position.set(Math.cos(ang) * rad, by, Math.sin(ang) * rad);
      flower.rotation.set(ang * 0.5, ang, 0.4);
      branchGroup.add(flower);

      if (i % 2 === 0) {
        const lf = new THREE.Mesh(leafGeo, leafMat);
        lf.position.set(-Math.cos(ang) * (rad * 0.85), by + 0.03, -Math.sin(ang) * (rad * 0.85));
        lf.rotation.set(0.5, ang, 0.7);
        branchGroup.add(lf);
      }
    }

    group.add(branchGroup);
  });

  return group;
}

const BASE_AVATAR_COLORS = {
  monk_gold: 0xd97706,
  youth_red: 0xc82828,
  youth_lotus: 0xd95b78,
  monk_blue: 0x2563eb,
  monk_brown: 0x784b2a,
  jade_green: 0x059669,
  royal_purple: 0x7c3aed,
  cloud_white: 0xe7e5e4,
};

function createPrisonerStripeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  for (let y = 0; y < 128; y += 16) {
    ctx.fillStyle = (y / 16) % 2 === 0 ? '#18181b' : '#f8fafc';
    ctx.fillRect(0, y, 128, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2.2);
  return tex;
}

function createLeopardPrintTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#d4a359';
  ctx.fillRect(0, 0, 256, 256);
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 68; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 7 + rand() * 8;
    ctx.fillStyle = '#6b3e1b';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.72, r * 0.52, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1c1208';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.78, rand() * 1.4, rand() * 1.4 + Math.PI * 1.55);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createPoliceEmblemTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(64, 64, 48, 0.3, Math.PI * 2 - 0.3);
  ctx.stroke();
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(64, 64, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const a2 = a1 + Math.PI / 5;
    ctx.lineTo(64 + Math.cos(a1) * 16, 64 + Math.sin(a1) * 16);
    ctx.lineTo(64 + Math.cos(a2) * 7, 64 + Math.sin(a2) * 7);
  }
  ctx.closePath();
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function createCharacterFaceTexture(eyeStyle = 'two_lid', mouthStyle = 'smile') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  // Left and right eye centers in UV space (head front faces -Z)
  const drawEye = (cx, cy, isRight) => {
    ctx.save();
    ctx.strokeStyle = '#18181b';
    ctx.fillStyle = '#18181b';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (eyeStyle === 'squint') {
      // Mắt híp
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy + 2);
      ctx.quadraticCurveTo(cx, cy - 6, cx + 20, cy + 2);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy + 7);
      ctx.lineTo(cx + 16, cy + 7);
      ctx.stroke();
    } else if (eyeStyle === 'laugh') {
      // Mắt cười (^ ^)
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy + 12, 20, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else if (eyeStyle === 'monolid') {
      // Mắt 1 mí
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 16, 8, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = '#18181b';
      ctx.fill();
    } else if (eyeStyle === 'two_lid') {
      // Mắt 2 mí
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy + 6, 20, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 17, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = '#18181b';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 3, cy - 2, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    } else if (eyeStyle === 'dove') {
      // Mắt bồ câu (to tròn hiền hậu)
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 20, 17, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 3, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#1e1b18';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 3, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    } else if (eyeStyle === 'anime') {
      // Mắt long lanh anime
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 19, 21, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.stroke();
      const grad = ctx.createLinearGradient(cx, cy - 14, cx, cy + 18);
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(1, '#4f46e5');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 14, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - 5, cy - 5, 5.5, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy + 9, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (eyeStyle === 'cry') {
      // Mắt khóc
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy + 2);
      ctx.quadraticCurveTo(cx, cy - 10, cx + 18, cy + 2);
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(cx + (isRight ? 6 : -6), cy + 18, 6, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + (isRight ? 8 : -8), cy + 34, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (eyeStyle === 'cross') {
      // Mắt lé
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 18, 14, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.stroke();
      const offset = isRight ? -7 : 7;
      ctx.beginPath();
      ctx.arc(cx + offset, cy + 2, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = '#18181b';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + offset - 2, cy - 2, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
    ctx.restore();
  };

  drawEye(84, 112, false);
  drawEye(172, 112, true);

  // Mouth (no nose!)
  ctx.save();
  ctx.strokeStyle = '#18181b';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const mx = 128;
  const my = 176;

  if (mouthStyle === 'pout') {
    // Mồm mếu
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(mx, my + 16, 20, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  } else if (mouthStyle === 'smile') {
    // Mồm cười mỉm
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(mx, my - 10, 22, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
  } else if (mouthStyle === 'grin') {
    // Mồm cười nhe răng
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(mx - 26, my - 4);
    ctx.lineTo(mx + 26, my - 4);
    ctx.arc(mx, my - 4, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2.5;
    [-10, 0, 10].forEach((tx) => {
      ctx.beginPath();
      ctx.moveTo(mx + tx, my - 4);
      ctx.lineTo(mx + tx, my + 19);
      ctx.stroke();
    });
  } else if (mouthStyle === 'tongue') {
    // Mồm thè lưỡi
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(mx, my - 2, 22, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#7f1d1d';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.ellipse(mx + 4, my + 14, 11, 14, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mouthStyle === 'drool') {
    // Mồm chảy dớt
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.ellipse(mx, my + 2, 16, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7f1d1d';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath();
    ctx.moveTo(mx + 8, my + 8);
    ctx.quadraticCurveTo(mx + 14, my + 28, mx + 9, my + 34);
    ctx.quadraticCurveTo(mx + 3, my + 28, mx + 8, my + 8);
    ctx.fill();
  } else if (mouthStyle === 'gap_tooth') {
    // Mồm mất răng
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(mx - 24, my - 4);
    ctx.lineTo(mx + 24, my - 4);
    ctx.arc(mx, my - 4, 24, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#18181b';
    ctx.fillRect(mx - 5, my - 3, 10, 14);
  } else if (mouthStyle === 'thick_lips') {
    // Mồm môi tều
    ctx.fillStyle = '#e11d48';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(mx, my - 4, 22, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(mx, my + 7, 24, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Local forward of character is -Z. Uses bodyPivot -> headPivot for natural forward bowing
export function createPlayerCharacter(avatarStyle = 'monk_gold') {
  const [
    baseStyle = 'monk_gold',
    hairStyle = 'short',
    outfitStyle = 'robe',
    topHex,
    bottomHex,
    eyeStyle = 'two_lid',
    mouthStyle = 'smile',
  ] = avatarStyle.split('|');
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const baseColor = BASE_AVATAR_COLORS[baseStyle] ?? 0xd97706;
  const parseHex = (hex, fallback) => {
    if (!hex || !hex.startsWith('#')) return fallback;
    const parsed = parseInt(hex.slice(1), 16);
    return Number.isNaN(parsed) ? fallback : parsed;
  };

  const setColors = {
    soldier: { top: 0x4b5d36, bottom: 0x3a4928 },
    police: { top: 0x2f6e2c, bottom: 0x275d24 },
    doctor: { top: 0xf8fafc, bottom: 0x334155 },
    firefighter: { top: 0x1e293b, bottom: 0x1e293b },
    prisoner: { top: 0xf8fafc, bottom: 0xf8fafc },
    tribal: { top: 0xd4a359, bottom: 0xd4a359 },
    student: { top: 0xf8fafc, bottom: 0x1e3a5f },
    robe: { top: baseColor, bottom: baseColor },
  };
  const chosenSet = setColors[outfitStyle] || setColors.robe;
  const topColor = outfitStyle === 'custom' ? parseHex(topHex, baseColor) : chosenSet.top;
  const bottomColor = outfitStyle === 'custom' ? parseHex(bottomHex, 0x1f2937) : chosenSet.bottom;

  const prisonerTex = outfitStyle === 'prisoner' ? createPrisonerStripeTexture() : null;
  const leopardTex = outfitStyle === 'tribal' ? createLeopardPrintTexture() : null;

  const topMat = prisonerTex
    ? new THREE.MeshStandardMaterial({ map: prisonerTex, roughness: 0.65 })
    : leopardTex
    ? new THREE.MeshStandardMaterial({ map: leopardTex, roughness: 0.72 })
    : new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.52 });
  const bottomMat = prisonerTex
    ? new THREE.MeshStandardMaterial({ map: prisonerTex, roughness: 0.65 })
    : leopardTex
    ? new THREE.MeshStandardMaterial({ map: leopardTex, roughness: 0.72 })
    : new THREE.MeshStandardMaterial({ color: bottomColor, roughness: 0.62 });

  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.7 });
  const beltMat = new THREE.MeshStandardMaterial({ color: outfitStyle === 'tribal' ? 0x18181b : 0x292524, roughness: 0.45 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbd3b4, roughness: 0.58 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1c1b1e, roughness: 0.62 });
  const fadeHairMat = new THREE.MeshStandardMaterial({ color: 0x353338, roughness: 0.72 });
  const furMat = new THREE.MeshStandardMaterial({ color: 0x8b3e16, roughness: 0.92 });
  const barefoot = outfitStyle === 'prisoner' || outfitStyle === 'tribal';

  // Lower body with articulated hip pivots (legLeftPivot, legRightPivot) for walking animation
  const legLeftPivot = new THREE.Group();
  legLeftPivot.position.set(-0.105, 0.52, 0);
  const legRightPivot = new THREE.Group();
  legRightPivot.position.set(0.105, 0.52, 0);
  bodyPivot.add(legLeftPivot, legRightPivot);

  if (outfitStyle === 'robe') {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 0.54, 18), bottomMat);
    skirt.position.y = 0.27;
    skirt.castShadow = true;
    bodyPivot.add(skirt);
  } else if (outfitStyle === 'tribal') {
    // Bare legs + ragged leopard loincloth + fur-trimmed ankle wraps
    [legLeftPivot, legRightPivot].forEach((pivot) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.068, 0.5, 14), skinMat);
      leg.position.set(0, -0.24, 0);
      leg.castShadow = true;
      pivot.add(leg);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.06, 0.18), skinMat);
      foot.position.set(0, -0.49, -0.02);
      pivot.add(foot);

      const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.072, 0.17, 12), bottomMat);
      wrap.position.set(0, -0.36, 0);
      pivot.add(wrap);

      const wrapFur = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.026, 7, 14), furMat);
      wrapFur.rotation.x = Math.PI / 2;
      wrapFur.position.set(0, -0.27, 0);
      pivot.add(wrapFur);
    });
    const loincloth = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.275, 0.28, 16), bottomMat);
    loincloth.position.y = 0.39;
    bodyPivot.add(loincloth);
    const hipFur = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.038, 8, 18), furMat);
    hipFur.rotation.x = Math.PI / 2;
    hipFur.position.y = 0.51;
    bodyPivot.add(hipFur);
  } else {
    [legLeftPivot, legRightPivot].forEach((pivot) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.5, 14), bottomMat);
      leg.position.set(0, -0.24, 0);
      leg.castShadow = true;
      pivot.add(leg);

      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(barefoot ? 0.115 : 0.13, barefoot ? 0.06 : 0.08, barefoot ? 0.18 : 0.2),
        barefoot ? skinMat : shoeMat
      );
      foot.position.set(0, barefoot ? -0.49 : -0.48, -0.025);
      foot.castShadow = true;
      pivot.add(foot);
    });
  }

  // Waist belt
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.232, 0.236, outfitStyle === 'tribal' ? 0.085 : 0.065, 18), beltMat);
  belt.position.y = 0.55;
  bodyPivot.add(belt);

  // Upper body with articulated shoulder pivots (armLeftPivot, armRightPivot)
  const armLeftPivot = new THREE.Group();
  armLeftPivot.position.set(-0.27, 0.99, 0);
  const armRightPivot = new THREE.Group();
  armRightPivot.position.set(0.27, 0.99, 0);
  bodyPivot.add(armLeftPivot, armRightPivot);

  if (outfitStyle === 'tribal') {
    const bareTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.222, 0.23, 0.52, 18), skinMat);
    bareTorso.position.y = 0.81;
    bareTorso.castShadow = true;
    bodyPivot.add(bareTorso);

    const tunic = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.236, 0.34, 18), topMat);
    tunic.position.y = 0.72;
    bodyPivot.add(tunic);

    const shoulderStrap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.45), topMat);
    shoulderStrap.position.set(-0.08, 0.92, 0);
    shoulderStrap.rotation.z = -0.45;
    bodyPivot.add(shoulderStrap);

    const chestFur = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.48, 10), furMat);
    chestFur.position.set(0.02, 0.91, -0.21);
    chestFur.rotation.z = -0.82;
    bodyPivot.add(chestFur);

    [armLeftPivot, armRightPivot].forEach((pivot, idx) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.44, 12), skinMat);
      arm.position.set(0, -0.21, 0);
      arm.rotation.z = idx === 0 ? 0.08 : -0.08;
      arm.castShadow = true;
      pivot.add(arm);

      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), skinMat);
      palm.position.set(idx === 0 ? -0.015 : 0.015, -0.44, 0);
      pivot.add(palm);
    });
  } else {
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.235, 0.52, 18), topMat);
    torso.position.y = 0.81;
    torso.castShadow = true;
    bodyPivot.add(torso);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.028, 8, 18), topMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.06;
    bodyPivot.add(collar);

    [armLeftPivot, armRightPivot].forEach((pivot, idx) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.05, 0.44, 12), topMat);
      arm.position.set(0, -0.21, 0);
      arm.rotation.z = idx === 0 ? 0.08 : -0.08;
      arm.castShadow = true;
      pivot.add(arm);

      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), skinMat);
      palm.position.set(idx === 0 ? -0.015 : 0.015, -0.44, 0);
      pivot.add(palm);
    });
  }

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.08, 0);
  bodyPivot.add(headPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.12, 12), skinMat);
  neck.position.y = 0.04;
  headPivot.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.245, 24, 20), skinMat);
  head.position.y = 0.24;
  head.castShadow = true;
  headPivot.add(head);

  // Ears
  [-0.235, 0.235].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), skinMat);
    ear.scale.set(0.5, 0.95, 0.7);
    ear.position.set(ex, 0.23, 0.01);
    headPivot.add(ear);
  });

  // Clean, fitted hairstyles (never cover the eyes; zero protruding blobs)
  if (hairStyle !== 'shaved') {
    const addLock = (rx, ry, rz, x, y, z, rotX = 0, rotY = 0, rotZ = 0, mat = hairMat) => {
      const lock = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat);
      lock.scale.set(rx, ry, rz);
      lock.position.set(x, y, z);
      lock.rotation.set(rotX, rotY, rotZ);
      headPivot.add(lock);
      return lock;
    };

    if (hairStyle === 'undercut') {
      // High-volume slicked-back undercut: faded sides + solid raised pompadour crown anchored deep into scalp
      const fade = new THREE.Mesh(new THREE.SphereGeometry(0.249, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.44), fadeHairMat);
      fade.position.y = 0.24;
      fade.rotation.x = 0.24;
      headPivot.add(fade);
      const crown = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), hairMat);
      crown.scale.set(0.165, 0.145, 0.205);
      crown.position.set(0, 0.425, 0.015);
      crown.rotation.x = 0.18;
      headPivot.add(crown);
    } else if (hairStyle === 'parted') {
      // Clear 7/3 side-parted hair with visible scalp parting groove between 7 and 3 sections
      const backBase = new THREE.Mesh(new THREE.SphereGeometry(0.249, 24, 16, Math.PI * 0.05, Math.PI * 0.9, 0, Math.PI * 0.44), hairMat);
      backBase.position.y = 0.24;
      backBase.rotation.x = 0.24;
      headPivot.add(backBase);
      // Larger side (7/10): from parting groove (1.41π) across right forehead & temple to back
      const sideSeven = new THREE.Mesh(new THREE.SphereGeometry(0.255, 24, 18, Math.PI * 1.41, Math.PI * 1.09, 0, Math.PI * 0.43), hairMat);
      sideSeven.position.y = 0.242;
      sideSeven.rotation.x = 0.24;
      headPivot.add(sideSeven);
      // Smaller side (3/10): from back across left temple up to parting groove (1.34π)
      const sideThree = new THREE.Mesh(new THREE.SphereGeometry(0.254, 24, 18, Math.PI * 0.5, Math.PI * 0.84, 0, Math.PI * 0.42), hairMat);
      sideThree.position.y = 0.241;
      sideThree.rotation.x = 0.24;
      headPivot.add(sideThree);
    } else if (hairStyle === 'short') {
      // Clean natural short hair: sleek fitted cap tilted back so eyes & forehead are fully visible
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.252, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.45), hairMat);
      cap.position.y = 0.24;
      cap.rotation.x = 0.25;
      headPivot.add(cap);
    } else if (hairStyle === 'long') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.256, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.46), hairMat);
      cap.position.y = 0.24;
      cap.rotation.x = 0.26;
      headPivot.add(cap);
      addLock(0.052, 0.22, 0.075, -0.205, 0.11, 0.01, 0, 0, 0.08);
      addLock(0.052, 0.22, 0.075, 0.205, 0.11, 0.01, 0, 0, -0.08);
      addLock(0.21, 0.35, 0.11, 0, 0.02, 0.18, 0.08, 0, 0);
      addLock(0.14, 0.28, 0.085, -0.1, -0.06, 0.19, 0.1, 0, 0.06);
      addLock(0.14, 0.28, 0.085, 0.1, -0.06, 0.19, 0.1, 0, -0.06);
    } else if (hairStyle === 'ponytail') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.255, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.46), hairMat);
      cap.position.y = 0.24;
      cap.rotation.x = 0.26;
      headPivot.add(cap);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 16), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
      band.position.set(0, 0.34, 0.24);
      band.rotation.x = 0.45;
      headPivot.add(band);
      addLock(0.085, 0.25, 0.085, 0, 0.14, 0.31, 0.38, 0, 0);
      addLock(0.07, 0.18, 0.07, 0, -0.04, 0.35, 0.12, 0, 0);
    } else if (hairStyle === 'bun') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.255, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.46), hairMat);
      cap.position.y = 0.24;
      cap.rotation.x = 0.26;
      headPivot.add(cap);
      addLock(0.135, 0.12, 0.135, 0, 0.48, 0.09);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 }));
      pin.position.set(0, 0.49, 0.09);
      pin.rotation.z = 1.15;
      headPivot.add(pin);
    } else if (hairStyle === 'bob') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.256, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.46), hairMat);
      cap.position.y = 0.24;
      cap.rotation.x = 0.26;
      headPivot.add(cap);
      addLock(0.055, 0.16, 0.09, -0.205, 0.16, 0.03, 0, 0, -0.08);
      addLock(0.055, 0.16, 0.09, 0.205, 0.16, 0.03, 0, 0, 0.08);
      addLock(0.2, 0.17, 0.1, 0, 0.15, 0.19, -0.1, 0, 0);
    }
  }

  if (outfitStyle === 'student') {
    const scarf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.32, 3), new THREE.MeshStandardMaterial({ color: 0xc8202c }));
    scarf.position.set(0, 0.92, -0.24);
    scarf.rotation.x = -0.4;
    bodyPivot.add(scarf);
  } else if (outfitStyle === 'firefighter') {
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf4cf43, metalness: 0.2 });
    [0.36, 0.65, 0.88].forEach((y) => {
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.238, 0.022, 6, 18), stripeMat);
      stripe.position.y = y;
      stripe.rotation.x = Math.PI / 2;
      bodyPivot.add(stripe);
    });
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.285, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.44), new THREE.MeshStandardMaterial({ color: 0xd62828 }));
    helmet.position.y = 0.42;
    headPivot.add(helmet);
  } else if (outfitStyle === 'soldier') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.265, 0.1, 14), new THREE.MeshStandardMaterial({ color: 0x4c6037 }));
    cap.position.y = 0.49;
    headPivot.add(cap);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.12), new THREE.MeshStandardMaterial({ color: 0x111827 }));
    visor.position.set(0, 0.44, -0.25);
    headPivot.add(visor);
  } else if (outfitStyle === 'police') {
    // Vietnamese Police Uniform (Olive Green + White Shirt + Green Tie + Red Collar Tabs + Epaulets + Nameplate + Kepi Cap)
    const policeRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
    const policeGoldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.25 });
    const whiteShirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    const tieMat = new THREE.MeshStandardMaterial({ color: 0x1f4f1d, roughness: 0.5 });

    // White dress shirt V-neck & tie
    const shirtV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.04), whiteShirtMat);
    shirtV.position.set(0, 0.99, -0.215);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.2, 0.03), tieMat);
    tie.position.set(0, 0.92, -0.228);
    bodyPivot.add(shirtV, tie);

    // Red collar tabs & shoulder epaulets with gold trim
    [-0.085, 0.085].forEach((tx) => {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.085, 0.025), policeRedMat);
      tab.position.set(tx, 1.0, -0.22);
      tab.rotation.z = tx < 0 ? 0.18 : -0.18;
      bodyPivot.add(tab);
    });
    [-0.175, 0.175].forEach((ex) => {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.032, 0.11), policeRedMat);
      ep.position.set(ex, 1.07, 0);
      ep.rotation.z = ex < 0 ? 0.15 : -0.15;
      bodyPivot.add(ep);
    });

    // Blue nameplate on right chest + chest pocket buttons + center gold buttons
    const nameplate = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.036, 0.02), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
    nameplate.position.set(-0.11, 0.84, -0.232);
    bodyPivot.add(nameplate);
    [0.8, 0.67].forEach((by) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), policeGoldMat);
      btn.position.set(0, by, -0.235);
      bodyPivot.add(btn);
    });
    [-0.11, 0.11].forEach((px) => {
      const pBtn = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), policeGoldMat);
      pBtn.position.set(px, 0.76, -0.235);
      bodyPivot.add(pBtn);
    });

    // Police Kepi Cap: wide olive crown, red band, braided gold cord, glossy visor, central emblem
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.255, 0.11, 20), topMat);
    capTop.position.set(0, 0.51, 0.02);
    capTop.rotation.x = 0.08;
    const capBand = new THREE.Mesh(new THREE.CylinderGeometry(0.258, 0.258, 0.075, 20), policeRedMat);
    capBand.position.set(0, 0.445, 0);
    const goldCord = new THREE.Mesh(new THREE.TorusGeometry(0.258, 0.016, 8, 22), policeGoldMat);
    goldCord.rotation.x = Math.PI / 2;
    goldCord.position.set(0, 0.415, 0);
    const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.28, 0.022, 16, 1, false, -Math.PI * 0.38, Math.PI * 0.76), new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.25 }));
    visor.position.set(0, 0.405, -0.05);
    visor.rotation.x = 0.22;
    visor.rotation.y = Math.PI;
    const emblem = new THREE.Mesh(
      new THREE.PlaneGeometry(0.11, 0.11),
      new THREE.MeshBasicMaterial({ map: createPoliceEmblemTexture(), transparent: true, side: THREE.DoubleSide })
    );
    emblem.position.set(0, 0.515, -0.275);
    headPivot.add(capTop, capBand, goldCord, visor, emblem);
  } else if (outfitStyle === 'doctor') {
    const crossMat = new THREE.MeshBasicMaterial({ color: 0xc92732 });
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.025), crossMat);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.025), crossMat);
    crossV.position.set(0.13, 0.82, -0.23);
    crossH.position.set(0.13, 0.82, -0.23);
    bodyPivot.add(crossV, crossH);
  } else if (outfitStyle === 'prisoner') {
    // Striped round prisoner cap (no visor) + white undershirt V-neck + silver handcuff on left wrist
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.11, 18), topMat);
    cap.position.y = 0.46;
    headPivot.add(cap);
    const undershirt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 0.04), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    undershirt.position.set(0, 1.01, -0.215);
    bodyPivot.add(undershirt);
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.78, roughness: 0.25 });
    const cuff1 = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.012, 8, 16), cuffMat);
    cuff1.rotation.x = Math.PI / 2;
    cuff1.position.set(-0.285, 0.59, 0);
    const cuff2 = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.011, 8, 16), cuffMat);
    cuff2.position.set(-0.31, 0.49, 0);
    bodyPivot.add(cuff1, cuff2);
  } else if (outfitStyle === 'tribal') {
    // Leopard headband around forehead with hanging side tails (matching reference photo, no feathers!)
    const headband = new THREE.Mesh(new THREE.CylinderGeometry(0.256, 0.256, 0.075, 22, 1, true), topMat);
    headband.position.set(0, 0.36, 0);
    headPivot.add(headband);
    [-0.24, 0.24].forEach((tx) => {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.22, 0.05), topMat);
      tail.position.set(tx, 0.24, 0.08);
      tail.rotation.z = tx < 0 ? 0.18 : -0.18;
      headPivot.add(tail);
    });
  }

  const facePatch = new THREE.Mesh(
    new THREE.SphereGeometry(0.248, 28, 18, Math.PI * 1.24, Math.PI * 0.52, Math.PI * 0.24, Math.PI * 0.52),
    new THREE.MeshBasicMaterial({ map: createCharacterFaceTexture(eyeStyle, mouthStyle), transparent: true, alphaTest: 0.04 })
  );
  facePatch.position.y = 0.24;
  headPivot.add(facePatch);

  const handsGroup = new THREE.Group();
  handsGroup.position.set(0, 0.96, -0.44);
  handsGroup.visible = false;

  const stickMat = new THREE.MeshStandardMaterial({ color: 0x9e2a1c });
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff5500 });
  [-0.025, 0, 0.025].forEach((sx, idx) => {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.56, 8), stickMat);
    stick.position.set(sx, 0.22, -0.03 + (idx - 1) * 0.012);
    stick.rotation.x = -0.22;
    handsGroup.add(stick);

    const ember = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), emberMat);
    ember.position.set(sx, 0.49, -0.09 + (idx - 1) * 0.012);
    handsGroup.add(ember);
  });

  bodyPivot.add(handsGroup);

  const carryArmsGroup = new THREE.Group();
  carryArmsGroup.position.set(0, 0.98, -0.18);
  carryArmsGroup.visible = false;
  [-0.28, 0.28].forEach((ax) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(ax, 0, 0);
    armPivot.rotation.x = Math.PI * 0.62;
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.54, 10), topMat);
    sleeve.position.y = 0.27;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), skinMat);
    hand.position.y = 0.56;
    armPivot.add(sleeve, hand);
    carryArmsGroup.add(armPivot);
  });
  bodyPivot.add(carryArmsGroup);

  const stunStarsGroup = new THREE.Group();
  stunStarsGroup.position.set(0, 1.82, 0);
  stunStarsGroup.visible = false;
  const starRingMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.75, side: THREE.DoubleSide });
  const stunOrbitRing = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.4, 24), starRingMat);
  stunOrbitRing.rotation.x = Math.PI / 2;
  stunStarsGroup.add(stunOrbitRing);
  const starMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), starMat);
    star.position.set(Math.cos(a) * 0.38, 0.02, Math.sin(a) * 0.38);
    stunStarsGroup.add(star);
  }
  root.add(stunStarsGroup);

  return { root, bodyPivot, headPivot, handsGroup, carryArmsGroup, stunStarsGroup, armLeftPivot, armRightPivot, legLeftPivot, legRightPivot };
}

function createPlayerNameTag(name) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(28, 25, 23, 0.78)';
  ctx.beginPath();
  ctx.roundRect(10, 10, 492, 108, 28);
  ctx.fill();
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff7ed';
  ctx.fillText(String(name || 'Người chơi').slice(0, 22), 256, 64, 460);
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const tag = new THREE.Sprite(material);
  tag.scale.set(1.8, 0.45, 1);
  tag.position.y = 2.25;
  return tag;
}

function createMeritBubble(text = '+5') {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw "+5" text (transparent background, no border)
  ctx.font = 'bold 68px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowBlur = 8;
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(69, 26, 3, 0.92)';
  ctx.strokeText(text, 198, 76);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#fde047';
  ctx.fillText(text, 198, 76);

  // Draw golden-pink lotus icon next to "+5"
  const lx = 258;
  const ly = 84;
  ctx.save();
  ctx.translate(lx, ly);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 6;
  const drawPetal = (angle, scaleX, scaleY, fill, stroke) => {
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(scaleX, -scaleY * 0.55, 0, -scaleY);
    ctx.quadraticCurveTo(-scaleX, -scaleY * 0.55, 0, 0);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = stroke;
    ctx.stroke();
    ctx.restore();
  };
  drawPetal(-0.62, 16, 44, '#f472b6', '#9d174d');
  drawPetal(0.62, 16, 44, '#f472b6', '#9d174d');
  drawPetal(-0.3, 18, 52, '#f9a8d4', '#be185d');
  drawPetal(0.3, 18, 52, '#f9a8d4', '#be185d');
  drawPetal(0, 20, 58, '#fde047', '#b45309');
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1.75, 0.65, 1);
  sprite.position.y = 2.15;
  sprite.visible = false;
  sprite.renderOrder = 10;
  return sprite;
}

function disposeObject3D(root) {
  root?.traverse((node) => {
    node.geometry?.dispose();
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    materials.filter(Boolean).forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value?.isTexture) value.dispose();
      });
      material.dispose();
    });
  });
}

// Bald Buddhist monk NPC with dedicated hip/torso pivot (bodyPivot) + neck/head pivot (headPivot)
// NOTE: Local forward is -Z, so negative rotation.x leans forward (-Z) and tilts head downward!
function createMonkBotCharacter(variant = 'brown') {
  const root = new THREE.Group();

  // Lower skirt base stays grounded while upper torso bends forward cleanly from the waist
  const robeTex = createMonkRobeTexture(variant);
  const robeMat = new THREE.MeshStandardMaterial({ map: robeTex, roughness: 0.65 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf3c6a5, roughness: 0.58 });
  const beadMat = new THREE.MeshStandardMaterial({ color: 0x3b180b, roughness: 0.4 });

  const lowerRobe = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.56, 18), robeMat);
  lowerRobe.position.y = 0.28;
  lowerRobe.castShadow = true;
  root.add(lowerRobe);

  // Waist pivot at y = 0.54 for natural forward torso bend
  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, 0.54, 0);
  root.add(bodyPivot);

  const upperRobe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.31, 0.54, 18), robeMat);
  upperRobe.position.y = 0.26;
  upperRobe.castShadow = true;
  bodyPivot.add(upperRobe);

  if (variant === 'kasaya') {
    const wrapMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.5 });
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.055, 8, 18), wrapMat);
    wrap.position.set(0, 0.42, 0);
    wrap.rotation.set(Math.PI / 2.2, 0.38, 0);
    bodyPivot.add(wrap);
  }

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), beadMat);
    bead.position.set(Math.sin(a) * 0.17, 0.48 - Math.cos(a) * 0.04, -Math.cos(a) * 0.17);
    bodyPivot.add(bead);
  }

  // Dedicated Neck/Head pivot so head bows slightly downward when greeting
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.54, 0);
  bodyPivot.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.245, 22, 18), skinMat);
  head.position.y = 0.21;
  head.castShadow = true;
  headPivot.add(head);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x18181b });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), eyeMat);
  leftEye.position.set(-0.08, 0.23, -0.225);
  const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), eyeMat);
  rightEye.position.set(0.08, 0.23, -0.225);
  headPivot.add(leftEye, rightEye);

  // Clasped palms for bowing / chanting
  const claspHands = new THREE.Group();
  claspHands.position.set(0, 0.38, -0.31);
  const palmL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.13, 0.08), skinMat);
  palmL.position.x = -0.025;
  palmL.rotation.z = -0.15;
  const palmR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.13, 0.08), skinMat);
  palmR.position.x = 0.025;
  palmR.rotation.z = 0.15;
  claspHands.add(palmL, palmR);
  bodyPivot.add(claspHands);

  // Watering can prop
  const wateringCan = new THREE.Group();
  wateringCan.position.set(0.32, 0.04, -0.22);
  wateringCan.visible = false;
  const canMat = new THREE.MeshStandardMaterial({ color: 0x15803d, metalness: 0.3, roughness: 0.45 });
  const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.24, 12), canMat);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.26, 8), canMat);
  spout.position.set(0, 0.04, -0.16);
  spout.rotation.x = -0.75;
  wateringCan.add(canBody, spout);
  bodyPivot.add(wateringCan);

  return { root, bodyPivot, headPivot, claspHands, wateringCan };
}

// Circle-vs-AABB collision push-out
function resolveCircleAABB(pos, radius, box) {
  const closestX = THREE.MathUtils.clamp(pos.x, box.minX, box.maxX);
  const closestZ = THREE.MathUtils.clamp(pos.z, box.minZ, box.maxZ);
  const dx = pos.x - closestX;
  const dz = pos.z - closestZ;
  const distSq = dx * dx + dz * dz;

  if (distSq >= radius * radius) return;

  if (distSq > 0.00001) {
    const dist = Math.sqrt(distSq);
    const push = radius - dist;
    pos.x += (dx / dist) * push;
    pos.z += (dz / dist) * push;
  } else {
    const leftPen = Math.abs(pos.x - box.minX);
    const rightPen = Math.abs(box.maxX - pos.x);
    const topPen = Math.abs(pos.z - box.minZ);
    const botPen = Math.abs(box.maxZ - pos.z);
    const minPen = Math.min(leftPen, rightPen, topPen, botPen);
    if (minPen === leftPen) pos.x = box.minX - radius;
    else if (minPen === rightPen) pos.x = box.maxX + radius;
    else if (minPen === topPen) pos.z = box.minZ - radius;
    else pos.z = box.maxZ + radius;
  }
}

function circleIntersectsAABB(pos, radius, box) {
  const closestX = THREE.MathUtils.clamp(pos.x, box.minX, box.maxX);
  const closestZ = THREE.MathUtils.clamp(pos.z, box.minZ, box.maxZ);
  const dx = pos.x - closestX;
  const dz = pos.z - closestZ;
  return dx * dx + dz * dz < radius * radius;
}

// ============================================================================
// FULL-MAP A* NAVIGATION GRID FOR MONK BOTS (Prevents wall stuck & navigates stairs)
// ============================================================================
class TempleNavGrid {
  constructor(minX, maxX, minZ, maxZ, cellSize = 0.75) {
    this.minX = minX;
    this.maxX = maxX;
    this.minZ = minZ;
    this.maxZ = maxZ;
    this.cellSize = cellSize;
    this.cols = Math.ceil((maxX - minX) / cellSize);
    this.rows = Math.ceil((maxZ - minZ) / cellSize);
    this.blocked = new Uint8Array(this.cols * this.rows);
  }

  worldToGrid(x, z) {
    const c = THREE.MathUtils.clamp(Math.floor((x - this.minX) / this.cellSize), 0, this.cols - 1);
    const r = THREE.MathUtils.clamp(Math.floor((z - this.minZ) / this.cellSize), 0, this.rows - 1);
    return { c, r };
  }

  gridToWorld(c, r) {
    return new THREE.Vector3(
      this.minX + (c + 0.5) * this.cellSize,
      0,
      this.minZ + (r + 0.5) * this.cellSize
    );
  }

  isWalkable(c, r) {
    if (c < 0 || c >= this.cols || r < 0 || r >= this.rows) return false;
    return this.blocked[r * this.cols + c] === 0;
  }

  bakeFromColliders(colliders, botRadius = 0.44) {
    this.blocked.fill(0);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const wx = this.minX + (c + 0.5) * this.cellSize;
        const wz = this.minZ + (r + 0.5) * this.cellSize;
        for (let i = 0; i < colliders.length; i++) {
          const box = colliders[i];
          const cx = THREE.MathUtils.clamp(wx, box.minX, box.maxX);
          const cz = THREE.MathUtils.clamp(wz, box.minZ, box.maxZ);
          const dSq = (wx - cx) * (wx - cx) + (wz - cz) * (wz - cz);
          if (dSq < botRadius * botRadius) {
            this.blocked[r * this.cols + c] = 1;
            break;
          }
        }
      }
    }
  }

  findNearestWalkable(c, r) {
    if (this.isWalkable(c, r)) return { c, r };
    for (let rad = 1; rad <= 10; rad++) {
      for (let dr = -rad; dr <= rad; dr++) {
        for (let dc = -rad; dc <= rad; dc++) {
          if (Math.abs(dr) !== rad && Math.abs(dc) !== rad) continue;
          const nc = c + dc;
          const nr = r + dr;
          if (this.isWalkable(nc, nr)) return { c: nc, r: nr };
        }
      }
    }
    return { c, r };
  }

  findPath(startVec, goalVec) {
    const sRaw = this.worldToGrid(startVec.x, startVec.z);
    const gRaw = this.worldToGrid(goalVec.x, goalVec.z);
    const start = this.findNearestWalkable(sRaw.c, sRaw.r);
    const goal = this.findNearestWalkable(gRaw.c, gRaw.r);

    if (start.c === goal.c && start.r === goal.r) {
      return [goalVec.clone()];
    }

    const total = this.cols * this.rows;
    const gScore = new Float32Array(total).fill(Infinity);
    const fScore = new Float32Array(total).fill(Infinity);
    const cameFrom = new Int32Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const open = [];

    const startIdx = start.r * this.cols + start.c;
    const goalIdx = goal.r * this.cols + goal.c;
    gScore[startIdx] = 0;
    fScore[startIdx] = Math.hypot(goal.c - start.c, goal.r - start.r);
    open.push(startIdx);

    const dirs = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [1, 1, 1.414],
      [1, -1, 1.414],
      [-1, 1, 1.414],
      [-1, -1, 1.414],
    ];

    let iterations = 0;
    while (open.length > 0 && iterations < 5500) {
      iterations++;
      let bestPos = 0;
      for (let i = 1; i < open.length; i++) {
        if (fScore[open[i]] < fScore[open[bestPos]]) bestPos = i;
      }
      const current = open[bestPos];
      if (current === goalIdx) {
        const path = [];
        let curr = current;
        while (curr !== -1 && curr !== startIdx) {
          const cr = Math.floor(curr / this.cols);
          const cc = curr % this.cols;
          path.push(this.gridToWorld(cc, cr));
          curr = cameFrom[curr];
        }
        path.reverse();
        if (path.length > 0) {
          path[path.length - 1] = goalVec.clone();
        }
        return path;
      }

      open.splice(bestPos, 1);
      closed[current] = 1;
      const curR = Math.floor(current / this.cols);
      const curC = current % this.cols;

      for (let d = 0; d < dirs.length; d++) {
        const [dc, dr, cost] = dirs[d];
        const nc = curC + dc;
        const nr = curR + dr;
        if (!this.isWalkable(nc, nr)) continue;
        // Prevent corner clipping through diagonal obstacles
        if (dc !== 0 && dr !== 0) {
          if (!this.isWalkable(curC + dc, curR) || !this.isWalkable(curC, curR + dr)) continue;
        }
        const nIdx = nr * this.cols + nc;
        if (closed[nIdx]) continue;

        const tentativeG = gScore[current] + cost;
        if (tentativeG < gScore[nIdx]) {
          cameFrom[nIdx] = current;
          gScore[nIdx] = tentativeG;
          fScore[nIdx] = tentativeG + Math.hypot(goal.c - nc, goal.r - nr);
          if (!open.includes(nIdx)) open.push(nIdx);
        }
      }
    }

    return [goalVec.clone()];
  }
}

export default function Temple3DScene({
  rooms,
  completedRooms,
  avatarStyle,
  currentPlayerId = 'guest',
  currentPlayerName = 'Người chơi',
  isPlayerOnline = false,
  moveVecRef,
  onNearRoomChange,
  onInsideRoomChange,
  prayPulse,
  sky = { hour: 9, sunlight: 0.85 },
  placedObjects = [],
  statueFaces = {},
  statueFaceSettings = {},
  isAdminEditing = false,
  placementType = null,
  onUpdateObject = () => {},
  onMapPlace = () => {},
  throwRequest = null,
  onNearPlayerChange = () => {},
  lixiBroadcastEvent = null,
  onLixiBroadcast = () => {},
  isGameplayActive,
}) {
  const containerRef = useRef(null);
  const playerPosRef = useRef(new THREE.Vector3(0, 0, 34));
  const playerVelYRef = useRef(0);
  const playerJumpYRef = useRef(0);
  const lookYawRef = useRef(0);
  const playerFacingYawRef = useRef(0);
  const lookPitchRef = useRef(0.14);
  const smokeParticlesRef = useRef([]);
  const nearRoomIdRef = useRef(null);
  const insideRoomRef = useRef(null);
  const gameplayActiveRef = useRef(Boolean(isGameplayActive));
  const prayAnimTimerRef = useRef(0);
  const playerIdRef = useRef(currentPlayerId);
  const playerMetaRef = useRef({ id: currentPlayerId, name: currentPlayerName, avatarStyle });
  const localPlayerRef = useRef(null);
  const sceneRef = useRef(null);
  const remotePlayersRef = useRef(new Map());
  const onlinePlayersRef = useRef(new Map());
  const remoteUpsertRef = useRef(null);
  const onlineChannelRef = useRef(null);
  playerMetaRef.current = { id: currentPlayerId, name: currentPlayerName, avatarStyle };
  const statueFaceSettingsRef = useRef(statueFaceSettings);
  statueFaceSettingsRef.current = statueFaceSettings;
  const completedRoomsRef = useRef(completedRooms);
  completedRoomsRef.current = completedRooms;
  const onNearRoomChangeRef = useRef(onNearRoomChange);
  onNearRoomChangeRef.current = onNearRoomChange;
  const onInsideRoomChangeRef = useRef(onInsideRoomChange);
  onInsideRoomChangeRef.current = onInsideRoomChange;
  const isAdminEditingRef = useRef(isAdminEditing);
  isAdminEditingRef.current = isAdminEditing;
  const placementTypeRef = useRef(placementType);
  placementTypeRef.current = placementType;
  const onUpdateObjectRef = useRef(onUpdateObject);
  onUpdateObjectRef.current = onUpdateObject;
  const onMapPlaceRef = useRef(onMapPlace);
  onMapPlaceRef.current = onMapPlace;
  const hasPlayedIntroRef = useRef(false);
  const nearPlayerIdRef = useRef(null);
  const onNearPlayerChangeRef = useRef(onNearPlayerChange);
  const onLixiBroadcastRef = useRef(onLixiBroadcast);
  onLixiBroadcastRef.current = onLixiBroadcast;
  onNearPlayerChangeRef.current = onNearPlayerChange;
  const throwAnimTimerRef = useRef(0);
  const isStunnedRef = useRef(false);
  const stunTimerRef = useRef(0);
  const localThrownRef = useRef(null);
  const lastThrowSeqRef = useRef(0);

  useEffect(() => {
    playerIdRef.current = currentPlayerId;
  }, [currentPlayerId]);

  useEffect(() => {
    gameplayActiveRef.current = Boolean(isGameplayActive);
    if (!isGameplayActive && document.pointerLockElement) {
      document.exitPointerLock?.();
    }
  }, [isGameplayActive]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !isPlayerOnline || !currentPlayerId) return undefined;
    let active = true;
    const key = String(currentPlayerId);
    const channel = supabase.channel('temple-online-main', {
      config: { presence: { key }, broadcast: { self: false } },
    });
    onlineChannelRef.current = channel;

    const applyRoster = () => {
      const presentIds = new Set();
      const state = channel.presenceState();
      Object.values(state).flat().forEach((presence) => {
        const peer = presence?.player;
        if (!peer?.id || String(peer.id) === key) return;
        presentIds.add(String(peer.id));
        onlinePlayersRef.current.set(String(peer.id), peer);
        remoteUpsertRef.current?.(peer);
      });
      for (const id of onlinePlayersRef.current.keys()) {
        if (!presentIds.has(id)) {
          onlinePlayersRef.current.delete(id);
          const remote = remotePlayersRef.current.get(id);
          if (remote) {
            sceneRef.current?.remove(remote.root);
            disposeObject3D(remote.root);
            remotePlayersRef.current.delete(id);
          }
        }
      }
    };

    channel
      .on('presence', { event: 'sync' }, applyRoster)
      .on('broadcast', { event: 'player-state' }, ({ payload }) => {
        if (!active || !payload?.id || String(payload.id) === key) return;
        const peer = { ...payload, id: String(payload.id) };
        onlinePlayersRef.current.set(peer.id, peer);
        remoteUpsertRef.current?.(peer);
      })
      .on('broadcast', { event: 'lixi-opened' }, ({ payload }) => {
        if (!active || !payload || String(payload.id) === key) return;
        onLixiBroadcastRef.current?.(payload);
      })
      .on('broadcast', { event: 'player-throw' }, ({ payload }) => {
        if (!active || !payload?.targetId || localThrownRef.current) return;
        if (String(payload.targetId) === key) {
          const startX = playerPosRef.current.x;
          const startZ = playerPosRef.current.z;
          const endX = THREE.MathUtils.clamp(startX + (Number(payload.dirX) || 0) * 10, -33.5, 130.2);
          const endZ = THREE.MathUtils.clamp(startZ + (Number(payload.dirZ) || 0) * 10, -39.5, 42);
          localThrownRef.current = {
            phase: 'lift',
            timer: 0,
            throwerId: String(payload.throwerId || ''),
            startX,
            startZ,
            endX,
            endZ,
          };
          isStunnedRef.current = true;
          stunTimerRef.current = 0;
        }
      })
      .subscribe(async (status) => {
        if (status !== 'SUBSCRIBED' || !active) return;
        const local = playerMetaRef.current;
        const position = localPlayerRef.current?.position;
        await channel.track({
          player: {
            id: key,
            name: local.name,
            avatarStyle: local.avatarStyle,
            x: position?.x ?? 0,
            y: position?.y ?? 0,
            z: position?.z ?? 34,
            yaw: localPlayerRef.current?.rotation.y ?? 0,
          },
        });
        applyRoster();
      });

    const broadcastTimer = window.setInterval(() => {
      if (!active || !gameplayActiveRef.current || !onlineChannelRef.current) return;
      const root = localPlayerRef.current;
      if (!root) return;
      const local = playerMetaRef.current;
      channel.send({
        type: 'broadcast',
        event: 'player-state',
        payload: {
          id: key,
          name: local.name,
          avatarStyle: local.avatarStyle,
          x: root.position.x,
          y: root.position.y,
          z: root.position.z,
          yaw: root.rotation.y,
          isThrowing: throwAnimTimerRef.current > 0,
          isStunned: isStunnedRef.current,
          isPraying: prayAnimTimerRef.current > 0,
          at: Date.now(),
        },
      });
    }, 100);

    return () => {
      active = false;
      window.clearInterval(broadcastTimer);
      if (onlineChannelRef.current === channel) onlineChannelRef.current = null;
      onlinePlayersRef.current.clear();
      remotePlayersRef.current.forEach(({ root }) => {
        sceneRef.current?.remove(root);
        disposeObject3D(root);
      });
      remotePlayersRef.current.clear();
      supabase.removeChannel(channel);
    };
  }, [currentPlayerId, isPlayerOnline]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    remoteUpsertRef.current = (peer) => {
      if (!peer?.id || !sceneRef.current) return;
      const id = String(peer.id);
      let remote = remotePlayersRef.current.get(id);
      if (!remote || remote.avatarStyle !== (peer.avatarStyle || 'monk_gold')) {
        if (remote) {
          sceneRef.current.remove(remote.root);
          disposeObject3D(remote.root);
        }
        const {
          root,
          handsGroup: remoteHands,
          carryArmsGroup: remoteCarryArms,
          stunStarsGroup: remoteStunStars,
          bodyPivot: remoteBodyPivot,
          headPivot: remoteHeadPivot,
          armLeftPivot: remoteArmLeftPivot,
          armRightPivot: remoteArmRightPivot,
        } = createPlayerCharacter(peer.avatarStyle || 'monk_gold');
        root.add(createPlayerNameTag(peer.name));
        root.position.set(Number(peer.x) || 0, Number(peer.y) || 0, Number(peer.z) || 0);
        sceneRef.current.add(root);
        remote = {
          root,
          handsGroup: remoteHands,
          carryArmsGroup: remoteCarryArms,
          stunStarsGroup: remoteStunStars,
          bodyPivot: remoteBodyPivot,
          headPivot: remoteHeadPivot,
          armLeftPivot: remoteArmLeftPivot,
          armRightPivot: remoteArmRightPivot,
          avatarStyle: peer.avatarStyle || 'monk_gold',
          isThrowing: Boolean(peer.isThrowing),
          isStunned: Boolean(peer.isStunned),
          isPraying: Boolean(peer.isPraying),
          prayPhase: 0,
          target: new THREE.Vector3(Number(peer.x) || 0, Number(peer.y) || 0, Number(peer.z) || 0),
          targetYaw: Number(peer.yaw) || 0,
        };
        remotePlayersRef.current.set(id, remote);
      }
      remote.isThrowing = Boolean(peer.isThrowing);
      remote.isStunned = Boolean(peer.isStunned);
      remote.isPraying = Boolean(peer.isPraying);
      remote.target.set(Number(peer.x) || 0, Number(peer.y) || 0, Number(peer.z) || 0);
      remote.targetYaw = Number(peer.yaw) || 0;
      const tag = remote.root.children.find((child) => child.isSprite);
      if (tag && remote.name !== peer.name) {
        remote.root.remove(tag);
        tag.material.map?.dispose();
        tag.material.dispose();
        remote.root.add(createPlayerNameTag(peer.name));
      }
      remote.name = peer.name;
    };
    const daylight = THREE.MathUtils.clamp(Math.sin(((sky.hour - 6) / 12) * Math.PI), 0, 1);
    const isNight = daylight < 0.12;
    const objectGroup = new THREE.Group();
    placedObjects.forEach((item) => {
      const root = new THREE.Group();
      root.userData.objectId = item.id;
      root.position.set(item.x || 0, item.y || 0, item.z || 0);
      const add = (geometry, color, x, y, z, material = {}) => {
        const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...material }));
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        root.add(mesh);
      };
      if (item.type === 'peach' || item.type === 'apricot') {
        add(new THREE.CylinderGeometry(0.12, 0.22, 2.2, 8), 0x70452b, 0, 1.1, 0);
        const flower = item.type === 'peach' ? 0xf28aa7 : 0xffd447;
        add(new THREE.SphereGeometry(1.05, 12, 10), 0x387244, 0, 2.65, 0);
        for (let i = 0; i < 9; i++) {
          const a = i * Math.PI * 2 / 9;
          add(new THREE.SphereGeometry(0.13, 8, 6), flower, Math.cos(a) * 0.72, 2.5 + Math.sin(a * 2) * 0.35, Math.sin(a) * 0.72, { emissive: flower, emissiveIntensity: 0.12 });
        }
        const ledMat = new THREE.MeshStandardMaterial({ color: 0xffe9a6, emissive: 0xffb21d, emissiveIntensity: 0.14 + (1 - daylight) * 0.9, roughness: 0.25 });
        const ledGeo = new THREE.SphereGeometry(0.045, 7, 6);
        const ledCount = 16;
        const ledInstances = new THREE.InstancedMesh(ledGeo, ledMat, ledCount);
        const ledTransform = new THREE.Object3D();
        for (let i = 0; i < ledCount; i++) {
          const a = i * Math.PI * 2 / 16;
          ledTransform.position.set(Math.cos(a) * 0.84, 2.1 + Math.sin(a * 2) * 0.38, Math.sin(a) * 0.84);
          ledTransform.updateMatrix();
          ledInstances.setMatrixAt(i, ledTransform.matrix);
        }
        ledInstances.instanceMatrix.needsUpdate = true;
        root.add(ledInstances);
      } else if (item.type === 'lantern') {
        add(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 12), 0xd92332, 0, 0, 0, { emissive: 0x8b1118, emissiveIntensity: isNight ? 1.15 : 0.3 });
        add(new THREE.ConeGeometry(0.5, 0.28, 12), 0xe8b84b, 0, 0.58, 0);
      } else if (item.type === 'hy') {
        add(new THREE.BoxGeometry(1.2, 1.2, 0.08), 0xb51e27, 0, 0, 0, { emissive: 0x350609 });
        add(new THREE.PlaneGeometry(0.8, 0.8), 0xffe3a0, 0, 0, 0.055, { side: THREE.DoubleSide, emissive: 0x9b5212 });
      } else if (item.type === 'led') {
        add(new THREE.BoxGeometry(1.8, 0.12, 0.12), 0x54e8ff, 0, 0, 0, { emissive: 0x1aaeff, emissiveIntensity: 1.8 });
      } else {
        const robe = item.type === 'child' ? 0xd62d32 : item.type === 'bodhisattva' ? 0xf2bb58 : 0xd2a84c;
        add(new THREE.CylinderGeometry(0.48, 0.72, 1.45, 12), robe, 0, 0.72, 0);
        add(new THREE.SphereGeometry(0.42, 16, 12), 0xe4b995, 0, 1.78, 0);
        add(new THREE.SphereGeometry(0.45, 16, 8, 0, Math.PI * 2, 0, Math.PI / 1.8), item.type === 'child' ? 0x241610 : 0xc39b43, 0, 1.92, 0);
        if (item.faceImage) {
          const faceTexture = new THREE.TextureLoader().load(item.faceImage);
          faceTexture.colorSpace = THREE.SRGBColorSpace;
          const faceOverlay = new THREE.Mesh(
            new THREE.PlaneGeometry(0.58, 0.72),
            new THREE.MeshBasicMaterial({ map: faceTexture, transparent: true, depthWrite: false, side: THREE.DoubleSide })
          );
          faceOverlay.position.set(0, 1.8, 0.435);
          root.add(faceOverlay);
        }
      }
      objectGroup.add(root);
    });
    scene.add(objectGroup);
    const skyColor = new THREE.Color().lerpColors(new THREE.Color(0x071326), new THREE.Color(0xdbe2d5), daylight);
    scene.background = skyColor;
    scene.fog = new THREE.FogExp2(skyColor, daylight > 0.15 ? 0.0052 : 0.0028);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      300
    );
    const initYaw = lookYawRef.current;
    const initPitch = lookPitchRef.current;
    const initDirX = -Math.sin(initYaw) * Math.cos(initPitch);
    const initDirY = Math.sin(initPitch);
    const initDirZ = -Math.cos(initYaw) * Math.cos(initPitch);
    if (!hasPlayedIntroRef.current) {
      hasPlayedIntroRef.current = true;
      camera.position.set(playerPosRef.current.x, 36, playerPosRef.current.z + 20);
      camera.lookAt(playerPosRef.current.x, 1.5, playerPosRef.current.z - 8);
    } else {
      camera.position.set(
        playerPosRef.current.x - initDirX * 6.4 + Math.cos(initYaw) * 0.65,
        Math.max(1.2, 2.25 - initDirY * 2.8),
        playerPosRef.current.z - initDirZ * 6.4 - Math.sin(initYaw) * 0.65
      );
      camera.lookAt(
        playerPosRef.current.x + initDirX * 8,
        1.55 + initDirY * 8,
        playerPosRef.current.z + initDirZ * 8
      );
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.domElement.style.touchAction = 'none';
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let draggedObject = null;
    let dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const dragPoint = new THREE.Vector3();
    const getPointerRay = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointerNdc, camera);
    };
    const beginObjectDrag = (event) => {
      if (!isAdminEditingRef.current) return;
      getPointerRay(event);
      if (placementTypeRef.current) {
        const groundHit = new THREE.Vector3();
        if (raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), groundHit)) {
          onMapPlaceRef.current(placementTypeRef.current, groundHit.x, getGroundHeightAt(groundHit.x, groundHit.z), groundHit.z);
          event.preventDefault();
        }
        return;
      }
      const hit = raycaster.intersectObjects(objectGroup.children, true).find((entry) => {
        let node = entry.object;
        while (node && node !== objectGroup && !node.userData.objectId) node = node.parent;
        return Boolean(node?.userData.objectId);
      });
      if (!hit) return;
      let node = hit.object;
      while (node && node !== objectGroup && !node.userData.objectId) node = node.parent;
      draggedObject = node;
      dragPlane.constant = draggedObject.position.y;
      renderer.domElement.setPointerCapture?.(event.pointerId);
      event.preventDefault();
    };
    const moveObjectDrag = (event) => {
      if (!isAdminEditingRef.current || !draggedObject) return;
      getPointerRay(event);
      if (raycaster.ray.intersectPlane(dragPlane, dragPoint)) {
        draggedObject.position.x = dragPoint.x;
        draggedObject.position.z = dragPoint.z;
      }
    };
    const finishObjectDrag = () => {
      if (!draggedObject) return;
      onUpdateObjectRef.current(draggedObject.userData.objectId, { x: draggedObject.position.x, y: draggedObject.position.y, z: draggedObject.position.z });
      draggedObject = null;
    };
    renderer.domElement.addEventListener('pointerdown', beginObjectDrag);
    renderer.domElement.addEventListener('pointermove', moveObjectDrag);
    renderer.domElement.addEventListener('pointerup', finishObjectDrag);

    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x293449, 0.18 + daylight * 1.0 + (isNight ? 0.12 : 0));
    hemiLight.position.set(0, 60, 0);
    scene.add(hemiLight);
    if (isNight) {
      [
        [-22, 2.2, -24], [0, 2.2, -29], [22, 2.2, -24],
        [-24, 2.2, 8], [24, 2.2, 8],
        [-18, 2.2, 28], [0, 2.2, 34], [18, 2.2, 28],
      ].forEach(([x, y, z]) => {
        const courtyardGlow = new THREE.PointLight(0xffb75c, 0.9, 20, 2);
        courtyardGlow.position.set(x, y, z);
        scene.add(courtyardGlow);
      });
    }

    const sunLight = new THREE.DirectionalLight(0xfff4d2, daylight * sky.sunlight * 1.6);
    sunLight.position.set(34, 56, 38);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 768;
    sunLight.shadow.mapSize.height = 768;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 160;
    const d = 56;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);
    const starPositions = [];
    for (let i = 0; i < 420; i++) {
      const theta = Math.random() * Math.PI * 2;
      const y = 18 + Math.random() * 45;
      const radius = 95;
      starPositions.push(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xffffff, size: 0.38, sizeAttenuation: false }));
    stars.visible = daylight < 0.12;
    scene.add(stars);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(2.1, 20, 16), new THREE.MeshBasicMaterial({ color: 0xfff2c6 }));
    moon.position.set(-35, 35, -65);
    moon.visible = daylight < 0.12;
    scene.add(moon);

    // Night-sky animated Aurora Borealis ribbons
    const auroraIntensity = THREE.MathUtils.clamp((0.25 - daylight) / 0.25, 0, 1);
    const auroraMaterials = [];
    if (auroraIntensity > 0.01) {
      const auroraSpecs = [
        { radius: 92, y: 34, height: 20, arcStart: Math.PI * 0.85, arcLen: Math.PI * 1.1, speed: 0.45, phase: 0.0, c1: 0x34d399, c2: 0xa855f7 },
        { radius: 84, y: 39, height: 17, arcStart: Math.PI * 1.15, arcLen: Math.PI * 0.95, speed: 0.35, phase: 2.1, c1: 0x22d3ee, c2: 0xec4899 },
      ];
      auroraSpecs.forEach((spec) => {
        const geo = new THREE.CylinderGeometry(spec.radius, spec.radius, spec.height, 64, 8, true, spec.arcStart, spec.arcLen);
        const mat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uIntensity: { value: auroraIntensity },
            uSpeed: { value: spec.speed },
            uPhase: { value: spec.phase },
            uColor1: { value: new THREE.Color(spec.c1) },
            uColor2: { value: new THREE.Color(spec.c2) },
          },
          vertexShader: `
            varying vec2 vUv;
            uniform float uTime;
            uniform float uSpeed;
            uniform float uPhase;
            void main() {
              vUv = uv;
              vec3 pos = position;
              float wave = sin(uv.x * 12.0 + uTime * uSpeed + uPhase) * 3.5
                         + cos(uv.x * 7.0 - uTime * uSpeed * 0.7 + uPhase) * 2.2;
              pos.xz += normalize(pos.xz) * wave;
              pos.y += sin(uv.x * 9.0 + uTime * uSpeed * 0.8) * 1.6;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `,
          fragmentShader: `
            varying vec2 vUv;
            uniform float uTime;
            uniform float uIntensity;
            uniform float uSpeed;
            uniform float uPhase;
            uniform vec3 uColor1;
            uniform vec3 uColor2;
            void main() {
              float curtain = 0.5 + 0.5 * sin(vUv.x * 18.0 + uTime * uSpeed * 1.3 + uPhase);
              float shimmer = 0.5 + 0.5 * sin(vUv.x * 34.0 - uTime * uSpeed * 1.9 + vUv.y * 4.0);
              float vFade = pow(sin(vUv.y * 3.14159265), 1.6) * (1.0 - vUv.y * 0.35);
              float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
              float alpha = vFade * edgeFade * (0.28 + 0.52 * curtain * shimmer) * uIntensity;
              vec3 col = mix(uColor1, uColor2, clamp(vUv.y * 1.15 + 0.2 * curtain, 0.0, 1.0));
              gl_FragColor = vec4(col, alpha);
            }
          `,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = spec.y;
        scene.add(mesh);
        auroraMaterials.push(mat);
      });
    }

    const colliders = [];
    const addBoxCollider = (cx, cz, width, depth) => {
      colliders.push({
        minX: cx - width / 2,
        maxX: cx + width / 2,
        minZ: cz - depth / 2,
        maxZ: cz + depth / 2,
      });
    };

    // Walkable height zones (stairs + elevated Grand Hall floor)
    const heightZones = [];
    const getGroundHeightAt = (x, z) => {
      let maxH = 0;
      for (let i = 0; i < heightZones.length; i++) {
        const hz = heightZones[i];
        if (x >= hz.minX && x <= hz.maxX && z >= hz.minZ && z <= hz.maxZ) {
          if (hz.getY) {
            maxH = Math.max(maxH, hz.getY(x, z));
          } else {
            maxH = Math.max(maxH, hz.y);
          }
        }
      }
      return maxH;
    };

    const outerGround = new THREE.Mesh(
      new THREE.PlaneGeometry(280, 280),
      new THREE.MeshStandardMaterial({ color: 0x879979, roughness: 0.92 })
    );
    outerGround.rotation.x = -Math.PI / 2;
    outerGround.position.y = -0.02;
    scene.add(outerGround);

    // Expanded Courtyard (76m wide x 92m long: X in [-38, 38], Z in [-46, 46])
    const stoneTex = createStoneTexture();
    const courtyard = new THREE.Mesh(
      new THREE.PlaneGeometry(76, 92),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.82 })
    );
    courtyard.rotation.x = -Math.PI / 2;
    courtyard.receiveShadow = true;
    scene.add(courtyard);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.78 });
    const roofTex = createRoofTileTexture('terracotta');
    const roofMat = new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.45 });
    const imperialRoofTex = createRoofTileTexture('imperial_gold');
    const imperialRoofMat = new THREE.MeshStandardMaterial({ map: imperialRoofTex, roughness: 0.36 });
    const woodTex = createWoodTexture(false);
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.45 });
    const crimsonWoodTex = createWoodTexture(true);
    const crimsonWoodMat = new THREE.MeshStandardMaterial({ map: crimsonWoodTex, roughness: 0.42 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.68, roughness: 0.28 });
    const friezeMat = new THREE.MeshStandardMaterial({ map: createPaintedFriezeTexture(), roughness: 0.4 });
    const floorTileMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.55 });
    const tetBannerRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
    const stoneStepMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.72 });

    const lanterns = [];
    const koiPondAnimations = [];

    // Perimeter temple courtyard walls enclosing X in [-35.5, 35.5], Z in [-42, 40]
    const wallThickness = 0.95;
    const perimeterWalls = [
      { w: 72, d: wallThickness, x: 0, z: -42, axis: 'x' },
      { w: wallThickness, d: 83, x: -35.5, z: -1, axis: 'z' },
      { w: wallThickness, d: 31, x: 35.5, z: -26.5, axis: 'z' },
      { w: wallThickness, d: 31, x: 35.5, z: 24.5, axis: 'z' },
      { w: 31.5, d: wallThickness, x: -19.75, z: 40, axis: 'x' },
      { w: 31.5, d: wallThickness, x: 19.75, z: 40, axis: 'x' },
    ];
    perimeterWalls.forEach((ws) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ws.w, 3.6, ws.d), wallMat);
      m.position.set(ws.x, 1.8, ws.z);
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(ws.w + 0.4, 0.35, ws.d + 0.6), roofMat);
      cap.position.set(ws.x, 3.75, ws.z);
      scene.add(cap);

      addBoxCollider(ws.x, ws.z, ws.w, ws.d);

      if (ws.axis === 'x') {
        for (let px = ws.x - ws.w / 2 + 5; px <= ws.x + ws.w / 2 - 5; px += 9.5) {
          const zIn = ws.z < 0 ? ws.z + 0.54 : ws.z - 0.54;
          const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.06), tetBannerRedMat);
          plaque.rotation.z = Math.PI / 4;
          plaque.position.set(px, 2.2, zIn);
          scene.add(plaque);

          const pGold = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.08), goldMat);
          pGold.rotation.z = Math.PI / 4;
          pGold.position.set(px, 2.2, zIn + (ws.z < 0 ? 0.02 : -0.02));
          scene.add(pGold);

          const wl = createLantern(isNight);
          wl.scale.setScalar(0.75);
          wl.position.set(px, 3.2, zIn + (ws.z < 0 ? 0.25 : -0.25));
          scene.add(wl);
          lanterns.push(wl);
        }
      } else {
        for (let pz = ws.z - ws.d / 2 + 4; pz <= ws.z + ws.d / 2 - 4; pz += 11.5) {
          const xIn = ws.x < 0 ? ws.x + 0.54 : ws.x - 0.54;
          const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.65), tetBannerRedMat);
          plaque.rotation.x = Math.PI / 4;
          plaque.position.set(xIn, 2.2, pz);
          scene.add(plaque);

          const wl = createLantern(isNight);
          wl.scale.setScalar(0.75);
          wl.position.set(xIn + (ws.x < 0 ? 0.25 : -0.25), 3.2, pz);
          scene.add(wl);
          lanterns.push(wl);
        }
      }
    });

    // New illuminated Gothic church campus opposite the temple.
    const churchApproach = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 8),
      new THREE.MeshStandardMaterial({ color: 0xc9c0b0, roughness: 0.82 })
    );
    churchApproach.rotation.x = -Math.PI / 2;
    churchApproach.position.set(45.8, 0.08, -1);
    churchApproach.receiveShadow = true;
    scene.add(churchApproach);

    const church = new THREE.Group();
    church.position.set(91, 0, -1);
    scene.add(church);
    const cStone = new THREE.MeshStandardMaterial({ color: 0x918b80, roughness: 0.75 });
    const cRoof = new THREE.MeshStandardMaterial({ color: 0x343947, roughness: 0.6 });
    const cGlass = new THREE.MeshStandardMaterial({ color: 0x91c7ec, emissive: 0x345e91, emissiveIntensity: 0.5 });
    const cGold = new THREE.MeshStandardMaterial({ color: 0xffd37a, emissive: 0xff9b38, emissiveIntensity: 0.85 });
    const cDoor = new THREE.MeshStandardMaterial({ color: 0x352822 });
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(72,84),new THREE.MeshStandardMaterial({color:0xaaa49a,roughness:0.85}));
    plaza.rotation.x=-Math.PI/2; plaza.position.y=0.04; church.add(plaza);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(8,66),new THREE.MeshStandardMaterial({color:0xc9c0b0}));
    path.rotation.x=-Math.PI/2; path.position.set(0,0.07,3); church.add(path);

    const churchBuilding=(x,z,scale,main=false)=>{
      const g=new THREE.Group(); g.position.set(x,0.12,z); g.scale.setScalar(scale); church.add(g);
      const w=main?18:10,d=main?24:14,h=main?12:7;
      const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),cStone); body.position.y=h/2; body.castShadow=true; body.receiveShadow=true; g.add(body);
      const cap=new THREE.Mesh(new THREE.BoxGeometry(w+0.8,0.6,d+0.8),cRoof); cap.position.y=h+0.2; g.add(cap);
      const fs=new THREE.Shape(); fs.moveTo(-w/2-0.4,0); fs.lineTo(0,main?7:4); fs.lineTo(w/2+0.4,0); fs.closePath();
      const frontGable=new THREE.Mesh(new THREE.ShapeGeometry(fs),cStone); frontGable.position.set(0,h,d/2+0.03); g.add(frontGable);
      (main?[-7.5,7.5]:[0]).forEach(tx=>{
        const th=main?14:8, tower=new THREE.Mesh(new THREE.BoxGeometry(main?3.2:2.2,th,main?3.2:2.2),cStone);
        tower.position.set(tx,h*0.42+th/2,d/2+0.15); g.add(tower);
        const spire=new THREE.Mesh(new THREE.ConeGeometry(main?2.3:1.55,main?5:3.4,4),cRoof); spire.position.set(tx,tower.position.y+th/2+(main?2.5:1.7),d/2+0.15); spire.rotation.y=Math.PI/4; g.add(spire);
        const stem=new THREE.Mesh(new THREE.BoxGeometry(0.16,1.4,0.16),cGold); stem.position.set(tx,spire.position.y+(main?3:2),d/2+0.15);
        const arm=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.15,0.16),cGold); arm.position.set(tx,stem.position.y+0.25,d/2+0.15); g.add(stem,arm);
      });
      const portal=new THREE.Mesh(new THREE.BoxGeometry(main?3.3:2.2,main?5:3.5,0.2),cDoor); portal.position.set(0,main?2.6:1.8,d/2+0.16); g.add(portal);
      const rose=new THREE.Mesh(new THREE.CircleGeometry(main?1.35:0.8,20),cGlass); rose.position.set(0,h-2.1,d/2+0.18); g.add(rose);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(main?1.45:0.9,0.11,8,24),cGold); ring.position.copy(rose.position); g.add(ring);
      (main?[-6.5,-3.3,3.3,6.5]:[-3.3,3.3]).forEach(wx=>{
        const win=new THREE.Mesh(new THREE.BoxGeometry(main?1:0.72,main?4:2.6,0.14),cGlass); win.position.set(wx,h*0.58,d/2+0.14); g.add(win);
      });
      for(let s=-1;s<=1;s+=2) for(let zz=-d/2+3;zz<d/2;zz+=5){
        const win=new THREE.Mesh(new THREE.BoxGeometry(0.14,main?3.4:2.1,1),cGlass); win.position.set(s*(w/2+0.08),h*0.56,zz); g.add(win);
      }
      const light=new THREE.PointLight(0xffc56d,main?2.4:1.1,main?34:20); light.position.set(0,h*0.7,d/2+4); g.add(light);
    };
    churchBuilding(0,-4,1,true);
    churchBuilding(-23,-20,0.72); churchBuilding(23,-20,0.72);
    churchBuilding(-22,18,0.62); churchBuilding(22,18,0.62);

    for(let z=-34;z<=34;z+=8){
      const post=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.14,4.1,10),cDoor); post.position.set(0,2.05,z); church.add(post);
      const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.32,12,10),cGold); bulb.position.set(0,4.15,z); church.add(bulb);
      const lamp=new THREE.PointLight(0xffcf83,0.75,13); lamp.position.copy(bulb.position); church.add(lamp);
    }
    [-1,1].forEach(side=>{for(let z=-30;z<=30;z+=12){
      const b=new THREE.Mesh(new THREE.SphereGeometry(0.38,12,10),cGold); b.scale.y=1.25; b.position.set(side*31,3.4,z); church.add(b);
      const l=new THREE.PointLight(0xffbd68,0.65,10); l.position.copy(b.position); church.add(l);
    }});
    const tree=new THREE.Group(); tree.position.set(0,0,29); church.add(tree);
    [0,1,2].forEach(i=>{const c=new THREE.Mesh(new THREE.ConeGeometry(4.2-i*0.9,5.2,10),cRoof); c.position.y=2.6+i*3.1; tree.add(c);});
    const star=new THREE.Mesh(new THREE.OctahedronGeometry(0.85),cGold); star.position.y=12; tree.add(star);
    // Tam Quan main entrance gate arch at (0, 40)
    const gateRoof = createVietnameseTempleRoof(9.5, 3.4, 2.8, roofMat, goldMat, woodMat);
    addRoofEdgeLights(gateRoof, 11.9, 5.8, 0.18, isNight);
    gateRoof.position.set(0, 3.8, 40);
    scene.add(gateRoof);
    [-3.8, 3.8].forEach((gx) => {
      const gateCol = createWoodenColumn(3.9, woodMat);
      gateCol.position.set(gx, 0, 40);
      scene.add(gateCol);
      addBoxCollider(gx, 40, 0.7, 0.7);

      const couplet = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.4, 0.08), tetBannerRedMat);
      couplet.position.set(gx, 2.1, 40.34);
      scene.add(couplet);
    });

    // Enhanced 7-tier pagoda tower in north-west wing
    const pagoda = createPagodaTower(roofMat, wallMat, goldMat, woodMat, isNight);
    pagoda.position.set(-25, 0, -24);
    scene.add(pagoda);
    addBoxCollider(-25, -24, 5.8, 5.8);

    [
      [-3.5, 3.3, 40.6],
      [3.5, 3.3, 40.6],
    ].forEach(([lx, ly, lz]) => {
      const l = createLantern(isNight);
      l.position.set(lx, ly, lz);
      scene.add(l);
      lanterns.push(l);
    });

    // Detailed Apricot (Hoa Mai) & Peach (Hoa Đào) Tet trees with individual flowers & leaves
    const treePlacements = [
      { x: -7.5, z: 30, type: 'mai', scale: 1.08 },
      { x: 7.5, z: 30, type: 'dao', scale: 1.08 },
      { x: -11, z: 16, type: 'dao', scale: 0.98 },
      { x: 9.5, z: 12, type: 'mai', scale: 0.95 },
      { x: -15.5, z: -8, type: 'mai', scale: 1.12 },
      { x: 15.5, z: -9, type: 'dao', scale: 1.12 },
      { x: -26, z: 20, type: 'mai', scale: 0.96 },
      { x: 26, z: 14, type: 'dao', scale: 0.94 },
    ];
    treePlacements.forEach((tp) => {
      scene.add(createDetailedBlossomTree(tp.x, tp.z, tp.type, tp.scale, daylight));
      addBoxCollider(tp.x, tp.z, 0.85, 0.85);
    });

    // Pond sits just inside the left side of the main gate and stays clear of the central walkway.
    const koiPond = createGuanyinKoiPond(isNight, stoneTex);
    scene.add(koiPond.group);
    koiPondAnimations.push(koiPond);
    addBoxCollider(-15.75, 34, 10.8, 7.6);
    addBoxCollider(-21.6, 34, 4.4, 7.6);

    // Build Temple Halls (both standard halls and the Grand Raised Main Hall inspired by Images 1 & 2)
    const roomMarkers = [];
    const billboardFaces = [];
    const addStatueFace = (target, imageData, centerY, frontZ, width, height, faceId) => {
      if (!imageData) return;
      const texture = new THREE.TextureLoader().load(imageData);
      texture.colorSpace = THREE.SRGBColorSpace;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      const parentScale = target.scale.y || 1;
      face.renderOrder = 3;
      target.add(face);
      const defaultHeadParts = [];
      target.traverse((node) => { if (node.name.startsWith('statue-default-')) defaultHeadParts.push(node); });
      billboardFaces.push({
        id: faceId,
        face,
        target,
        centerY,
        parentScale,
        defaultHeadParts,
        radius: Math.max(width, height) * 0.62 * parentScale,
        width,
        height,
      });
    };

    rooms.filter((r) => r.active).forEach((room) => {
      const W = room.width || 12;
      const D = room.depth || 10;
      const H = room.wallHeight || 4.8;
      const elev = room.elevation || 0;
      const isGrand = Boolean(room.isGrandHall || room.code === 'chinh_dien');

      const hallGroup = new THREE.Group();
      hallGroup.position.set(room.x, 0, room.z);

      if (isGrand) {
        // ====================================================================
        // GRAND MAIN HALL (ĐẠI HÙNG BẢO ĐIỆN) - Reference Image 1 & Image 2
        // ====================================================================
        const platformH = elev || 1.5;
        const verandaDepth = 2.6;
        const totalPlatW = W + 3.4;
        const totalPlatD = D + verandaDepth + 1.2;

        // Raised stone terrace plinth
        const stoneBase = new THREE.Mesh(
          new THREE.BoxGeometry(totalPlatW, platformH, totalPlatD),
          stoneStepMat
        );
        stoneBase.position.set(0, platformH / 2, verandaDepth / 2);
        stoneBase.castShadow = true;
        stoneBase.receiveShadow = true;
        hallGroup.add(stoneBase);

        // Dark polished red-brown wood/terracotta interior floor
        const innerFloor = new THREE.Mesh(
          new THREE.BoxGeometry(W - 0.3, 0.06, D - 0.3),
          floorTileMat
        );
        innerFloor.position.set(0, platformH + 0.02, 0);
        innerFloor.receiveShadow = true;
        hallGroup.add(innerFloor);

        // Wide Stone Staircase at front (+Z) with 8 steps & carved dragon/stone balustrades
        const stairW = 11.4;
        const stairDepth = 3.2;
        const numSteps = 8;
        const stairFrontZ = D / 2 + verandaDepth + 0.6;
        const stairStartZ = stairFrontZ + stairDepth;

        for (let s = 0; s < numSteps; s++) {
          const stepH = ((s + 1) / numSteps) * platformH;
          const stepD = stairDepth / numSteps;
          const stepZ = stairStartZ - (s + 0.5) * stepD;
          const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(stairW, stepH, stepD + 0.05), stoneStepMat);
          stepMesh.position.set(0, stepH / 2, stepZ);
          stepMesh.castShadow = true;
          stepMesh.receiveShadow = true;
          hallGroup.add(stepMesh);
        }

        // Sloped stone stair stringers / cheek walls (Thành bậc đá chạm rồng mây)
        [-stairW / 2 - 0.28, -1.85, 1.85, stairW / 2 + 0.28].forEach((sx, idx) => {
          const isOuter = idx === 0 || idx === 3;
          const cheekW = isOuter ? 0.45 : 0.22;
          const cheek = new THREE.Mesh(
            new THREE.BoxGeometry(cheekW, platformH * 0.65, stairDepth + 0.3),
            stoneStepMat
          );
          cheek.position.set(sx, platformH * 0.45, stairFrontZ + stairDepth / 2);
          cheek.rotation.x = Math.atan2(platformH, stairDepth);
          hallGroup.add(cheek);

          if (isOuter) {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.15, 0.55), stoneStepMat);
            post.position.set(sx, 0.575, stairStartZ + 0.15);
            hallGroup.add(post);
            addBoxCollider(room.x + sx, room.z + stairStartZ + 0.15, 0.55, 0.55);
          }
        });

        // Terrace stone balustrade rails on left & right of staircase
        [-1, 1].forEach((side) => {
          const railW = (totalPlatW - stairW) / 2 - 0.4;
          const railX = side * (stairW / 2 + railW / 2 + 0.35);
          const railZ = stairFrontZ - 0.25;
          const topRail = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.16, 0.24), stoneStepMat);
          topRail.position.set(railX, platformH + 0.85, railZ);
          hallGroup.add(topRail);
          addBoxCollider(room.x + railX, room.z + railZ, railW, 0.45);

          for (let bx = railX - railW / 2 + 0.3; bx <= railX + railW / 2 - 0.3; bx += 0.65) {
            const bal = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.82, 0.14), stoneStepMat);
            bal.position.set(bx, platformH + 0.42, railZ);
            hallGroup.add(bal);
          }
        });

        // Side terrace drop-off colliders so players/bots only enter via front stairs
        [-1, 1].forEach((side) => {
          addBoxCollider(room.x + side * (totalPlatW / 2 + 0.2), room.z + verandaDepth / 2, 0.4, totalPlatD);
        });

        // Grand Bronze Cauldron (Lư Hương Đỉnh Đồng) in courtyard right before stairs (as in Image 1)
        const cauldronZ = stairStartZ + 3.2;
        const cauldron = createGrandBronzeCauldron();
        cauldron.position.set(0, 0, cauldronZ);
        hallGroup.add(cauldron);
        addBoxCollider(room.x, room.z + cauldronZ, 2.3, 1.8);

        // Carved Stone Stele (Bia đá) on left side of stairs (as in Image 1)
        const steleX = -stairW / 2 - 2.1;
        const steleZ = stairStartZ - 0.5;
        const steleBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.85), stoneStepMat);
        steleBase.position.set(steleX, 0.275, steleZ);
        const steleSlab = new THREE.Mesh(
          new THREE.BoxGeometry(0.82, 2.1, 0.28),
          new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.65 })
        );
        steleSlab.position.set(steleX, 1.55, steleZ);
        const steleCap = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.35, 0.48), stoneStepMat);
        steleCap.position.set(steleX, 2.72, steleZ);
        hallGroup.add(steleBase, steleSlab, steleCap);
        addBoxCollider(room.x + steleX, room.z + steleZ, 1.15, 0.9);

        // Register walkable height zone for stairs + Grand Hall platform
        heightZones.push({
          minX: room.x - totalPlatW / 2,
          maxX: room.x + totalPlatW / 2,
          minZ: room.z - D / 2,
          maxZ: room.z + stairStartZ,
          getY: (wx, wz) => {
            const localZ = wz - room.z;
            if (localZ <= stairFrontZ) return platformH;
            const t = THREE.MathUtils.clamp((stairStartZ - localZ) / stairDepth, 0, 1);
            return t * platformH;
          },
        });

        const wallT = 0.55;
        // Solid Back Wall (-Z)
        const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wallT), crimsonWoodMat);
        backWall.position.set(0, platformH + H / 2, -D / 2 + wallT / 2);
        backWall.castShadow = true;
        backWall.receiveShadow = true;
        hallGroup.add(backWall);
        addBoxCollider(room.x, room.z - D / 2 + wallT / 2, W, wallT);

        // Side Walls with real see-through lattice windows
        [-1, 1].forEach((side) => {
          const wx = side * (W / 2 - wallT / 2);
          buildSideWallWithWindows(hallGroup, wx, platformH, D, H, wallT, [-D * 0.25, D * 0.25], 2.4, 2.0, platformH + 2.6, crimsonWoodMat, crimsonWoodMat, true, daylight);
          addBoxCollider(room.x + wx, room.z, wallT, D);
        });

        // Front Facade (+Z) with 3 Grand Portals (Tam Quan chính điện) & crimson lattice panels (Image 1)
        const centerDoorW = 4.4;
        const sideDoorW = 2.6;
        const pillarGap = 1.6;
        const outerWallW = (W - centerDoorW - sideDoorW * 2 - pillarGap * 2) / 2;

        // Piers between doors
        [-1, 1].forEach((side) => {
          const midPierX = side * (centerDoorW / 2 + pillarGap / 2);
          const midPier = new THREE.Mesh(new THREE.BoxGeometry(pillarGap, H, wallT), crimsonWoodMat);
          midPier.position.set(midPierX, platformH + H / 2, D / 2 - wallT / 2);
          hallGroup.add(midPier);
          addBoxCollider(room.x + midPierX, room.z + D / 2 - wallT / 2, pillarGap, wallT);

          // Vertical blue/gold couplets flanking main central doorway (as in Image 1)
          const blueCouplet = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 3.3, 0.1),
            new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.4 })
          );
          blueCouplet.position.set(side * (centerDoorW / 2 + 0.35), platformH + 2.35, D / 2 + 0.12);
          const goldInner = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.9, 0.11), goldMat);
          goldInner.position.set(side * (centerDoorW / 2 + 0.35), platformH + 2.35, D / 2 + 0.13);
          hallGroup.add(blueCouplet, goldInner);

          const outerPierX = side * (W / 2 - outerWallW / 2);
          const outerPier = new THREE.Mesh(new THREE.BoxGeometry(outerWallW, H, wallT), crimsonWoodMat);
          outerPier.position.set(outerPierX, platformH + H / 2, D / 2 - wallT / 2);
          hallGroup.add(outerPier);
          addBoxCollider(room.x + outerPierX, room.z + D / 2 - wallT / 2, outerWallW, wallT);

          if (outerWallW >= 2.2) {
            const fWin = createTempleWindow(Math.min(2.2, outerWallW - 0.6), 2.1, crimsonWoodMat, false, false, daylight);
            fWin.position.set(outerPierX, platformH + 2.5, D / 2 + 0.08);
            hallGroup.add(fWin);
          }
        });

        // Upper lintel across all 3 doors + painted turquoise-gold frieze band
        const frontLintel = new THREE.Mesh(new THREE.BoxGeometry(W, H - 3.7, wallT), crimsonWoodMat);
        frontLintel.position.set(0, platformH + 3.7 + (H - 3.7) / 2, D / 2 - wallT / 2);
        hallGroup.add(frontLintel);

        const frontFrieze = new THREE.Mesh(new THREE.BoxGeometry(W + 0.2, 0.72, 0.24), friezeMat);
        frontFrieze.position.set(0, platformH + H - 0.45, D / 2 + 0.08);
        hallGroup.add(frontFrieze);

        // Central Vertical Plaque above main entrance (as in Image 1)
        const mainPlaqueTex = createPlaqueTextTexture('大 雄 寶 殿', '#1e3a8a', '#fde047');
        const mainPlaque = new THREE.Mesh(
          new THREE.BoxGeometry(1.55, 1.85, 0.22),
          new THREE.MeshStandardMaterial({ map: mainPlaqueTex, roughness: 0.35 })
        );
        mainPlaque.position.set(0, platformH + 4.85, D / 2 + 0.25);
        const mainPlaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.05, 0.16), goldMat);
        mainPlaqueFrame.position.set(0, platformH + 4.85, D / 2 + 0.2);
        hallGroup.add(mainPlaque, mainPlaqueFrame);

        // Veranda Colonnade (Hàng cột hiên sơn son) & Interior Tall Wooden Columns
        const verandaZ = D / 2 + 1.9;
        const verandaColXs = [-10.5, -7.2, -3.6, 3.6, 7.2, 10.5];
        verandaColXs.forEach((vx) => {
          const vCol = createWoodenColumn(H, crimsonWoodMat, 0.32);
          vCol.position.set(vx, platformH, verandaZ);
          hallGroup.add(vCol);
          addBoxCollider(room.x + vx, room.z + verandaZ, 0.62, 0.62);
        });

        const verandaFrieze = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, 0.65, 0.32), friezeMat);
        verandaFrieze.position.set(0, platformH + H - 0.35, verandaZ);
        hallGroup.add(verandaFrieze);

        // ====================================================================
        // HIGH EXPOSED TIMBER CEILING & GILDED CỬA VÕNG (Reference Image 2)
        // ====================================================================
        const ceilingGroup = new THREE.Group();
        ceilingGroup.position.y = platformH + H;

        // High pitched dark timber roof deck visible from inside
        const pitchH = 3.2;
        const slopeAngle = Math.atan2(pitchH, D / 2);
        const slopeLen = Math.hypot(D / 2, pitchH) + 0.4;

        [-1, 1].forEach((side) => {
          const roofDeck = new THREE.Mesh(
            new THREE.BoxGeometry(W - 0.4, 0.22, slopeLen),
            new THREE.MeshStandardMaterial({ color: 0x3f1d12, roughness: 0.7 })
          );
          roofDeck.position.set(0, pitchH / 2, side * (D / 4));
          roofDeck.rotation.x = side * slopeAngle;
          ceilingGroup.add(roofDeck);
        });

        // Exposed Traditional Wooden Trusses (Vì kèo, xà ngang, rui mè cổ kính như ảnh 2)
        const trussXs = [-9, -4.5, 0, 4.5, 9];
        trussXs.forEach((tx) => {
          // Main tie beam (Câu đầu / Xà ngang lớn)
          const mainBeam = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, D - 0.6), woodMat);
          mainBeam.position.set(tx, 0.15, 0);
          ceilingGroup.add(mainBeam);

          // Upper collar beam (Xà thượng)
          const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.34, D * 0.52), woodMat);
          upperBeam.position.set(tx, 1.55, 0);
          ceilingGroup.add(upperBeam);

          // King post & struts (Trụ trốn & con rường)
          const kingPost = new THREE.Mesh(new THREE.BoxGeometry(0.28, pitchH - 0.2, 0.28), woodMat);
          kingPost.position.set(tx, pitchH / 2, 0);
          ceilingGroup.add(kingPost);

          [-D * 0.22, D * 0.22].forEach((sz) => {
            const strut = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.45, 0.24), woodMat);
            strut.position.set(tx, 0.85, sz);
            ceilingGroup.add(strut);
          });
        });

        // Longitudinal purlins & rafters (Đòn tay & rui mè dày đặc tạo chiều sâu trần cao)
        for (let pz = -D / 2 + 1; pz <= D / 2 - 1; pz += 1.45) {
          const py = (1 - Math.abs(pz) / (D / 2)) * pitchH;
          const purlin = new THREE.Mesh(new THREE.BoxGeometry(W - 0.5, 0.2, 0.2), woodMat);
          purlin.position.set(0, py, pz);
          ceilingGroup.add(purlin);
        }
        for (let rx = -W / 2 + 0.8; rx <= W / 2 - 0.8; rx += 0.65) {
          [-1, 1].forEach((side) => {
            const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, slopeLen - 0.3), woodMat);
            rafter.position.set(rx, pitchH / 2 - 0.08, side * (D / 4));
            rafter.rotation.x = side * slopeAngle;
            ceilingGroup.add(rafter);
          });
        }
        hallGroup.add(ceilingGroup);

        // Interior tall crimson-gold columns supporting the trusses
        [-5.2, 5.2].forEach((ix) => {
          [-2.8, 2.2].forEach((iz) => {
            const iCol = createWoodenColumn(H, crimsonWoodMat, 0.3);
            iCol.position.set(ix, platformH, iz);
            hallGroup.add(iCol);
            addBoxCollider(room.x + ix, room.z + iz, 0.58, 0.58);
          });
        });

        // Gilded Cửa Võng & Hoành Phi Lacquer Canopy (như ảnh 2)
        const cuaVongMat = new THREE.MeshStandardMaterial({
          map: createCuaVongFiligreeTexture(),
          metalness: 0.45,
          roughness: 0.32,
        });
        [1.8, -1.8].forEach((cz, layerIdx) => {
          const spanW = layerIdx === 0 ? 10.2 : 8.4;
          const topValance = new THREE.Mesh(new THREE.BoxGeometry(spanW, 1.35, 0.18), cuaVongMat);
          topValance.position.set(0, platformH + H - 1.05 - layerIdx * 0.35, cz);
          hallGroup.add(topValance);

          [-1, 1].forEach((side) => {
            const sideCurtain = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.6, 0.18), cuaVongMat);
            sideCurtain.position.set(side * (spanW / 2 - 0.58), platformH + H - 3.35 - layerIdx * 0.35, cz);
            hallGroup.add(sideCurtain);
          });

          // Horizontal Gilded Hoành Phi Plaque above each Cửa Võng
          const hPlaqueTex = createPlaqueTextTexture(
            layerIdx === 0 ? '瑠 璃 寶 殿' : '法 佛 僧',
            '#7f1d1d',
            '#fde047'
          );
          const hPlaque = new THREE.Mesh(
            new THREE.BoxGeometry(3.8, 0.92, 0.2),
            new THREE.MeshStandardMaterial({ map: hPlaqueTex, roughness: 0.35 })
          );
          hPlaque.position.set(0, platformH + H + 0.15 - layerIdx * 0.45, cz + 0.15);
          hallGroup.add(hPlaque);
        });

        // Grand Imperial Double-Eave Roof on top
        const grandRoof = createGrandImperialRoof(
          W + 1.2,
          D + 2.2,
          imperialRoofMat,
          crimsonWoodMat,
          goldMat,
          friezeMat
        );
        grandRoof.position.set(0, platformH + H, 0.75);
        addRoofEdgeLights(grandRoof, W + 5.0, D + 6.6, 0.21, isNight);
        addRoofEdgeLights(grandRoof, (W + 1.2) * 0.78 + 1.1, (D + 2.2) * 0.74 + 1.1, 2.38, isNight);
        hallGroup.add(grandRoof);

        // Warm sanctuary lighting inside the high hall
        const mainSanctuaryLight = new THREE.PointLight(0xffb74d, 2.2, 28);
        mainSanctuaryLight.position.set(0, platformH + H - 1.2, -1.2);
        const frontSanctuaryLight = new THREE.PointLight(0xffcc80, 1.5, 22);
        frontSanctuaryLight.position.set(0, platformH + 4.5, 3.2);
        hallGroup.add(mainSanctuaryLight, frontSanctuaryLight);

        // ====================================================================
        // SANCTUARY ALTARS & STATUES:
        // Center: Grand Buddha Triad + Offerings (Lotus lamps, bronze bells, fruit platters)
        // Left Side Altar: Guanyin Bodhisattva (Quan Âm Bồ Tát) + Hồng Hài Nhi
        // ====================================================================
        const altarZ = -D / 2 + 2.3;
        const mainAltarW = 7.4;
        const mainAltar = new THREE.Mesh(
          new THREE.BoxGeometry(mainAltarW, 1.3, 2.1),
          new THREE.MeshStandardMaterial({ color: 0x6b1d14, roughness: 0.38 })
        );
        mainAltar.position.set(0, platformH + 0.65, altarZ);
        mainAltar.castShadow = true;
        hallGroup.add(mainAltar);
        addBoxCollider(room.x, room.z + altarZ, mainAltarW, 2.1);

        // Gold filigree front apron on main altar
        const altarGoldFront = new THREE.Mesh(new THREE.BoxGeometry(mainAltarW - 0.3, 1.05, 0.08), cuaVongMat);
        altarGoldFront.position.set(0, platformH + 0.65, altarZ + 1.06);
        hallGroup.add(altarGoldFront);

        // 3 Golden Buddha Statues on Main Altar (Tam Thế Phật)
        const centerBuddha = createBuddhaStatue(1.38);
        centerBuddha.position.set(0, platformH + 1.3, altarZ - 0.15);
        addStatueFace(centerBuddha, statueFaces['chinh_dien:center'], 2.48, 0.43, 0.62, 0.72, 'chinh_dien:center');
        hallGroup.add(centerBuddha);

        [-2.35, 2.35].forEach((bx) => {
          const sideBuddha = createBuddhaStatue(1.02);
          sideBuddha.position.set(bx, platformH + 1.3, altarZ - 0.1);
          const sideFaceId = bx < 0 ? 'chinh_dien:left' : 'chinh_dien:right';
          addStatueFace(sideBuddha, statueFaces[sideFaceId], 2.48, 0.43, 0.62, 0.72, sideFaceId);
          hallGroup.add(sideBuddha);
        });

        // Altar offerings: Lotus lamps, bronze bells & fruit platters (như ảnh 2)
        [-2.9, 2.9].forEach((lx) => {
          const lotusLamp = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.1, 0.65, 12),
            new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.45 })
          );
          lotusLamp.position.set(lx, platformH + 1.62, altarZ + 0.72);
          hallGroup.add(lotusLamp);
          if (isNight) {
            const lotusGlow = new THREE.PointLight(0xff6680, 0.55, 5.5, 2);
            lotusGlow.position.set(lx, platformH + 1.9, altarZ + 0.72);
            hallGroup.add(lotusGlow);
          }
        });
        [-1.3, 1.3].forEach((fx) => {
          const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.18, 16), goldMat);
          platter.position.set(fx, platformH + 1.39, altarZ + 0.68);
          const fruitPile = new THREE.Mesh(
            new THREE.SphereGeometry(0.28, 12, 10),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
          );
          fruitPile.scale.set(1, 0.65, 1);
          fruitPile.position.set(fx, platformH + 1.52, altarZ + 0.68);
          hallGroup.add(platter, fruitPile);
        });

        // Guanyin Bodhisattva (Quan Âm Bồ Tát) & Hồng Hài Nhi Shrine on the Left Wing of Chính Điện
        const guanyinAltarX = -6.8;
        const guanyinAltarZ = altarZ + 0.35;
        const guanyinAltar = new THREE.Mesh(
          new THREE.BoxGeometry(3.6, 1.18, 1.75),
          new THREE.MeshStandardMaterial({ color: 0x6b1d14, roughness: 0.38 })
        );
        guanyinAltar.position.set(guanyinAltarX, platformH + 0.59, guanyinAltarZ);
        hallGroup.add(guanyinAltar);
        addBoxCollider(room.x + guanyinAltarX, room.z + guanyinAltarZ, 3.6, 1.75);

        const guanyinStatue = createGuanyinStatue(1.08);
        guanyinStatue.position.set(guanyinAltarX - 0.35, platformH + 1.18, guanyinAltarZ - 0.12);
        addStatueFace(guanyinStatue, statueFaces['chinh_dien:guanyin'], 3.02, 0.31, 0.5, 0.55, 'chinh_dien:guanyin');
        hallGroup.add(guanyinStatue);

        const hongHaiNhi = createHongHaiNhiStatue(0.95);
        hongHaiNhi.position.set(guanyinAltarX + 1.05, platformH + 1.18, guanyinAltarZ + 0.15);
        addStatueFace(hongHaiNhi, statueFaces['chinh_dien:hhn'], 1.44, 0.25, 0.42, 0.42, 'chinh_dien:hhn');
        hongHaiNhi.rotation.y = -0.55; // Facing respectfully toward Quan Âm Bồ Tát
        hallGroup.add(hongHaiNhi);

        // Right Wing Decorative Peach Blossom Vase & Bronze Bell
        const rightVaseX = 6.6;
        const rightPeachVase = createIndoorPeachVase();
        rightPeachVase.scale.setScalar(1.3);
        rightPeachVase.position.set(rightVaseX, platformH, altarZ + 0.25);
        hallGroup.add(rightPeachVase);
        addBoxCollider(room.x + rightVaseX, room.z + altarZ + 0.25, 0.7, 0.7);

        // Incense Burner & Praying Mat inside Grand Hall
        const burnerZ = altarZ + 2.05;
        const burner = createIncenseBurner(isNight);
        burner.scale.setScalar(1.25);
        burner.position.set(0, platformH, burnerZ);
        hallGroup.add(burner);
        addBoxCollider(room.x, room.z + burnerZ, 1.15, 1.15);

        const prayZoneZ = burnerZ + 1.65;
        const mat = new THREE.Mesh(
          new THREE.BoxGeometry(2.0, 0.06, 1.4),
          new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.8 })
        );
        mat.position.set(0, platformH + 0.04, prayZoneZ);
        hallGroup.add(mat);

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(1.25, 1.58, 32),
          new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(0, platformH + 0.08, prayZoneZ);
        hallGroup.add(ring);

        const hLanternL = createLantern(isNight);
        hLanternL.position.set(-2.4, platformH + 3.4, D / 2 + 1.85);
        const hLanternR = createLantern(isNight);
        hLanternR.position.set(2.4, platformH + 3.4, D / 2 + 1.85);
        hallGroup.add(hLanternL, hLanternR);
        lanterns.push(hLanternL, hLanternR);

        scene.add(hallGroup);

        roomMarkers.push({
          room,
          bounds: {
            minX: room.x - W / 2 + 0.35,
            maxX: room.x + W / 2 - 0.35,
            minZ: room.z - D / 2 + 0.35,
            maxZ: room.z + D / 2 - 0.2,
          },
          interactPos: new THREE.Vector3(room.x, platformH, room.z + prayZoneZ),
          shrineCenter: new THREE.Vector3(room.x, platformH + 2.4, room.z + altarZ),
          burnerWorldPos: new THREE.Vector3(room.x, platformH + 2.1, room.z + burnerZ),
          ring,
        });
      } else {
        // ====================================================================
        // STANDARD SIDE TEMPLE HALLS
        // ====================================================================
        const doorWidth = Math.min(4.6, W * 0.44);
        const sideFrontW = (W - doorWidth) / 2;
        const wallT = 0.48;

        const plinth = new THREE.Mesh(new THREE.BoxGeometry(W + 1.4, 0.24, D + 1.4), wallMat);
        plinth.position.y = 0.12;
        plinth.receiveShadow = true;
        hallGroup.add(plinth);

        const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(W - 0.3, 0.26, D - 0.3), floorTileMat);
        innerFloor.position.y = 0.13;
        innerFloor.receiveShadow = true;
        hallGroup.add(innerFloor);

        heightZones.push({
          minX: room.x - W / 2 + 0.3,
          maxX: room.x + W / 2 - 0.3,
          minZ: room.z - D / 2 + 0.3,
          maxZ: room.z + D / 2 - 0.2,
          y: 0.26,
        });

        const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wallT), wallMat);
        backWall.position.set(0, H / 2 + 0.24, -D / 2 + wallT / 2);
        backWall.castShadow = true;
        backWall.receiveShadow = true;
        hallGroup.add(backWall);
        addBoxCollider(room.x, room.z - D / 2 + wallT / 2, W, wallT);

        [-1, 1].forEach((side) => {
          const wx = side * (W / 2 - wallT / 2);
          buildSideWallWithWindows(hallGroup, wx, 0.24, D, H, wallT, [-D * 0.22, D * 0.22], 2.0, 1.55, 2.35, wallMat, woodMat, true, daylight);
          addBoxCollider(room.x + wx, room.z, wallT, D);
        });

        [-1, 1].forEach((side) => {
          const panelX = side * (doorWidth / 2 + sideFrontW / 2);
          const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(sideFrontW, H, wallT), wallMat);
          frontPanel.position.set(panelX, H / 2 + 0.24, D / 2 - wallT / 2);
          frontPanel.castShadow = true;
          frontPanel.receiveShadow = true;
          hallGroup.add(frontPanel);
          addBoxCollider(room.x + panelX, room.z + D / 2 - wallT / 2, sideFrontW, wallT);

          if (sideFrontW >= 2.2) {
            const fWin = createTempleWindow(Math.min(2.1, sideFrontW - 0.8), 1.55, woodMat, true, false, daylight);
            fWin.position.set(panelX, 2.35, D / 2 + 0.05);
            hallGroup.add(fWin);
          }

          const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.1, 1.1), woodMat);
          doorLeaf.position.set(side * (doorWidth / 2 - 0.08), 1.8, D / 2 - 0.65);
          hallGroup.add(doorLeaf);
        });

        const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorWidth + 0.4, H - 3.3, wallT), wallMat);
        lintel.position.set(0, 3.3 + (H - 3.3) / 2 + 0.24, D / 2 - wallT / 2);
        hallGroup.add(lintel);

        const plaque = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 0.75, 0.16),
          new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.4 })
        );
        plaque.position.set(0, 3.65, D / 2 + 0.12);
        const plaqueBorder = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.88, 0.1), goldMat);
        plaqueBorder.position.set(0, 3.65, D / 2 + 0.09);
        hallGroup.add(plaque, plaqueBorder);

        const colXs = [-W / 2 + 0.85, -doorWidth / 2 - 0.25, doorWidth / 2 + 0.25, W / 2 - 0.85];
        const colZs = [-D / 2 + 0.9, 0, D / 2 - 0.9, D / 2 + 1.15];

        colZs.forEach((cz, zIdx) => {
          colXs.forEach((cx) => {
            if (zIdx < 3 && Math.abs(cx) < doorWidth / 2) return;
            const col = createWoodenColumn(H + 0.24, woodMat);
            col.position.set(cx, 0, cz);
            hallGroup.add(col);
            addBoxCollider(room.x + cx, room.z + cz, 0.52, 0.52);

            if (zIdx === 3 && Math.abs(Math.abs(cx) - (doorWidth / 2 + 0.25)) < 0.05) {
              const cStrip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 0.05), tetBannerRedMat);
              cStrip.position.set(cx, 2.15, cz + 0.27);
              const cGold = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.85, 0.06), goldMat);
              cGold.position.set(cx, 2.15, cz + 0.28);
              hallGroup.add(cStrip, cGold);
            }
          });

          const beam = new THREE.Mesh(new THREE.BoxGeometry(W - 1.2, 0.28, 0.26), woodMat);
          beam.position.set(0, H - 0.15, cz);
          hallGroup.add(beam);
        });

        const roof = createVietnameseTempleRoof(W + 1.6, D + 2.8, 2.7, roofMat, goldMat, woodMat);
        addRoofEdgeLights(roof, W + 4.0, D + 5.2, 0.18, isNight);
        roof.position.set(0, H + 0.24, 0.55);
        hallGroup.add(roof);

        const hallLight = new THREE.PointLight(0xffb74d, 1.4, Math.max(W, D) * 1.4);
        hallLight.position.set(0, H - 0.7, -0.5);
        hallGroup.add(hallLight);

        const hLanternL = createLantern(isNight);
        hLanternL.position.set(-doorWidth / 2 + 0.5, 3.05, D / 2 + 1.1);
        const hLanternR = createLantern(isNight);
        hLanternR.position.set(doorWidth / 2 - 0.5, 3.05, D / 2 + 1.1);
        hallGroup.add(hLanternL, hLanternR);
        lanterns.push(hLanternL, hLanternR);

        const altarZ = -D / 2 + 1.85;
        const altarW = Math.min(4.4, W * 0.42);
        const altar = new THREE.Mesh(
          new THREE.BoxGeometry(altarW, 1.15, 1.55),
          new THREE.MeshStandardMaterial({ color: 0x6b1d14, roughness: 0.42 })
        );
        altar.position.set(0, 0.24 + 0.575, altarZ);
        altar.castShadow = true;
        hallGroup.add(altar);
        addBoxCollider(room.x, room.z + altarZ, altarW, 1.55);

        [-1, 1].forEach((side) => {
          const vaseX = side * (altarW / 2 + 0.75);
          const peachVase = createIndoorPeachVase();
          peachVase.position.set(vaseX, 0.24, altarZ + 0.15);
          hallGroup.add(peachVase);
          addBoxCollider(room.x + vaseX, room.z + altarZ + 0.15, 0.5, 0.5);
        });

        // In Điện Quan Âm & Tài Lộc, place Guanyin Bodhisattva + Hồng Hài Nhi; otherwise Buddha statue
        if (room.code === 'dien_tai_loc') {
          const guanyin = createGuanyinStatue(0.95);
          guanyin.position.set(-0.35, 0.24 + 1.15, altarZ - 0.1);
          addStatueFace(guanyin, statueFaces[`${room.id}:guanyin`], 3.02, 0.31, 0.5, 0.55, `${room.id}:guanyin`);
          hallGroup.add(guanyin);

          const hhn = createHongHaiNhiStatue(0.85);
          hhn.position.set(0.9, 0.24 + 1.15, altarZ + 0.12);
          addStatueFace(hhn, statueFaces[`${room.id}:hhn`], 1.44, 0.25, 0.42, 0.42, `${room.id}:hhn`);
          hhn.rotation.y = -0.5;
          hallGroup.add(hhn);
        } else {
          const statue = createBuddhaStatue(0.95);
          statue.position.set(0, 0.24 + 1.15, altarZ - 0.1);
          addStatueFace(statue, statueFaces[`${room.id}:main`], 2.48, 0.43, 0.62, 0.72, `${room.id}:main`);
          hallGroup.add(statue);
        }

        const burnerZ = altarZ + 1.45;
        const burner = createIncenseBurner(isNight);
        burner.position.set(0, 0.24, burnerZ);
        hallGroup.add(burner);
        addBoxCollider(room.x, room.z + burnerZ, 0.95, 0.95);

        const prayZoneZ = burnerZ + 1.35;
        const mat = new THREE.Mesh(
          new THREE.BoxGeometry(1.6, 0.06, 1.2),
          new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.8 })
        );
        mat.position.set(0, 0.27, prayZoneZ);
        hallGroup.add(mat);

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(1.15, 1.45, 32),
          new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(0, 0.31, prayZoneZ);
        hallGroup.add(ring);

        scene.add(hallGroup);

        roomMarkers.push({
          room,
          bounds: {
            minX: room.x - W / 2 + 0.3,
            maxX: room.x + W / 2 - 0.3,
            minZ: room.z - D / 2 + 0.3,
            maxZ: room.z + D / 2 - 0.2,
          },
          interactPos: new THREE.Vector3(room.x, 0.26, room.z + prayZoneZ),
          shrineCenter: new THREE.Vector3(room.x, 2.0, room.z + altarZ),
          burnerWorldPos: new THREE.Vector3(room.x, 1.9, room.z + burnerZ),
          ring,
        });
      }
    });

    // Bake Full-Map A* Navigation Grid for Monk Bots
    const navGrid = new TempleNavGrid(-34.2, 34.2, -40.5, 38.5, 0.75);
    navGrid.bakeFromColliders(colliders, 0.45);

    const smokeGeo = new THREE.SphereGeometry(0.11, 8, 8);
    const smokeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
    });
    const particles = [];
    for (let i = 0; i < 64; i++) {
      const p = new THREE.Mesh(smokeGeo, smokeMat.clone());
      p.visible = false;
      scene.add(p);
      particles.push({
        mesh: p,
        active: false,
        life: 0,
        maxLife: 1.8,
        vel: new THREE.Vector3(),
      });
    }
    smokeParticlesRef.current = particles;

    const { root: player, bodyPivot, headPivot, handsGroup, carryArmsGroup, stunStarsGroup, armLeftPivot, armRightPivot, legLeftPivot, legRightPivot } = createPlayerCharacter(avatarStyle);
    const playerMeritTag = createMeritBubble('+5');
    player.add(playerMeritTag);
    player.position.copy(playerPosRef.current);
    localPlayerRef.current = player;
    scene.add(player);
    onlinePlayersRef.current.forEach((peer) => remoteUpsertRef.current?.(peer));

    // Build 4 Autonomous Monk Bots with full-map A* pathfinding (can climb Grand Hall stairs cleanly!)
    const activeMarkers = roomMarkers;
    const findMarkerByCode = (code, fallbackIdx = 0) =>
      activeMarkers.find((m) => m.room.code === code) || activeMarkers[fallbackIdx % Math.max(1, activeMarkers.length)];

    const mainHallM = findMarkerByCode('chinh_dien', 0);
    const tamQuanM = findMarkerByCode('tam_quan', 0);
    const baoThapM = findMarkerByCode('bao_thap', 0);
    const taiLocM = findMarkerByCode('dien_tai_loc', 0);

    const botConfigs = [
      {
        id: 'monk_bot_1',
        variant: 'kasaya',
        startPos: new THREE.Vector3(0, 0, 14),
        tasks: [
          mainHallM && {
            type: 'chant',
            x: mainHallM.room.x - 3.2,
            z: mainHallM.interactPos.z + 0.4,
            faceX: mainHallM.shrineCenter.x,
            faceZ: mainHallM.shrineCenter.z,
            duration: 9,
          },
          { type: 'water', x: -6.3, z: 29.1, faceX: -7.5, faceZ: 30, duration: 6 },
          { type: 'stroll', x: -4.5, z: 8, duration: 3 },
        ].filter(Boolean),
      },
      {
        id: 'monk_bot_2',
        variant: 'brown',
        startPos: new THREE.Vector3(10, 0, 18),
        tasks: [
          tamQuanM && {
            type: 'incense',
            x: tamQuanM.interactPos.x,
            z: tamQuanM.interactPos.z,
            faceX: tamQuanM.shrineCenter.x,
            faceZ: tamQuanM.shrineCenter.z,
            duration: 7,
          },
          { type: 'water', x: 6.4, z: 29.1, faceX: 7.5, faceZ: 30, duration: 6 },
          { type: 'stroll', x: 6.5, z: 18, duration: 3 },
        ].filter(Boolean),
      },
      {
        id: 'monk_bot_3',
        variant: 'brown',
        startPos: new THREE.Vector3(-12, 0, 8),
        tasks: [
          baoThapM && {
            type: 'chant',
            x: baoThapM.interactPos.x + 1.4,
            z: baoThapM.interactPos.z,
            faceX: baoThapM.shrineCenter.x,
            faceZ: baoThapM.shrineCenter.z,
            duration: 9,
          },
          { type: 'water', x: -10.0, z: 15.1, faceX: -11, faceZ: 16, duration: 6 },
          { type: 'stroll', x: -11, z: 4, duration: 3 },
        ].filter(Boolean),
      },
      {
        id: 'monk_bot_4',
        variant: 'kasaya',
        startPos: new THREE.Vector3(11, 0, -2),
        tasks: [
          taiLocM && {
            type: 'incense',
            x: taiLocM.interactPos.x,
            z: taiLocM.interactPos.z,
            faceX: taiLocM.shrineCenter.x,
            faceZ: taiLocM.shrineCenter.z,
            duration: 7,
          },
          mainHallM && {
            type: 'incense',
            x: mainHallM.room.x + 3.0,
            z: mainHallM.interactPos.z + 0.3,
            faceX: mainHallM.shrineCenter.x,
            faceZ: mainHallM.shrineCenter.z,
            duration: 8,
          },
          { type: 'water', x: 8.4, z: 11.2, faceX: 9.5, faceZ: 12, duration: 6 },
        ].filter(Boolean),
      },
    ];

    const monkBots = botConfigs.map((cfg) => {
      const visuals = createMonkBotCharacter(cfg.variant);
      visuals.root.position.copy(cfg.startPos);
      scene.add(visuals.root);
      const botObj = {
        ...cfg,
        ...visuals,
        pos: cfg.startPos.clone(),
        taskIdx: 0,
        state: 'moving',
        actionTimer: 0,
        bowTimer: 0,
        waypoints: [],
        stuckTimer: 0,
        lastCheckPos: cfg.startPos.clone(),
        greetedMemory: new Map(),
      };
      if (cfg.tasks.length > 0) {
        botObj.waypoints = navGrid.findPath(botObj.pos, new THREE.Vector3(cfg.tasks[0].x, 0, cfg.tasks[0].z));
      }
      return botObj;
    });

    // Pointer Lock look on PC + touch drag look on Mobile
    const requestLockIfNeeded = (e) => {
      if (!gameplayActiveRef.current) return;
      if (e.target.closest('button, input, select, textarea, form')) return;
      if (e.pointerType === 'mouse' && document.pointerLockElement !== renderer.domElement) {
        renderer.domElement.requestPointerLock?.();
      }
    };
    window.addEventListener('pointerdown', requestLockIfNeeded);

    const sensitivity = 0.0024;

    const handleMouseMove = (e) => {
      if (!gameplayActiveRef.current) return;
      if (document.pointerLockElement === renderer.domElement) {
        lookYawRef.current -= e.movementX * sensitivity;
        lookPitchRef.current = THREE.MathUtils.clamp(
          lookPitchRef.current - e.movementY * sensitivity * 0.85,
          -0.25,
          0.72
        );
      }
    };

    let lookTouchId = null;
    let lastTouchX = null;
    let lastTouchY = null;
    const isTouchControl = (target) => target instanceof Element && Boolean(target.closest('button, input, select, textarea, form, .touch-none, [data-no-camera-look]'));
    const handleTouchStart = (event) => {
      if (!gameplayActiveRef.current || isAdminEditingRef.current || lookTouchId !== null || isTouchControl(event.target)) return;
      const touch = event.changedTouches[0];
      if (!touch) return;
      lookTouchId = touch.identifier;
      lastTouchX = touch.clientX;
      lastTouchY = touch.clientY;
    };
    const handleTouchMove = (event) => {
      if (!gameplayActiveRef.current || isAdminEditingRef.current || lookTouchId === null) return;
      const touch = Array.from(event.touches).find((item) => item.identifier === lookTouchId);
      if (!touch) return;
      const dx = touch.clientX - lastTouchX;
      const dy = touch.clientY - lastTouchY;
      lookYawRef.current -= dx * 0.0055;
      lookPitchRef.current = THREE.MathUtils.clamp(lookPitchRef.current - dy * 0.004, -0.25, 0.72);
      lastTouchX = touch.clientX;
      lastTouchY = touch.clientY;
    };
    const handleTouchEnd = (event) => {
      if (lookTouchId === null) return;
      const ended = Array.from(event.changedTouches).some((item) => item.identifier === lookTouchId);
      if (ended) {
        lookTouchId = null;
        lastTouchX = null;
        lastTouchY = null;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    const keys = {};
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      const k = e.key.toLowerCase();
      keys[k] = true;

      if (e.code === 'Space' && gameplayActiveRef.current) {
        e.preventDefault();
        if (playerJumpYRef.current <= 0.001) {
          playerVelYRef.current = 6.4;
        }
      }
    };
    const handleKeyUp = (e) => {
      keys[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    let animId;
    let lastTime = performance.now();
    let elapsed = 0;
    let walkPhase = 0;
    let playerGreetTimer = 0;
    const playerRadius = 0.42;

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      let strafe = moveVecRef.current?.x || 0;
      let forward = -(moveVecRef.current?.y || 0);
      if (keys['a'] || keys['arrowleft']) strafe -= 1;
      if (keys['d'] || keys['arrowright']) strafe += 1;
      if (keys['w'] || keys['arrowup']) forward += 1;
      if (keys['s'] || keys['arrowdown']) forward -= 1;

      const isSprinting = Boolean(keys['shift']);
      const speed = isSprinting ? 11.4 : 7.0;

      const mag = Math.hypot(strafe, forward);
      if (mag > 0.05 && gameplayActiveRef.current && !localThrownRef.current) {
        const sNorm = strafe / Math.max(mag, 1);
        const fNorm = forward / Math.max(mag, 1);

        const yaw = lookYawRef.current;
        const fwdX = -Math.sin(yaw);
        const fwdZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const moveX = fwdX * fNorm + rightX * sNorm;
        const moveZ = fwdZ * fNorm + rightZ * sNorm;

        // Turn character toward movement direction (Free Fire style) instead of walking backward
        const targetFacingYaw = Math.atan2(-moveX, -moveZ);
        const yawDiff = Math.atan2(
          Math.sin(targetFacingYaw - playerFacingYawRef.current),
          Math.cos(targetFacingYaw - playerFacingYawRef.current)
        );
        playerFacingYawRef.current += yawDiff * Math.min(1, dt * 14);

        const steps = 3;
        const attemptAxisMove = (axis, delta, min, max) => {
          const before = playerPosRef.current[axis];
          playerPosRef.current[axis] = THREE.MathUtils.clamp(before + delta, min, max);
          if (colliders.some((box) => circleIntersectsAABB(playerPosRef.current, playerRadius, box))) {
            playerPosRef.current[axis] = before;
          }
        };
        for (let s = 0; s < steps; s++) {
          attemptAxisMove('x', (moveX * speed * dt) / steps, -34.2, 130.2);
          attemptAxisMove('z', (moveZ * speed * dt) / steps, -40.8, 43.5);
        }
      }

      if (playerJumpYRef.current > 0 || playerVelYRef.current > 0) {
        playerJumpYRef.current += playerVelYRef.current * dt;
        playerVelYRef.current -= 18.5 * dt;
        if (playerJumpYRef.current <= 0) {
          playerJumpYRef.current = 0;
          playerVelYRef.current = 0;
        }
      }

      let insideHall = null;
      let closestPraySpot = null;
      let minPrayDist = 3.5;

      roomMarkers.forEach((rm) => {
        const { room, bounds, interactPos, ring } = rm;
        const isDone = completedRoomsRef.current.includes(room.id);
        ring.material.color.setHex(isDone ? 0x22c55e : 0xf59e0b);

        if (
          playerPosRef.current.x >= bounds.minX &&
          playerPosRef.current.x <= bounds.maxX &&
          playerPosRef.current.z >= bounds.minZ &&
          playerPosRef.current.z <= bounds.maxZ
        ) {
          insideHall = rm;
        }

        const dist = Math.hypot(
          playerPosRef.current.x - interactPos.x,
          playerPosRef.current.z - interactPos.z
        );
        if (dist < minPrayDist) {
          minPrayDist = dist;
          closestPraySpot = rm;
        }
      });

      const floorY = getGroundHeightAt(playerPosRef.current.x, playerPosRef.current.z);
      const isWalking = mag > 0.05 && gameplayActiveRef.current && playerJumpYRef.current === 0 && !localThrownRef.current;
      if (isWalking) {
        walkPhase += dt * speed * 1.45 * Math.min(mag, 1);
      }
      const walkBob = isWalking ? Math.abs(Math.sin(walkPhase)) * 0.055 : 0;
      const swing = isWalking ? Math.sin(walkPhase) : 0;
      legLeftPivot.rotation.x = THREE.MathUtils.lerp(legLeftPivot.rotation.x, swing * 0.68, 0.28);
      legRightPivot.rotation.x = THREE.MathUtils.lerp(legRightPivot.rotation.x, -swing * 0.68, 0.28);
      player.position.set(
        playerPosRef.current.x,
        floorY + playerJumpYRef.current + walkBob,
        playerPosRef.current.z
      );

      if (localThrownRef.current) {
        const thrown = localThrownRef.current;
        thrown.timer += dt;
        if (thrown.phase === 'lift') {
          const liftProgress = THREE.MathUtils.clamp(thrown.timer / 0.38, 0, 1);
          const liftGround = getGroundHeightAt(thrown.startX, thrown.startZ);
          player.position.set(thrown.startX, liftGround + Math.sin(liftProgress * Math.PI / 2) * 1.65, thrown.startZ);
          if (liftProgress >= 1) {
            thrown.phase = 'fly';
            thrown.timer = 0;
          }
        } else if (thrown.phase === 'fly') {
          const progress = THREE.MathUtils.clamp(thrown.timer / 0.72, 0, 1);
          const x = THREE.MathUtils.lerp(thrown.startX, thrown.endX, progress);
          const z = THREE.MathUtils.lerp(thrown.startZ, thrown.endZ, progress);
          const ground = getGroundHeightAt(x, z);
          playerPosRef.current.set(x, 0, z);
          player.position.set(x, ground + Math.sin(progress * Math.PI) * 2.6 + (1 - progress) * 0.5, z);
          if (progress >= 1) {
            stunTimerRef.current = 2.4;
            localThrownRef.current = null;
          }
        }
      }
      if (stunTimerRef.current > 0) {
        stunTimerRef.current = Math.max(0, stunTimerRef.current - dt);
        stunStarsGroup.visible = true;
        stunStarsGroup.rotation.y += dt * 5.2;
        player.position.set(playerPosRef.current.x, getGroundHeightAt(playerPosRef.current.x, playerPosRef.current.z), playerPosRef.current.z);
        if (stunTimerRef.current <= 0) isStunnedRef.current = false;
      } else if (!localThrownRef.current) {
        stunStarsGroup.visible = false;
      }

      // Update 4 Autonomous Monk Bots with A* pathfinding, obstacle avoidance & forward bow
      const nowMs = Date.now();
      const activePid = playerIdRef.current;

      monkBots.forEach((bot, bIdx) => {
        const task = bot.tasks[bot.taskIdx % bot.tasks.length];
        if (!task) return;

        const distToPlayer = Math.hypot(
          playerPosRef.current.x - bot.pos.x,
          playerPosRef.current.z - bot.pos.z
        );
        if (distToPlayer < 3.5 && bot.bowTimer <= 0) {
          const lastMet = bot.greetedMemory.get(activePid) || 0;
          if (nowMs - lastMet >= 60_000) {
            bot.greetedMemory.set(activePid, nowMs);
            bot.bowTimer = 2.2;
            playerGreetTimer = 2.4;
          }
        }

        const botBaseY = getGroundHeightAt(bot.pos.x, bot.pos.z);

        if (bot.bowTimer > 0) {
          // Respectful forward bow: lean torso forward (-rotation.x toward -Z) & tilt head down (-rotation.x)
          bot.bowTimer = Math.max(0, bot.bowTimer - dt);
          const dxP = playerPosRef.current.x - bot.pos.x;
          const dzP = playerPosRef.current.z - bot.pos.z;
          bot.root.rotation.y = Math.atan2(-dxP, -dzP);
          bot.wateringCan.visible = false;

          const bowProgress = (2.2 - bot.bowTimer) / 2.2;
          const bowCurve = Math.sin(bowProgress * Math.PI);
          bot.bodyPivot.rotation.x = -bowCurve * 0.44;
          bot.headPivot.rotation.x = -bowCurve * 0.24;
          bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, 0.54, 0.2);
          bot.root.position.set(bot.pos.x, botBaseY, bot.pos.z);
        } else if (bot.state === 'moving') {
          bot.wateringCan.visible = false;
          bot.bodyPivot.rotation.x = THREE.MathUtils.lerp(bot.bodyPivot.rotation.x, 0, 0.2);
          bot.headPivot.rotation.x = THREE.MathUtils.lerp(bot.headPivot.rotation.x, 0, 0.2);
          bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, 0.54, 0.2);

          const finalGoal = new THREE.Vector3(task.x, 0, task.z);
          if (!bot.waypoints || bot.waypoints.length === 0) {
            bot.waypoints = navGrid.findPath(bot.pos, finalGoal);
          }

          const currentTarget = bot.waypoints[0] || finalGoal;
          const dx = currentTarget.x - bot.pos.x;
          const dz = currentTarget.z - bot.pos.z;
          const dist = Math.hypot(dx, dz);

          const isFinalStep = bot.waypoints.length <= 1;
          const arrivalThresh = isFinalStep ? 0.28 : 0.45;

          if (dist < arrivalThresh) {
            if (isFinalStep) {
              bot.state = 'performing';
              bot.actionTimer = task.duration;
              bot.waypoints = [];
              bot.stuckTimer = 0;
            } else {
              bot.waypoints.shift();
            }
          } else {
            const botSpeed = 2.4;
            let dirX = dx / dist;
            let dirZ = dz / dist;

            // Dynamic bot-to-bot avoidance steering
            for (let otherIdx = 0; otherIdx < monkBots.length; otherIdx++) {
              if (otherIdx === bIdx) continue;
              const other = monkBots[otherIdx];
              const odx = bot.pos.x - other.pos.x;
              const odz = bot.pos.z - other.pos.z;
              const oDist = Math.hypot(odx, odz);
              if (oDist > 0.01 && oDist < 1.35) {
                const pushFactor = ((1.35 - oDist) / 1.35) * 0.9;
                dirX += (odx / oDist) * pushFactor;
                dirZ += (odz / oDist) * pushFactor;
              }
            }
            const normLen = Math.hypot(dirX, dirZ) || 1;
            const vx = (dirX / normLen) * botSpeed;
            const vz = (dirZ / normLen) * botSpeed;

            bot.pos.x = THREE.MathUtils.clamp(bot.pos.x + vx * dt, -33.8, 33.8);
            bot.pos.z = THREE.MathUtils.clamp(bot.pos.z + vz * dt, -40.2, 38.2);

            for (let c = 0; c < colliders.length; c++) {
              resolveCircleAABB(bot.pos, 0.38, colliders[c]);
            }

            // Anti-stuck watchdog: re-plan path if blocked
            bot.stuckTimer += dt;
            if (bot.stuckTimer >= 0.75) {
              const moved = bot.pos.distanceTo(bot.lastCheckPos);
              if (moved < 0.22) {
                bot.waypoints = navGrid.findPath(bot.pos, finalGoal);
              }
              bot.lastCheckPos.copy(bot.pos);
              bot.stuckTimer = 0;
            }

            bot.root.rotation.y = Math.atan2(-vx, -vz);
            const stepBob = Math.abs(Math.sin(elapsed * 7 + bIdx)) * 0.045;
            bot.root.position.set(bot.pos.x, botBaseY + stepBob, bot.pos.z);
          }
        } else {
          // Performing task: 'chant', 'incense' (forward bow), 'water'
          bot.actionTimer -= dt;
          if (task.faceX !== undefined && task.faceZ !== undefined) {
            const fx = task.faceX - bot.pos.x;
            const fz = task.faceZ - bot.pos.z;
            bot.root.rotation.y = Math.atan2(-fx, -fz);
          }

          if (task.type === 'chant') {
            bot.wateringCan.visible = false;
            bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, 0.34, 0.15);
            bot.bodyPivot.rotation.x = -0.06 + Math.sin(elapsed * 3.5 + bIdx) * 0.04;
            bot.headPivot.rotation.x = -0.08;
          } else if (task.type === 'incense') {
            bot.wateringCan.visible = false;
            bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, 0.54, 0.15);
            const bowOsc = Math.abs(Math.sin(elapsed * 2.4 + bIdx));
            bot.bodyPivot.rotation.x = -bowOsc * 0.38;
            bot.headPivot.rotation.x = -bowOsc * 0.2;
          } else if (task.type === 'water') {
            bot.wateringCan.visible = true;
            bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, 0.54, 0.15);
            bot.bodyPivot.rotation.x = -0.18 - Math.sin(elapsed * 3 + bIdx) * 0.07;
            bot.headPivot.rotation.x = -0.14;
          } else {
            bot.wateringCan.visible = false;
            bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, 0.54, 0.15);
            bot.bodyPivot.rotation.x = 0;
            bot.headPivot.rotation.x = 0;
          }

          bot.root.position.set(bot.pos.x, botBaseY, bot.pos.z);

          if (bot.actionTimer <= 0) {
            bot.wateringCan.visible = false;
            bot.bodyPivot.position.y = 0.54;
            bot.bodyPivot.rotation.x = 0;
            bot.headPivot.rotation.x = 0;
            bot.taskIdx = (bot.taskIdx + 1) % bot.tasks.length;
            const nextTask = bot.tasks[bot.taskIdx];
            bot.waypoints = navGrid.findPath(bot.pos, new THREE.Vector3(nextTask.x, 0, nextTask.z));
            bot.state = 'moving';
          }
        }
      });

      if (playerGreetTimer > 0) {
        playerGreetTimer = Math.max(0, playerGreetTimer - dt);
        const progress = 1 - playerGreetTimer / 2.4;
        playerMeritTag.visible = true;
        playerMeritTag.position.y = 2.1 + progress * 0.45;
        playerMeritTag.material.opacity = playerGreetTimer < 0.45 ? playerGreetTimer / 0.45 : 1;
      } else {
        playerMeritTag.visible = false;
      }

      lanterns.forEach((l, i) => {
        l.rotation.z = Math.sin(elapsed * 2 + i) * 0.06;
      });
      auroraMaterials.forEach((mat) => {
        mat.uniforms.uTime.value = elapsed;
      });
      koiPondAnimations.forEach((pond) => pond.update(elapsed));

      particles.forEach((pt) => {
        if (!pt.active) return;
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          pt.active = false;
          pt.mesh.visible = false;
          return;
        }
        pt.mesh.position.addScaledVector(pt.vel, dt);
        const progress = pt.life / pt.maxLife;
        pt.mesh.scale.setScalar(1 + progress * 2.3);
        pt.mesh.material.opacity = (1 - progress) * 0.45;
      });

      const nextNearId = closestPraySpot ? closestPraySpot.room.id : null;
      if (nextNearId !== nearRoomIdRef.current) {
        nearRoomIdRef.current = nextNearId;
        onNearRoomChangeRef.current(closestPraySpot ? closestPraySpot.room : null);
      }

      const nextInsideId = insideHall ? insideHall.room.id : null;
      if (nextInsideId !== insideRoomRef.current) {
        insideRoomRef.current = nextInsideId;
        if (onInsideRoomChangeRef.current) onInsideRoomChangeRef.current(insideHall ? insideHall.room : null);
      }

      if (closestPraySpot) {
        const dx = closestPraySpot.shrineCenter.x - playerPosRef.current.x;
        const dz = closestPraySpot.shrineCenter.z - playerPosRef.current.z;
        playerFacingYawRef.current = Math.atan2(-dx, -dz);
        player.rotation.y = playerFacingYawRef.current;
      } else {
        player.rotation.y = playerFacingYawRef.current;
      }

      // Player forward bowing when praying (real arms fold forward ~60° holding incense) or walking/throwing
      if (prayAnimTimerRef.current > 0) {
        prayAnimTimerRef.current = Math.max(0, prayAnimTimerRef.current - dt);
        handsGroup.visible = true;
        carryArmsGroup.visible = false;
        const totalDur = 2.7;
        const progress = (totalDur - prayAnimTimerRef.current) / totalDur;
        const bowWave = Math.abs(Math.sin(progress * Math.PI * 3));
        bodyPivot.rotation.x = -bowWave * 0.38;
        headPivot.rotation.x = -bowWave * 0.2;
        armLeftPivot.rotation.x = THREE.MathUtils.lerp(armLeftPivot.rotation.x, 1.05, 0.28);
        armLeftPivot.rotation.z = THREE.MathUtils.lerp(armLeftPivot.rotation.z, 0.48, 0.28);
        armRightPivot.rotation.x = THREE.MathUtils.lerp(armRightPivot.rotation.x, 1.05, 0.28);
        armRightPivot.rotation.z = THREE.MathUtils.lerp(armRightPivot.rotation.z, -0.48, 0.28);
      } else {
        handsGroup.visible = false;
        carryArmsGroup.visible = throwAnimTimerRef.current > 0;
        if (throwAnimTimerRef.current > 0) {
          throwAnimTimerRef.current = Math.max(0, throwAnimTimerRef.current - dt);
        }
        bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, 0, 0.2);
        headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, 0, 0.2);
        armLeftPivot.rotation.x = THREE.MathUtils.lerp(armLeftPivot.rotation.x, -swing * 0.48, 0.24);
        armLeftPivot.rotation.z = THREE.MathUtils.lerp(armLeftPivot.rotation.z, 0, 0.24);
        armRightPivot.rotation.x = THREE.MathUtils.lerp(armRightPivot.rotation.x, swing * 0.48, 0.24);
        armRightPivot.rotation.z = THREE.MathUtils.lerp(armRightPivot.rotation.z, 0, 0.24);
      }

      const yaw = lookYawRef.current;
      const pitch = lookPitchRef.current;
      const dirX = -Math.sin(yaw) * Math.cos(pitch);
      const dirY = Math.sin(pitch);
      const dirZ = -Math.cos(yaw) * Math.cos(pitch);

      if (insideHall) {
        const isGrandIndoor = Boolean(insideHall.room.isGrandHall || insideHall.room.code === 'chinh_dien');
        const camDist = isGrandIndoor ? 3.8 : 2.65;
        const shoulderOffset = isGrandIndoor ? 0.55 : 0.45;
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const desiredCamPos = new THREE.Vector3(
          THREE.MathUtils.clamp(
            playerPosRef.current.x - dirX * camDist + rightX * shoulderOffset,
            insideHall.bounds.minX + 0.55,
            insideHall.bounds.maxX - 0.55
          ),
          floorY + playerJumpYRef.current * 0.4 + (isGrandIndoor ? 2.15 : 1.85),
          THREE.MathUtils.clamp(
            playerPosRef.current.z - dirZ * camDist + rightZ * shoulderOffset,
            insideHall.bounds.minZ + 0.55,
            insideHall.bounds.maxZ - 0.35
          )
        );
        camera.position.lerp(desiredCamPos, 0.16);

        const lookTarget = new THREE.Vector3(
          playerPosRef.current.x + dirX * 6.5,
          floorY + playerJumpYRef.current * 0.4 + 1.8 + dirY * 5.8,
          playerPosRef.current.z + dirZ * 6.5
        );
        camera.lookAt(lookTarget);
      } else {
        const camDist = 6.4;
        const shoulderOffset = 0.65;
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const desiredCamPos = new THREE.Vector3(
          playerPosRef.current.x - dirX * camDist + rightX * shoulderOffset,
          Math.max(1.2, floorY + playerJumpYRef.current * 0.5 + 2.25 - dirY * 2.8),
          playerPosRef.current.z - dirZ * camDist + rightZ * shoulderOffset
        );
        camera.position.lerp(desiredCamPos, 0.16);

        const lookTarget = new THREE.Vector3(
          playerPosRef.current.x + dirX * 8,
          floorY + playerJumpYRef.current * 0.5 + 1.55 + dirY * 8,
          playerPosRef.current.z + dirZ * 8
        );
        camera.lookAt(lookTarget);
      }

      let closestRemote = null;
      let closestRemoteDist = 2.6;
      remotePlayersRef.current.forEach((remote, id) => {
        if (remote.isStunned) return;
        const dist = Math.hypot(playerPosRef.current.x - remote.root.position.x, playerPosRef.current.z - remote.root.position.z);
        if (dist < closestRemoteDist) {
          closestRemoteDist = dist;
          closestRemote = { id, name: remote.name || 'Người chơi' };
        }
      });
      const nextNearPlayerId = closestRemote?.id || null;
      if (nextNearPlayerId !== nearPlayerIdRef.current) {
        nearPlayerIdRef.current = nextNearPlayerId;
        onNearPlayerChangeRef.current(closestRemote);
      }

      remotePlayersRef.current.forEach((remote) => {
        if (remote.handsGroup) {
          remote.handsGroup.visible = Boolean(remote.isPraying);
        }
        if (remote.isPraying && remote.bodyPivot && remote.headPivot && remote.armLeftPivot && remote.armRightPivot) {
          remote.prayPhase = (remote.prayPhase || 0) + dt * 3.5;
          const bowWave = Math.abs(Math.sin(remote.prayPhase));
          remote.bodyPivot.rotation.x = -bowWave * 0.38;
          remote.headPivot.rotation.x = -bowWave * 0.2;
          remote.armLeftPivot.rotation.x = THREE.MathUtils.lerp(remote.armLeftPivot.rotation.x, 1.05, 0.28);
          remote.armLeftPivot.rotation.z = THREE.MathUtils.lerp(remote.armLeftPivot.rotation.z, 0.48, 0.28);
          remote.armRightPivot.rotation.x = THREE.MathUtils.lerp(remote.armRightPivot.rotation.x, 1.05, 0.28);
          remote.armRightPivot.rotation.z = THREE.MathUtils.lerp(remote.armRightPivot.rotation.z, -0.48, 0.28);
        } else if (remote.bodyPivot && remote.headPivot && remote.armLeftPivot && remote.armRightPivot) {
          remote.prayPhase = 0;
          remote.bodyPivot.rotation.x = THREE.MathUtils.lerp(remote.bodyPivot.rotation.x, 0, 0.2);
          remote.headPivot.rotation.x = THREE.MathUtils.lerp(remote.headPivot.rotation.x, 0, 0.2);
          remote.armLeftPivot.rotation.x = THREE.MathUtils.lerp(remote.armLeftPivot.rotation.x, 0, 0.24);
          remote.armLeftPivot.rotation.z = THREE.MathUtils.lerp(remote.armLeftPivot.rotation.z, 0, 0.24);
          remote.armRightPivot.rotation.x = THREE.MathUtils.lerp(remote.armRightPivot.rotation.x, 0, 0.24);
          remote.armRightPivot.rotation.z = THREE.MathUtils.lerp(remote.armRightPivot.rotation.z, 0, 0.24);
        }
        if (remote.carryArmsGroup) {
          remote.carryArmsGroup.visible = Boolean(remote.isThrowing);
        }
        if (remote.stunStarsGroup) {
          remote.stunStarsGroup.visible = Boolean(remote.isStunned);
          if (remote.isStunned) {
            remote.stunStarsGroup.rotation.y += dt * 5.2;
          }
        }
        remote.root.position.lerp(remote.target, 0.28);
        const yawDelta = Math.atan2(Math.sin(remote.targetYaw - remote.root.rotation.y), Math.cos(remote.targetYaw - remote.root.rotation.y));
        remote.root.rotation.y += yawDelta * 0.28;
      });

      billboardFaces.forEach(({ id, face, target, centerY, parentScale, defaultHeadParts, radius }) => {
        const config = statueFaceSettingsRef.current[id] || {};
        face.scale.setScalar(config.scale ?? 1);
        defaultHeadParts.forEach((part) => { part.visible = config.mode !== 'replace'; });
        const anchor = new THREE.Vector3((config.offsetX || 0) / parentScale, centerY + (config.offsetY ?? 0.04) / parentScale, 0);
        const center = target.localToWorld(anchor);
        const cameraDirection = camera.position.clone().sub(center).normalize();
        const surfacePoint = center.addScaledVector(cameraDirection, radius + (config.offsetZ || 0));
        face.position.copy(target.worldToLocal(surfacePoint));
        face.lookAt(camera.position);
      });
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      if (sceneRef.current === scene) sceneRef.current = null;
      if (remoteUpsertRef.current) remoteUpsertRef.current = null;
      if (localPlayerRef.current === player) localPlayerRef.current = null;
      remotePlayersRef.current.clear();
      renderer.domElement.removeEventListener('pointerdown', beginObjectDrag);
      renderer.domElement.removeEventListener('pointermove', moveObjectDrag);
      renderer.domElement.removeEventListener('pointerup', finishObjectDrag);
      window.removeEventListener('pointerdown', requestLockIfNeeded);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      scene.traverse((node) => {
        if (!node.isMesh && !node.isPoints && !node.isSprite) return;
        node.geometry?.dispose();
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.filter(Boolean).forEach((material) => {
          Object.values(material).forEach((value) => {
            if (value?.isTexture) value.dispose();
          });
          material.dispose();
        });
      });
      renderer.dispose();
    };
  }, [rooms, avatarStyle, moveVecRef, sky, placedObjects, statueFaces]);

  useEffect(() => {
    if (!lixiBroadcastEvent || !onlineChannelRef.current) return;
    onlineChannelRef.current.send({
      type: 'broadcast',
      event: 'lixi-opened',
      payload: lixiBroadcastEvent,
    });
  }, [lixiBroadcastEvent]);

  useEffect(() => {
    if (!throwRequest || !throwRequest.seq || throwRequest.seq === lastThrowSeqRef.current) return;
    lastThrowSeqRef.current = throwRequest.seq;
    const targetId = String(throwRequest.targetId || '');
    const target = remotePlayersRef.current.get(targetId);
    const channel = onlineChannelRef.current;
    if (!target || target.isStunned || !channel) return;
    const targetDistance = Math.hypot(
      playerPosRef.current.x - target.root.position.x,
      playerPosRef.current.z - target.root.position.z
    );
    if (targetDistance > 3.2) return;
    const yaw = localPlayerRef.current?.rotation.y ?? lookYawRef.current;
    const dirX = -Math.sin(yaw);
    const dirZ = -Math.cos(yaw);
    throwAnimTimerRef.current = 0.7;
    channel.send({
      type: 'broadcast',
      event: 'player-throw',
      payload: { targetId, throwerId: String(playerIdRef.current), dirX, dirZ },
    });
  }, [throwRequest]);

  useEffect(() => {
    if (!prayPulse || !nearRoomIdRef.current) return;
    prayAnimTimerRef.current = 2.7;
    const targetRoom = rooms.find((r) => r.id === nearRoomIdRef.current);
    if (!targetRoom) return;
    const D = targetRoom.depth || 10;
    const elev = targetRoom.elevation || 0;
    const isGrand = Boolean(targetRoom.isGrandHall || targetRoom.code === 'chinh_dien');
    const burnerZ = isGrand ? targetRoom.z - D / 2 + 2.3 + 2.05 : targetRoom.z - D / 2 + 1.85 + 1.45;
    const burnerY = isGrand ? elev + 2.1 : 1.9;
    const pool = smokeParticlesRef.current;
    let spawned = 0;
    for (let i = 0; i < pool.length && spawned < 26; i++) {
      if (!pool[i].active) {
        pool[i].active = true;
        pool[i].life = 0;
        pool[i].maxLife = 1.7 + Math.random() * 0.9;
        pool[i].mesh.position.set(
          targetRoom.x + (Math.random() - 0.5) * 0.45,
          burnerY,
          burnerZ + (Math.random() - 0.5) * 0.45
        );
        pool[i].vel.set(
          (Math.random() - 0.5) * 0.35,
          1.15 + Math.random() * 0.75,
          (Math.random() - 0.5) * 0.35
        );
        pool[i].mesh.scale.setScalar(1);
        pool[i].mesh.visible = true;
        spawned++;
      }
    }
  }, [prayPulse, rooms]);

  return <div ref={containerRef} className={`w-full h-full ${isAdminEditing ? 'pointer-events-auto' : 'pointer-events-none'}`} />;
}
