import React, { useEffect, useRef, createElement } from 'react';
import * as THREE from 'three';
interface ThreeBackgroundProps {
  section: number;
}
export function ThreeBackground({ section }: ThreeBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const requestRef = useRef<number>(0);
  useEffect(() => {
    if (!mountRef.current) return;
    // Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.001);
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 500;
    cameraRef.current = camera;
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;
    // Particles
    const geometry = new THREE.BufferGeometry();
    const particlesCount = 3000;
    const posArray = new Float32Array(particlesCount * 3);
    const colorsArray = new Float32Array(particlesCount * 3);
    const color1 = new THREE.Color(0x1a365d); // Deep blue
    const color2 = new THREE.Color(0x000000); // Black roses theme
    const color3 = new THREE.Color(0x3b82f6); // Bright blue roses theme
    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 2000;
      posArray[i + 1] = (Math.random() - 0.5) * 2000;
      posArray[i + 2] = (Math.random() - 0.5) * 2000;
      const mixedColor = color1.
      clone().
      lerp(Math.random() > 0.5 ? color2 : color3, Math.random());
      colorsArray[i] = mixedColor.r;
      colorsArray[i + 1] = mixedColor.g;
      colorsArray[i + 2] = mixedColor.b;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));
    // Create a circular texture for particles
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const context = canvas.getContext('2d');
    if (context) {
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 32, 32);
    }
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.PointsMaterial({
      size: 4,
      vertexColors: true,
      map: texture,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particlesRef.current = particles;
    // Animation Loop
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;
    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - windowHalfX) * 0.5;
      mouseY = (event.clientY - windowHalfY) * 0.5;
    };
    document.addEventListener('mousemove', onDocumentMouseMove);
    const animate = () => {
      targetX = mouseX * 0.001;
      targetY = mouseY * 0.001;
      if (particlesRef.current) {
        particlesRef.current.rotation.y += 0.001;
        particlesRef.current.rotation.x += 0.0005;
        // Parallax effect based on mouse
        particlesRef.current.rotation.y +=
        0.05 * (targetX - particlesRef.current.rotation.y);
        particlesRef.current.rotation.x +=
        0.05 * (targetY - particlesRef.current.rotation.x);
      }
      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    };
    animate();
    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      cancelAnimationFrame(requestRef.current);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);
  // Update particles based on section
  useEffect(() => {
    if (!particlesRef.current) return;
    // Example: change speed or color based on section
    // For now, we just let it be a beautiful starfield
    const material = particlesRef.current.material as THREE.PointsMaterial;
    if (section === 12) {
      // Finale
      material.color.setHex(0xffffff);
      material.size = 6;
    } else if (section === 1) {
      // Reveal
      material.color.setHex(0xaaaaaa);
    } else {
      material.color.setHex(0xffffff);
      material.size = 4;
    }
  }, [section]);
  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
        'radial-gradient(circle at center, #0a0f1e 0%, #000000 100%)'
      }} />);


}