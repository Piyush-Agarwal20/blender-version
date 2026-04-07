import {
  BoxGeometry,
  SphereGeometry,
  PlaneGeometry,
  CylinderGeometry,
  ConeGeometry,
  MeshStandardMaterial,
  Vector3,
  Euler,
  BufferGeometry,
} from 'three'
import { PrimitiveType, MeshObject } from '../types'

export function generateId(): string {
  return `obj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function createPrimitiveGeometry(type: PrimitiveType): BufferGeometry {
  switch (type) {
    case 'cube':
      return new BoxGeometry(2, 2, 2)
    case 'sphere':
      return new SphereGeometry(1, 32, 16)
    case 'plane':
      return new PlaneGeometry(2, 2)
    case 'cylinder':
      return new CylinderGeometry(1, 1, 2, 32)
    case 'cone':
      return new ConeGeometry(1, 2, 32)
    default:
      return new BoxGeometry(2, 2, 2)
  }
}

export function createPrimitiveMesh(type: PrimitiveType, name?: string): MeshObject {
  const id = generateId()
  const geometry = createPrimitiveGeometry(type)
  const material = new MeshStandardMaterial({ 
    color: 0x888888,
    roughness: 0.7,
    metalness: 0.1
  })

  return {
    id,
    name: name || `${type.charAt(0).toUpperCase() + type.slice(1)}`,
    type: 'mesh',
    position: new Vector3(0, 0, 0),
    rotation: new Euler(0, 0, 0),
    scale: new Vector3(1, 1, 1),
    visible: true,
    selected: false,
    geometry,
    material,
    parent: undefined,
    children: [],
  }
}

export function disposeMeshObject(mesh: MeshObject): void {
  mesh.geometry.dispose()
  if (Array.isArray(mesh.material)) {
    mesh.material.forEach((material) => material.dispose())
  } else {
    mesh.material.dispose()
  }
}