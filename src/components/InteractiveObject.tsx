import React, { useRef, useEffect } from 'react'
import { Mesh, MeshStandardMaterial } from 'three'
import { useSceneStore } from '../stores/sceneStore'
import { MeshObject } from '../types'

interface InteractiveObjectProps {
  object: MeshObject
}

export const InteractiveObject: React.FC<InteractiveObjectProps> = ({ object }) => {
  const meshRef = useRef<Mesh>(null)
  const { selectedObjects, selectObject, updateObject } = useSceneStore()
  const isSelected = selectedObjects.includes(object.id)

  useEffect(() => {
    if (meshRef.current) {
      updateObject(object.id, { object3D: meshRef.current })
    }
  }, [object.id, updateObject])

  const handleClick = (event: any) => {
    event.stopPropagation()
    selectObject(object.id)
  }

  const handlePointerOver = (event: any) => {
    event.stopPropagation()
    if (meshRef.current && !isSelected) {
      const material = meshRef.current.material as MeshStandardMaterial
      if (material.clone) {
        meshRef.current.material = material.clone()
        const newMaterial = meshRef.current.material as MeshStandardMaterial
        if (newMaterial.emissive) {
          newMaterial.emissive.setHex(0x222222)
        }
      }
    }
  }

  const handlePointerOut = (event: any) => {
    event.stopPropagation()
    if (meshRef.current && !isSelected) {
      const material = meshRef.current.material as MeshStandardMaterial
      if (material.emissive) {
        material.emissive.setHex(0x000000)
      }
    }
  }

  return (
    <mesh
      ref={meshRef}
      position={[object.position.x, object.position.y, object.position.z]}
      rotation={[object.rotation.x, object.rotation.y, object.rotation.z]}
      scale={[object.scale.x, object.scale.y, object.scale.z]}
      visible={object.visible}
      geometry={object.geometry}
      material={object.material}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      userData={{ id: object.id, selected: isSelected }}
    >
      {/* Selection outline */}
      {isSelected && (
        <mesh geometry={object.geometry}>
          <meshBasicMaterial
            color="#ff6b35"
            wireframe={true}
            transparent={true}
            opacity={0.8}
            depthTest={false}
            depthWrite={false}
          />
        </mesh>
      )}
    </mesh>
  )
}