import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Hero3DScene = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 7.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for gentle interaction
    const group = new THREE.Group();
    scene.add(group);

    // 1. Pure Frosted Monochrome Glass Torus Knot
    const geometry = new THREE.TorusKnotGeometry(1.2, 0.38, 120, 24);
    
    // Luxurious pure monochrome glass material with high clearcoat reflection
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111111, // Deep obsidian black
      roughness: 0.1,
      metalness: 0.2,
      transparent: true,
      opacity: 0.65,
      transmission: 0.88, // Clear glass transmission
      ior: 1.5,
      thickness: 1.4,
      specularIntensity: 1.5,
      specularColor: 0xffffff, // Pure white specular highlight
    });
    const torusMesh = new THREE.Mesh(geometry, glassMaterial);
    group.add(torusMesh);

    // Delicate pure white wireframe overlay for precision engineering feel
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireframeMesh = new THREE.Mesh(geometry, wireframeMaterial);
    wireframeMesh.scale.set(1.002, 1.002, 1.002);
    group.add(wireframeMesh);

    // 2. Pure Monochrome Starlight Particle Swarm (White, Platinum, Silver)
    const particleCount = 150;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const monoPalette = [
      new THREE.Color(0xffffff), // Pure White
      new THREE.Color(0xd4d4d4), // Platinum
      new THREE.Color(0x999999), // Silver
      new THREE.Color(0x666666), // Deep Slate
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const color = monoPalette[Math.floor(Math.random() * monoPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particleSystem);

    // 3. Studio Lighting: Pure White Neutral Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLightWhite1 = new THREE.PointLight(0xffffff, 4.0, 20);
    pointLightWhite1.position.set(4, 3, 3);
    scene.add(pointLightWhite1);

    const pointLightWhite2 = new THREE.PointLight(0xcccccc, 3.0, 20);
    pointLightWhite2.position.set(-4, -3, 2);
    scene.add(pointLightWhite2);

    // Mouse Interaction
    let targetX = 0;
    let targetY = 0;
    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;

    const handlePointerMove = (e) => {
      targetX = (e.clientX - windowHalfX) * 0.00045;
      targetY = (e.clientY - windowHalfY) * 0.00045;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Continuous, silky organic rotation
        torusMesh.rotation.x = elapsedTime * 0.12;
        torusMesh.rotation.y = elapsedTime * 0.15;

        wireframeMesh.rotation.x = elapsedTime * 0.12;
        wireframeMesh.rotation.y = elapsedTime * 0.15;

        particleSystem.rotation.y = elapsedTime * 0.04;
        particleSystem.rotation.x = elapsedTime * 0.02;

        // Smooth cursor parallax lerp
        group.rotation.y += (targetX - group.rotation.y) * 0.04;
        group.rotation.x += (targetY - group.rotation.x) * 0.04;

        // Gentle breathing float
        group.position.y = Math.sin(elapsedTime * 0.7) * 0.1;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      // Clean up Three.js memory
      geometry.dispose();
      particleGeometry.dispose();
      glassMaterial.dispose();
      wireframeMaterial.dispose();
      particleMaterial.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
};

export default Hero3DScene;
