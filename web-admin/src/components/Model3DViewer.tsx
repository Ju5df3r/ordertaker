import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, ZoomIn, ZoomOut, Maximize2, Minimize2, Layers3 } from 'lucide-react';

interface Model3DViewerProps {
  modelUrl?: string;
  imageUrl?: string;
  width?: string;
  height?: string;
  className?: string;
}

export default function Model3DViewer({ modelUrl, imageUrl, width = '100%', height = '400px', className = '' }: Model3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouseX, setLastMouseX] = useState(0);
  const [show3D, setShow3D] = useState(Boolean(modelUrl));

  // Auto-rotate animation
  useEffect(() => {
    if (!isDragging && show3D && isLoaded) {
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 0.5) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging, show3D, isLoaded]);

  // Load Three.js dynamically
  useEffect(() => {
    if (!show3D || !containerRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.onload = () => {
      setIsLoaded(true);
      initThreeJS();
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [show3D]);

  const initThreeJS = () => {
    if (!containerRef.current || !(window as any).THREE) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new (window as any).THREE.Scene();
    scene.background = new (window as any).THREE.Color(0xf5f5f4);

    // Camera
    const camera = new (window as any).THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new (window as any).THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new (window as any).THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new (window as any).THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Create a sample 3D object (coffee cup placeholder)
    const geometry = new (window as any).THREE.CylinderGeometry(1, 0.8, 2, 32);
    const material = new (window as any).THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const mesh = new (window as any).THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      mesh.rotation.y = (rotation * Math.PI) / 180;
      mesh.scale.set(scale, scale, scale);
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!show3D) return;
    setIsDragging(true);
    setLastMouseX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !show3D) return;
    const deltaX = e.clientX - lastMouseX;
    setRotation((prev) => (prev + deltaX * 0.5) % 360);
    setLastMouseX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.5));
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const toggleView = () => {
    setShow3D(!show3D);
  };

  return (
    <div
      className={`relative rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden ${className}`}
      style={{ width: isFullscreen ? '100vw' : width, height: isFullscreen ? '100vh' : height }}
    >
      {/* 3D View */}
      {show3D && (
        <div
          ref={containerRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          {!isLoaded && (
            <div className="flex h-full items-center justify-center text-stone-500">
              <div className="text-center">
                <RotateCw className="mx-auto h-8 w-8 animate-spin mb-2" />
                <p className="text-sm">Loading 3D viewer...</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2D Image View */}
      {!show3D && imageUrl && (
        <div className="w-full h-full flex items-center justify-center bg-white">
          <img
            src={imageUrl}
            alt="Product"
            className="max-w-full max-h-full object-contain"
            style={{ transform: `scale(${scale})` }}
          />
        </div>
      )}

      {!show3D && !imageUrl && (
        <div className="flex h-full items-center justify-center text-stone-400">
          <div className="text-center">
            <div className="h-16 w-16 mx-auto mb-2 rounded-full bg-stone-200 flex items-center justify-center">
              <span className="text-2xl">📦</span>
            </div>
            <p className="text-sm">No image available</p>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-stone-200">
        {modelUrl && (
          <button
            type="button"
            onClick={toggleView}
            className="rounded-full p-2 hover:bg-stone-100 transition"
            title={show3D ? 'Switch to 2D' : 'Switch to 3D'}
          >
            <Layers3 className="h-4 w-4 text-stone-600" />
          </button>
        )}
        <button
          type="button"
          onClick={handleZoomOut}
          className="rounded-full p-2 hover:bg-stone-100 transition"
          title="Zoom out"
        >
          <ZoomOut className="h-4 w-4 text-stone-600" />
        </button>
        <span className="text-xs font-medium text-stone-600 w-12 text-center">{Math.round(scale * 100)}%</span>
        <button
          type="button"
          onClick={handleZoomIn}
          className="rounded-full p-2 hover:bg-stone-100 transition"
          title="Zoom in"
        >
          <ZoomIn className="h-4 w-4 text-stone-600" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="rounded-full p-2 hover:bg-stone-100 transition"
          title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4 text-stone-600" /> : <Maximize2 className="h-4 w-4 text-stone-600" />}
        </button>
      </div>

      {/* Rotation indicator */}
      {show3D && isLoaded && (
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-lg border border-stone-200">
          <div className="flex items-center gap-2">
            <RotateCw className="h-3 w-3 text-stone-600" />
            <span className="text-xs font-medium text-stone-600">{Math.round(rotation)}°</span>
          </div>
        </div>
      )}

      {/* View toggle badge */}
      {modelUrl && (
        <div className="absolute top-4 left-4 bg-amber-100 rounded-full px-3 py-1.5 shadow-lg border border-amber-200">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            {show3D ? '3D View' : '2D View'}
          </span>
        </div>
      )}
    </div>
  );
}
