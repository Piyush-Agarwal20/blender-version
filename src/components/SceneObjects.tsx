import React from 'react'
import { useSceneStore } from '../stores/sceneStore'
import { InteractiveObject } from './InteractiveObject'
import { TransformControls } from './TransformControls'
import { MeshObject } from '../types'

export const SceneObjects: React.FC = () => {
  const { objects, clearSelection } = useSceneStore()

  const handleSceneClick = () => {
    clearSelection()
  }

  return (
    <group onClick={handleSceneClick}>
      {Object.values(objects).map((obj) => {
        if (obj.type === 'mesh') {
          const meshObj = obj as MeshObject
          return <InteractiveObject key={obj.id} object={meshObj} />
        }
        return null
      })}
      
      <TransformControls />
    </group>
  )
}