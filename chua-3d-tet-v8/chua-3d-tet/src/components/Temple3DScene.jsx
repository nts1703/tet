import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

// Traditional lattice wooden window
function createTempleWindow(width, height, woodMat, withTetDecor = true) {
  const win = new THREE.Group();
  const frameColor = new THREE.MeshStandardMaterial({ color: 0x3b150c, roughness: 0.55 });
  const backingMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0x78350f,
    emissiveIntensity: 0.28,
    roughness: 0.7,
  });

  const back = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.08), backingMat);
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
function createPagodaTower(roofMat, wallMat, goldMat, woodMat) {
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
      const win = createTempleWindow(winW, winH, woodMat, i === 0);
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
  head.position.y = 2.48;
  head.castShadow = true;
  group.add(head);

  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), goldMat);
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
  head.position.y = 3.02;
  group.add(head);

  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.46, 12), goldMat);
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

function createIncenseBurner() {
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

  return group;
}

function createLantern() {
  const group = new THREE.Group();
  const redMat = new THREE.MeshStandardMaterial({
    color: 0xd92b2b,
    emissive: 0x7a1208,
    emissiveIntensity: 0.55,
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
function createDetailedBlossomTree(x, z, type = 'mai', scale = 1) {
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

// Local forward of character is -Z. Uses hipPivot -> torsoPivot -> headPivot for natural forward bowing
function createPlayerCharacter(avatarStyle = 'monk_gold') {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const robeColor =
    avatarStyle === 'youth_red' ? 0xc82828 : avatarStyle === 'youth_lotus' ? 0xd95b78 : 0xd97706;
  const robeMat = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.55 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbd3b4, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.7 });

  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 1.05, 16), robeMat);
  robe.position.y = 0.525;
  robe.castShadow = true;
  bodyPivot.add(robe);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.06, 0);
  bodyPivot.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 16), skinMat);
  head.position.y = 0.22;
  head.castShadow = true;
  headPivot.add(head);

  if (avatarStyle !== 'monk_gold') {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.265, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
    hair.position.y = 0.25;
    headPivot.add(hair);
  }

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x18181b });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
  leftEye.position.set(-0.085, 0.24, -0.23);
  const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
  rightEye.position.set(0.085, 0.24, -0.23);
  headPivot.add(leftEye, rightEye);

  const handsGroup = new THREE.Group();
  handsGroup.position.set(0, 0.92, -0.34);
  handsGroup.visible = false;

  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), skinMat);
  leftHand.position.set(-0.055, 0, 0);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), skinMat);
  rightHand.position.set(0.055, 0, 0);
  handsGroup.add(leftHand, rightHand);

  const stickMat = new THREE.MeshStandardMaterial({ color: 0x9e2a1c });
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff5500 });
  [-0.025, 0, 0.025].forEach((sx, idx) => {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.56, 8), stickMat);
    stick.position.set(sx, 0.24, -0.04 + (idx - 1) * 0.012);
    stick.rotation.x = -0.22;
    handsGroup.add(stick);

    const ember = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), emberMat);
    ember.position.set(sx, 0.51, -0.1 + (idx - 1) * 0.012);
    handsGroup.add(ember);
  });

  bodyPivot.add(handsGroup);

  return { root, bodyPivot, headPivot, handsGroup };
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
  moveVecRef,
  onNearRoomChange,
  onInsideRoomChange,
  prayPulse,
  isGameplayActive,
}) {
  const containerRef = useRef(null);
  const playerPosRef = useRef(new THREE.Vector3(0, 0, 34));
  const playerVelYRef = useRef(0);
  const playerJumpYRef = useRef(0);
  const lookYawRef = useRef(0);
  const lookPitchRef = useRef(0.14);
  const smokeParticlesRef = useRef([]);
  const nearRoomIdRef = useRef(null);
  const insideRoomRef = useRef(null);
  const gameplayActiveRef = useRef(Boolean(isGameplayActive));
  const prayAnimTimerRef = useRef(0);
  const playerIdRef = useRef(currentPlayerId);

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
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdbe2d5);
    scene.fog = new THREE.FogExp2(0xdbe2d5, 0.0052);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      300
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x9aa396, 1.18);
    hemiLight.position.set(0, 60, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4d2, 1.38);
    sunLight.position.set(34, 56, 38);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 160;
    const d = 56;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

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

    // Perimeter temple courtyard walls enclosing X in [-35.5, 35.5], Z in [-42, 40]
    const wallThickness = 0.95;
    const perimeterWalls = [
      { w: 72, d: wallThickness, x: 0, z: -42, axis: 'x' },
      { w: wallThickness, d: 83, x: -35.5, z: -1, axis: 'z' },
      { w: wallThickness, d: 83, x: 35.5, z: -1, axis: 'z' },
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

          const wl = createLantern();
          wl.scale.setScalar(0.75);
          wl.position.set(px, 3.2, zIn + (ws.z < 0 ? 0.25 : -0.25));
          scene.add(wl);
          lanterns.push(wl);
        }
      } else {
        for (let pz = -34; pz <= 34; pz += 11.5) {
          const xIn = ws.x < 0 ? ws.x + 0.54 : ws.x - 0.54;
          const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.65), tetBannerRedMat);
          plaque.rotation.x = Math.PI / 4;
          plaque.position.set(xIn, 2.2, pz);
          scene.add(plaque);

          const wl = createLantern();
          wl.scale.setScalar(0.75);
          wl.position.set(xIn + (ws.x < 0 ? 0.25 : -0.25), 3.2, pz);
          scene.add(wl);
          lanterns.push(wl);
        }
      }
    });

    // Tam Quan main entrance gate arch at (0, 40)
    const gateRoof = createVietnameseTempleRoof(9.5, 3.4, 2.8, roofMat, goldMat, woodMat);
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
    const pagoda = createPagodaTower(roofMat, wallMat, goldMat, woodMat);
    pagoda.position.set(-25, 0, -24);
    scene.add(pagoda);
    addBoxCollider(-25, -24, 5.8, 5.8);

    [
      [-3.5, 3.3, 40.6],
      [3.5, 3.3, 40.6],
    ].forEach(([lx, ly, lz]) => {
      const l = createLantern();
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
      scene.add(createDetailedBlossomTree(tp.x, tp.z, tp.type, tp.scale));
      addBoxCollider(tp.x, tp.z, 0.85, 0.85);
    });

    // Build Temple Halls (both standard halls and the Grand Raised Main Hall inspired by Images 1 & 2)
    const roomMarkers = [];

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

        // Side Walls with large lattice windows
        [-1, 1].forEach((side) => {
          const wx = side * (W / 2 - wallT / 2);
          const sideWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, D), crimsonWoodMat);
          sideWall.position.set(wx, platformH + H / 2, 0);
          sideWall.castShadow = true;
          sideWall.receiveShadow = true;
          hallGroup.add(sideWall);
          addBoxCollider(room.x + wx, room.z, wallT, D);

          [-D * 0.25, D * 0.25].forEach((wz) => {
            const win = createTempleWindow(2.4, 2.0, crimsonWoodMat, true);
            win.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
            win.position.set(wx + side * 0.24, platformH + 2.6, wz);
            hallGroup.add(win);
          });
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
            const fWin = createTempleWindow(Math.min(2.2, outerWallW - 0.6), 2.1, crimsonWoodMat, false);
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
        hallGroup.add(centerBuddha);

        [-2.35, 2.35].forEach((bx) => {
          const sideBuddha = createBuddhaStatue(1.02);
          sideBuddha.position.set(bx, platformH + 1.3, altarZ - 0.1);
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
        hallGroup.add(guanyinStatue);

        const hongHaiNhi = createHongHaiNhiStatue(0.95);
        hongHaiNhi.position.set(guanyinAltarX + 1.05, platformH + 1.18, guanyinAltarZ + 0.15);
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
        const burner = createIncenseBurner();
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

        const hLanternL = createLantern();
        hLanternL.position.set(-2.4, platformH + 3.4, D / 2 + 1.85);
        const hLanternR = createLantern();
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
          const sideWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, D), wallMat);
          sideWall.position.set(wx, H / 2 + 0.24, 0);
          sideWall.castShadow = true;
          sideWall.receiveShadow = true;
          hallGroup.add(sideWall);
          addBoxCollider(room.x + wx, room.z, wallT, D);

          [-D * 0.22, D * 0.22].forEach((wz) => {
            const win = createTempleWindow(2.0, 1.55, woodMat, true);
            win.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
            win.position.set(wx + side * 0.22, 2.35, wz);
            hallGroup.add(win);
          });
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
            const fWin = createTempleWindow(Math.min(2.1, sideFrontW - 0.8), 1.55, woodMat, true);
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
        roof.position.set(0, H + 0.24, 0.55);
        hallGroup.add(roof);

        const hallLight = new THREE.PointLight(0xffb74d, 1.4, Math.max(W, D) * 1.4);
        hallLight.position.set(0, H - 0.7, -0.5);
        hallGroup.add(hallLight);

        const hLanternL = createLantern();
        hLanternL.position.set(-doorWidth / 2 + 0.5, 3.05, D / 2 + 1.1);
        const hLanternR = createLantern();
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
          hallGroup.add(guanyin);

          const hhn = createHongHaiNhiStatue(0.85);
          hhn.position.set(0.9, 0.24 + 1.15, altarZ + 0.12);
          hhn.rotation.y = -0.5;
          hallGroup.add(hhn);
        } else {
          const statue = createBuddhaStatue(0.95);
          statue.position.set(0, 0.24 + 1.15, altarZ - 0.1);
          hallGroup.add(statue);
        }

        const burnerZ = altarZ + 1.45;
        const burner = createIncenseBurner();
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

    const { root: player, bodyPivot, headPivot, handsGroup } = createPlayerCharacter(avatarStyle);
    player.position.copy(playerPosRef.current);
    scene.add(player);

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

    let lastTouchX = null;
    let lastTouchY = null;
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

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    };
    const handleTouchMove = (e) => {
      if (e.touches.length === 1 && lastTouchX !== null) {
        const tx = e.touches[0].clientX;
        const ty = e.touches[0].clientY;
        const dx = tx - lastTouchX;
        const dy = ty - lastTouchY;
        lookYawRef.current -= dx * 0.0055;
        lookPitchRef.current = THREE.MathUtils.clamp(
          lookPitchRef.current - dy * 0.004,
          -0.25,
          0.72
        );
        lastTouchX = tx;
        lastTouchY = ty;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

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
      if (mag > 0.05 && gameplayActiveRef.current) {
        const sNorm = strafe / Math.max(mag, 1);
        const fNorm = forward / Math.max(mag, 1);

        const yaw = lookYawRef.current;
        const fwdX = -Math.sin(yaw);
        const fwdZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const moveX = fwdX * fNorm + rightX * sNorm;
        const moveZ = fwdZ * fNorm + rightZ * sNorm;

        const steps = 2;
        for (let s = 0; s < steps; s++) {
          playerPosRef.current.x = THREE.MathUtils.clamp(
            playerPosRef.current.x + (moveX * speed * dt) / steps,
            -34.2,
            34.2
          );
          playerPosRef.current.z = THREE.MathUtils.clamp(
            playerPosRef.current.z + (moveZ * speed * dt) / steps,
            -40.8,
            43.5
          );
          for (let c = 0; c < colliders.length; c++) {
            resolveCircleAABB(playerPosRef.current, playerRadius, colliders[c]);
          }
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
        const isDone = completedRooms.includes(room.id);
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
      const walkBob =
        mag > 0.05 && playerJumpYRef.current === 0
          ? Math.abs(Math.sin(elapsed * (isSprinting ? 14 : 10))) * 0.07
          : 0;
      player.position.set(
        playerPosRef.current.x,
        floorY + playerJumpYRef.current + walkBob,
        playerPosRef.current.z
      );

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

      lanterns.forEach((l, i) => {
        l.rotation.z = Math.sin(elapsed * 2 + i) * 0.06;
      });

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
        onNearRoomChange(closestPraySpot ? closestPraySpot.room : null);
      }

      const nextInsideId = insideHall ? insideHall.room.id : null;
      if (nextInsideId !== insideRoomRef.current) {
        insideRoomRef.current = nextInsideId;
        if (onInsideRoomChange) onInsideRoomChange(insideHall ? insideHall.room : null);
      }

      if (closestPraySpot) {
        const dx = closestPraySpot.shrineCenter.x - playerPosRef.current.x;
        const dz = closestPraySpot.shrineCenter.z - playerPosRef.current.z;
        player.rotation.y = Math.atan2(-dx, -dz);
      } else {
        player.rotation.y = lookYawRef.current;
      }

      // Player forward bowing when praying
      if (prayAnimTimerRef.current > 0) {
        prayAnimTimerRef.current = Math.max(0, prayAnimTimerRef.current - dt);
        handsGroup.visible = true;
        const totalDur = 2.7;
        const progress = (totalDur - prayAnimTimerRef.current) / totalDur;
        const bowWave = Math.abs(Math.sin(progress * Math.PI * 3));
        bodyPivot.rotation.x = -bowWave * 0.42;
        headPivot.rotation.x = -bowWave * 0.22;
      } else {
        handsGroup.visible = false;
        bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, 0, 0.2);
        headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, 0, 0.2);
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

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointerdown', requestLockIfNeeded);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [rooms, completedRooms, avatarStyle, moveVecRef, onNearRoomChange, onInsideRoomChange]);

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

  return <div ref={containerRef} className="w-full h-full pointer-events-none" />;
}
