'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // 1. CONFIGURAÇÃO DA CENA & RENDERER BLINDADO
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(new THREE.Color('#09090b'), 1);

    // ==========================================
    // 2. SISTEMA DE NÓS (SERVIDORES MULTITENANT)
    // ==========================================
    const nodeCount = 140; // Quantidade ideal para manter 60 FPS com cálculo de linhas
    const maxConnectionDistance = 1.3;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities: THREE.Vector3[] = [];

    // Distribuição esférica e velocidades vetoriais
    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      nodePositions[i3] = (Math.random() - 0.5) * 12;
      nodePositions[i3 + 1] = (Math.random() - 0.5) * 8;
      nodePositions[i3 + 2] = (Math.random() - 0.5) * 6;

      nodeVelocities.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008
      ));
    }

    const nodesGeometry = new THREE.BufferGeometry();
    nodesGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    
    // Paleta Azul Tech e Laranja (Identidade V2)
    const nodesMaterial = new THREE.PointsMaterial({ 
      size: 0.045, 
      color: 0x38bdf8, // Sky Blue (Tech)
      transparent: true,
      opacity: 0.85
    });
    const nodesMesh = new THREE.Points(nodesGeometry, nodesMaterial);
    scene.add(nodesMesh);

    // Geometria dinâmica para as linhas de conexão (Conexões de Rede)
    const linesMaterial = new THREE.LineBasicMaterial({ 
      color: 0x1e293b, // Slate Deep
      transparent: true, 
      opacity: 0.45 
    });
    const linesGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(nodeCount * nodeCount * 3);
    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // ==========================================
    // 3. TENANT CORE CLUSTERS (ANÉIS DE PROCESSAMENTO)
    // ==========================================
    const createCluster = (colorHex: number, radius: number, pos: [number, number, number]) => {
      const group = new THREE.Group();
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.015, 8, 32),
        new THREE.MeshBasicMaterial({ color: colorHex, wireframe: true, transparent: true, opacity: 0.6 })
      );
      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.7, 0.015, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.3 })
      );
      ring2.rotation.x = Math.PI / 4;
      group.add(ring1, ring2);
      group.position.set(...pos);
      scene.add(group);
      return { group, ring1, ring2 };
    };

    // Clusters representando camadas da arquitetura
    const clusterBackend = createCluster(0xf97316, 1.1, [3.2, 1.2, -1.5]);  // Laranja Tech (Java/Spring)
    const clusterSaaS = createCluster(0x38bdf8, 0.85, [-3.4, -1.0, -1.0]); // Sky Blue (HelpDesk SaaS)
    const clusterWeb = createCluster(0xa855f7, 0.65, [0.8, -2.4, -0.5]);   // Roxo (React/Next.js)

    const clusters = [clusterBackend, clusterSaaS, clusterWeb];

    // ==========================================
    // 4. TELEMETRIA DO CURSOR (MOUSE TRACKING 3D)
    // ==========================================
    const mousePos3D = new THREE.Vector3(999, 999, 0); // Nasce fora da tela
    const raycaster = new THREE.Raycaster();
    const mouseNDS = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0); // Plano imaginário em Z=0

    const handleMouseMove = (event: MouseEvent) => {
      mouseNDS.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseNDS.y = -(event.clientY / window.innerHeight) * 2 + 1;
      
      raycaster.setFromCamera(mouseNDS, camera);
      raycaster.ray.intersectPlane(plane, mousePos3D);
    };
    window.addEventListener('mousemove', handleMouseMove);

    // ==========================================
    // 5. GAME LOOP BLINDADO (SEM NaN / HIGH PERFORMANCE)
    // ==========================================
    let fakeClock = 0;

    renderer.setAnimationLoop(() => {
      fakeClock += 0.01;

      // A) Rotação dos Clusters Multitenant
      clusters.forEach((c, index) => {
        c.group.position.y += Math.sin(fakeClock + index) * 0.003;
        c.ring1.rotation.y = fakeClock * 0.4 * (index % 2 === 0 ? 1 : -1);
        c.ring1.rotation.x = fakeClock * 0.2;
        c.ring2.rotation.z = fakeClock * 0.5;
        c.ring2.rotation.y = -fakeClock * 0.3;
      });

      // B) Atualização de Física dos Nós (Mesh Network)
      const positions = nodesGeometry.attributes.position.array as Float32Array;
      let lineIndex = 0;
      const linePosArray = linesGeometry.attributes.position.array as Float32Array;

      for (let i = 0; i < nodeCount; i++) {
        const i3 = i * 3;
        
        // Aplica velocidade contínua
        positions[i3] += nodeVelocities[i].x;
        positions[i3 + 1] += nodeVelocities[i].y;
        positions[i3 + 2] += nodeVelocities[i].z;

        // Rebate nas bordas da caixa espacial
        if (Math.abs(positions[i3]) > 6) nodeVelocities[i].x *= -1;
        if (Math.abs(positions[i3 + 1]) > 4) nodeVelocities[i].y *= -1;
        if (Math.abs(positions[i3 + 2]) > 3) nodeVelocities[i].z *= -1;

        // Atração magnética interativa para o cursor do mouse
        const dxMouse = mousePos3D.x - positions[i3];
        const dyMouse = mousePos3D.y - positions[i3 + 1];
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 2.0) {
          positions[i3] += dxMouse * 0.008;
          positions[i3 + 1] += dyMouse * 0.008;
        }

        // C) Conexões Topológicas (Gera linhas entre nós próximos)
        for (let j = i + 1; j < nodeCount; j++) {
          const j3 = j * 3;
          const dx = positions[i3] - positions[j3];
          const dy = positions[i3 + 1] - positions[j3 + 1];
          const dz = positions[i3 + 2] - positions[j3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxConnectionDistance) {
            linePosArray[lineIndex++] = positions[i3];
            linePosArray[lineIndex++] = positions[i3 + 1];
            linePosArray[lineIndex++] = positions[i3 + 2];
            linePosArray[lineIndex++] = positions[j3];
            linePosArray[lineIndex++] = positions[j3 + 1];
            linePosArray[lineIndex++] = positions[j3 + 2];
          }
        }
      }

      // Atualiza os buffers de renderização na GPU
      nodesGeometry.attributes.position.needsUpdate = true;
      linesGeometry.attributes.position.needsUpdate = true;
      linesGeometry.setDrawRange(0, lineIndex / 3);

      // Movimento suave da câmera acompanhando a cena
      camera.position.x += (mouseNDS.x * 0.5 - camera.position.x) * 0.05;
      camera.position.y += (-mouseNDS.y * 0.5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    });

    // ==========================================
    // 6. RESIZE & CLEANUP DE MEMÓRIA (GARBAGE COLLECTION)
    // ==========================================
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.setAnimationLoop(null);

      // Descarte explícito de buffers da GPU
      nodesGeometry.dispose();
      nodesMaterial.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      clusters.forEach(c => {
        c.ring1.geometry.dispose();
        c.ring2.geometry.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-auto overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}