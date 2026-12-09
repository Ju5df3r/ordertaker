import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useColorScheme } from 'react-native';

let THREE: any;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

// Dynamic imports for web vs native
let Canvas: any, OrbitControls: any, useGLTF: any, useAnimations: any, Environment: any, ContactShadows: any, Float: any, Html: any;

if (Platform.OS === 'web') {
  try {
    const threeModule = require('three');
    THREE = threeModule;
    
    const fiberModule = require('@react-three/fiber');
    Canvas = fiberModule.Canvas;
    
    const dreiModule = require('@react-three/drei');
    OrbitControls = dreiModule.OrbitControls;
    useGLTF = dreiModule.useGLTF;
    useAnimations = dreiModule.useAnimations;
    Environment = dreiModule.Environment;
    ContactShadows = dreiModule.ContactShadows;
    Float = dreiModule.Float;
    Html = dreiModule.Html;
  } catch (error) {
    console.warn('3D libraries not available:', error);
  }
}

interface Coffee3DViewerProps {
  modelUrl: string;
  autoRotate?: boolean;
  enableZoom?: boolean;
  enablePan?: boolean;
  showHotspot?: boolean;
  onModelClick?: () => void;
}

function Model({ url, autoRotate, onClick }: { url: string; autoRotate: boolean; onClick?: () => void }) {
  if (!useGLTF || !THREE) {
    return null;
  }

  const group = useRef<any>(null);
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, group);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const action = Object.values(actions)[0] as any;
      if (action && typeof action.play === 'function') {
        action.play();
      }
    }
  }, [actions]);

  return (
    <group ref={group} dispose={null}>
      <primitive
        object={scene}
        scale={hovered ? 1.1 : 1}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      />
      {hovered && Html && (
        <Html position={[0, 2, 0]} center distanceFactor={8}>
          <div style={{ 
            background: 'rgba(0,0,0,0.7)', 
            color: 'white', 
            padding: '8px 16px', 
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            View Details
          </div>
        </Html>
      )}
    </group>
  );
}

export default function Coffee3DViewer({
  modelUrl,
  autoRotate = true,
  enableZoom = true,
  enablePan = false,
  showHotspot = true,
  onModelClick,
}: Coffee3DViewerProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  if (Platform.OS === 'web' && Canvas && OrbitControls && Environment && ContactShadows && Float) {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? '#1A1A1A' : '#FAFAFA' }]}>
        <Canvas
          shadows
          camera={{ position: [0, 2, 5], fov: 45 }}
          style={styles.canvas}
        >
          <color attach="background" args={[isDark ? '#2D2D2D' : '#F5F5F5']} />
          
          <Environment preset="city" />
          
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Float
            rotationIntensity={0.5}
            floatIntensity={0.5}
            speed={2}
            rotation={[0, Math.PI / 4, 0]}
          >
            <Model url={modelUrl} autoRotate={autoRotate} onClick={onModelClick} />
          </Float>
          
          <ContactShadows
            position={[0, -1, 0]}
            opacity={0.5}
            scale={10}
            blur={2}
            far={4}
          />
          
          <OrbitControls
            enableZoom={enableZoom}
            enablePan={enablePan}
            autoRotate={autoRotate}
            autoRotateSpeed={2}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            minDistance={3}
            maxDistance={10}
          />
        </Canvas>
        
        {showHotspot && (
          <View style={styles.hotspot}>
            <View style={styles.hotspotIcon} />
          </View>
        )}
      </View>
    );
  }

  // Fallback when 3D libraries are not available
  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#1A1A1A' : '#FAFAFA' }]}>
      <View style={styles.mobilePlaceholder}>
        <View style={styles.placeholderContent}>
          <View style={styles.cupPlaceholder}>
            <View style={styles.cupBody} />
            <View style={styles.cupHandle} />
            <View style={styles.cupRim} />
          </View>
          <View style={styles.steamContainer}>
            <View style={[styles.steam, styles.steam1]} />
            <View style={[styles.steam, styles.steam2]} />
            <View style={[styles.steam, styles.steam3]} />
          </View>
        </View>
        <View style={styles.tapToView}>
          <View style={styles.tapIndicator} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 300,
    borderRadius: 15,
    overflow: 'hidden',
  },
  canvas: {
    width: '100%',
    height: '100%',
  },
  hotspot: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -10 }, { translateY: -10 }],
  },
  hotspotIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(111, 78, 55, 0.8)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  mobilePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  placeholderContent: {
    alignItems: 'center',
  },
  cupPlaceholder: {
    width: 120,
    height: 140,
    position: 'relative',
  },
  cupBody: {
    position: 'absolute',
    bottom: 0,
    width: 100,
    height: 120,
    backgroundColor: '#6F4E37',
    borderRadius: 10,
  },
  cupHandle: {
    position: 'absolute',
    right: -20,
    top: 30,
    width: 30,
    height: 50,
    backgroundColor: '#6F4E37',
    borderRadius: 15,
    borderWidth: 8,
    borderColor: '#6F4E37',
  },
  cupRim: {
    position: 'absolute',
    top: 0,
    width: 110,
    height: 15,
    backgroundColor: '#5C402E',
    borderRadius: 8,
  },
  steamContainer: {
    position: 'absolute',
    top: -40,
    left: 20,
    flexDirection: 'row',
  },
  steam: {
    width: 8,
    height: 30,
    backgroundColor: 'rgba(200, 200, 200, 0.3)',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  steam1: {
    height: 25,
  },
  steam2: {
    height: 35,
  },
  steam3: {
    height: 20,
  },
  tapToView: {
    position: 'absolute',
    bottom: 20,
    alignItems: 'center',
  },
  tapIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(111, 78, 55, 0.3)',
    borderWidth: 2,
    borderColor: '#6F4E37',
  },
});
