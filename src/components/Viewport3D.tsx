import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Box } from '@react-three/drei'
import { useSceneStore } from '../stores/sceneStore'
import { useUIStore } from '../stores/uiStore'
import { SceneObjects } from './SceneObjects'
import { Color } from 'three'

export const Viewport3D: React.FC = () => {
  const { showGrid, showWireframe } = useUIStore()
  const { camera } = useSceneStore()

  return (
    <div style={{ width: '100%', height: '100%', background: '#2d2d2d' }}>
      <Canvas
        camera={{
          position: [camera.position.x, camera.position.y, camera.position.z],
          fov: camera.fov,
          near: camera.near,
          far: camera.far,
        }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor(new Color(0x2d2d2d))
        }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.1}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        <directionalLight position={[-10, -10, -5]} intensity={0.4} />
        <pointLight position={[0, 10, 0]} intensity={0.5} />
        <hemisphereLight args={[0xffffff, 0x444444, 0.6]} />

        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          target={[camera.target.x, camera.target.y, camera.target.z]}
        />

        {/* Grid */}
        {showGrid && (
          <Grid
            args={[50, 50]}
            cellSize={1}
            cellThickness={0.5}
            cellColor="#555555"
            sectionSize={10}
            sectionThickness={1}
            sectionColor="#777777"
            fadeDistance={100}
            fadeStrength={1}
            infiniteGrid
          />
        )}

        {/* Default cube for demonstration */}
        <Box position={[0, 1, 0]} args={[2, 2, 2]}>
          <meshStandardMaterial 
            color="#888888" 
            wireframe={showWireframe}
            roughness={0.7}
            metalness={0.1}
          />
        </Box>

        {/* Scene Objects */}
        <SceneObjects />
      </Canvas>
    </div>
  )
}