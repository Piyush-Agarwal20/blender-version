import React from 'react'
import { TransformControls as DreiTransformControls } from '@react-three/drei'
import { useSceneStore } from '../stores/sceneStore'

export const TransformControls: React.FC = () => {
  const { selectedObjects, objects, transformTool, updateObject } = useSceneStore()
  
  const activeObject = selectedObjects[0]
  const selectedObject = activeObject ? objects[activeObject] : null
  
  if (!selectedObject || !selectedObject.object3D) {
    return null
  }

  const handleObjectChange = () => {
    if (!selectedObject?.object3D) return
    
    const obj3D = selectedObject.object3D
    updateObject(activeObject, {
      position: obj3D.position.clone(),
      rotation: obj3D.rotation.clone(),
      scale: obj3D.scale.clone(),
    })
  }

  return (
    <DreiTransformControls
      object={selectedObject.object3D}
      mode={transformTool.mode === 'select' ? 'translate' : transformTool.mode}
      space={transformTool.space}
      onObjectChange={handleObjectChange}
      showX={true}
      showY={true}
      showZ={true}
      size={1}
      enabled={transformTool.mode !== 'select'}
    />
  )
}