import { SceneState } from '../types'
import { Vector3, Euler } from 'three'

export interface SceneData {
  version: string
  objects: any[]
  camera: {
    position: [number, number, number]
    target: [number, number, number]
    fov: number
    near: number
    far: number
  }
}

export const exportScene = (sceneState: SceneState): string => {
  const sceneData: SceneData = {
    version: '1.0.0',
    objects: Object.values(sceneState.objects).map(obj => ({
      id: obj.id,
      name: obj.name,
      type: obj.type,
      position: [obj.position.x, obj.position.y, obj.position.z],
      rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
      scale: [obj.scale.x, obj.scale.y, obj.scale.z],
      visible: obj.visible,
      // Material will be recreated with default properties on import
    })),
    camera: {
      position: [sceneState.camera.position.x, sceneState.camera.position.y, sceneState.camera.position.z],
      target: [sceneState.camera.target.x, sceneState.camera.target.y, sceneState.camera.target.z],
      fov: sceneState.camera.fov,
      near: sceneState.camera.near,
      far: sceneState.camera.far,
    }
  }

  return JSON.stringify(sceneData, null, 2)
}

export const importScene = (jsonData: string) => {
  try {
    const sceneData: SceneData = JSON.parse(jsonData)
    
    // Validate version compatibility
    if (sceneData.version !== '1.0.0') {
      throw new Error('Unsupported file version')
    }

    const objects: any = {}
    
    sceneData.objects.forEach(objData => {
      objects[objData.id] = {
        id: objData.id,
        name: objData.name,
        type: objData.type,
        position: new Vector3(...objData.position),
        rotation: new Euler(...objData.rotation),
        scale: new Vector3(...objData.scale),
        visible: objData.visible,
        selected: false,
        parent: undefined,
        children: []
      }
    })

    const camera = {
      position: new Vector3(...sceneData.camera.position),
      target: new Vector3(...sceneData.camera.target),
      fov: sceneData.camera.fov,
      near: sceneData.camera.near,
      far: sceneData.camera.far,
    }

    return { objects, camera }
  } catch (error) {
    console.error('Failed to import scene:', error)
    throw new Error('Invalid scene file format')
  }
}

export const downloadFile = (content: string, filename: string) => {
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export const uploadFile = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json,.blend-lite'
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) {
        reject(new Error('No file selected'))
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        resolve(content)
      }
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsText(file)
    }

    input.click()
  })
}