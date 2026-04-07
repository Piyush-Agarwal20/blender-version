import React from 'react'
import { Card, Space, Slider, ColorPicker, Typography, InputNumber } from 'antd'
import { useSceneStore } from '../stores/sceneStore'
import { MeshObject } from '../types'
import { MeshStandardMaterial, Color } from 'three'

const { Text } = Typography

export const MaterialEditor: React.FC = () => {
  const { selectedObjects, objects, updateObject } = useSceneStore()
  
  if (selectedObjects.length === 0) {
    return (
      <Card
        title="Material Editor"
        size="small"
        style={{ background: '#262626', border: 'none', borderTop: '1px solid #333' }}
        headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
        bodyStyle={{ padding: '12px', background: '#262626' }}
      >
        <div style={{ color: '#999', textAlign: 'center' }}>
          Select an object to edit materials
        </div>
      </Card>
    )
  }

  const selectedObject = objects[selectedObjects[0]] as MeshObject
  if (!selectedObject || selectedObject.type !== 'mesh') {
    return null
  }

  const material = selectedObject.material as MeshStandardMaterial
  
  const updateMaterial = (property: string, value: any) => {
    const newMaterial = material.clone()
    
    if (property === 'color') {
      newMaterial.color = new Color(value)
    } else if (property === 'roughness') {
      newMaterial.roughness = value
    } else if (property === 'metalness') {
      newMaterial.metalness = value
    } else if (property === 'opacity') {
      newMaterial.opacity = value
      newMaterial.transparent = value < 1
    }
    
    updateObject(selectedObject.id, { material: newMaterial })
  }

  const colorHex = `#${material.color.getHexString()}`

  return (
    <Card
      title="Material Editor"
      size="small"
      style={{ background: '#262626', border: 'none', borderTop: '1px solid #333' }}
      headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
      bodyStyle={{ padding: '12px', background: '#262626' }}
    >
      <Space direction="vertical" style={{ width: '100%' }}>
        <div>
          <Text style={{ color: '#fff', display: 'block', marginBottom: 8 }}>Base Color</Text>
          <ColorPicker
            value={colorHex}
            onChange={(color) => updateMaterial('color', color.toHexString())}
            showText
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <Text style={{ color: '#fff', display: 'block', marginBottom: 8 }}>Roughness</Text>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={material.roughness}
              onChange={(value) => updateMaterial('roughness', value)}
              style={{ flex: 1 }}
            />
            <InputNumber
              min={0}
              max={1}
              step={0.01}
              value={material.roughness}
              onChange={(value) => updateMaterial('roughness', value)}
              size="small"
              style={{ width: 60 }}
            />
          </div>
        </div>

        <div>
          <Text style={{ color: '#fff', display: 'block', marginBottom: 8 }}>Metalness</Text>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={material.metalness}
              onChange={(value) => updateMaterial('metalness', value)}
              style={{ flex: 1 }}
            />
            <InputNumber
              min={0}
              max={1}
              step={0.01}
              value={material.metalness}
              onChange={(value) => updateMaterial('metalness', value)}
              size="small"
              style={{ width: 60 }}
            />
          </div>
        </div>

        <div>
          <Text style={{ color: '#fff', display: 'block', marginBottom: 8 }}>Opacity</Text>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={material.opacity}
              onChange={(value) => updateMaterial('opacity', value)}
              style={{ flex: 1 }}
            />
            <InputNumber
              min={0}
              max={1}
              step={0.01}
              value={material.opacity}
              onChange={(value) => updateMaterial('opacity', value)}
              size="small"
              style={{ width: 60 }}
            />
          </div>
        </div>
      </Space>
    </Card>
  )
}