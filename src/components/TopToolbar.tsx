import React from 'react'
import { Button, Space, Tooltip, Dropdown, MenuProps } from 'antd'
import {
  PlusOutlined,
  SaveOutlined,
  FolderOpenOutlined,
  UndoOutlined,
  RedoOutlined,
  SettingOutlined,
  FileOutlined,
} from '@ant-design/icons'
import { useSceneStore } from '../stores/sceneStore'
import { useFileStore } from '../stores/fileStore'
import { createPrimitiveMesh } from '../utils/primitives'

export const TopToolbar: React.FC = () => {
  const { addObject } = useSceneStore()
  const { saveScene, loadScene, newScene, exportSceneAs, currentFileName } = useFileStore()

  const addPrimitiveItems: MenuProps['items'] = [
    {
      key: 'cube',
      label: 'Cube',
      onClick: () => addObject(createPrimitiveMesh('cube')),
    },
    {
      key: 'sphere',
      label: 'Sphere',
      onClick: () => addObject(createPrimitiveMesh('sphere')),
    },
    {
      key: 'plane',
      label: 'Plane',
      onClick: () => addObject(createPrimitiveMesh('plane')),
    },
    {
      key: 'cylinder',
      label: 'Cylinder',
      onClick: () => addObject(createPrimitiveMesh('cylinder')),
    },
    {
      key: 'cone',
      label: 'Cone',
      onClick: () => addObject(createPrimitiveMesh('cone')),
    },
  ]

  return (
    <div
      style={{
        height: 48,
        background: '#1f1f1f',
        borderBottom: '1px solid #333',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '16px',
      }}
    >
      {/* File Operations */}
      <Space>
        <Tooltip title="New Scene">
          <Button icon={<FileOutlined />} type="text" onClick={newScene} />
        </Tooltip>
        <Tooltip title="Open">
          <Button icon={<FolderOpenOutlined />} type="text" onClick={loadScene} />
        </Tooltip>
        <Tooltip title="Save">
          <Button icon={<SaveOutlined />} type="text" onClick={saveScene} />
        </Tooltip>
        <Dropdown
          menu={{
            items: [
              { key: 'export', label: 'Export As...', onClick: exportSceneAs },
            ]
          }}
          placement="bottomLeft"
        >
          <Button type="text">
            Export ▼
          </Button>
        </Dropdown>
      </Space>

      <div style={{ width: 1, height: 24, background: '#333' }} />

      {/* Edit Operations */}
      <Space>
        <Tooltip title="Undo">
          <Button icon={<UndoOutlined />} type="text" />
        </Tooltip>
        <Tooltip title="Redo">
          <Button icon={<RedoOutlined />} type="text" />
        </Tooltip>
      </Space>

      <div style={{ width: 1, height: 24, background: '#333' }} />

      {/* Add Primitives */}
      <Dropdown menu={{ items: addPrimitiveItems }} placement="bottomLeft">
        <Button type="primary" icon={<PlusOutlined />}>
          Add
        </Button>
      </Dropdown>

      <div style={{ flex: 1, textAlign: 'center' }}>
        <span style={{ color: '#fff', fontSize: '14px' }}>
          {currentFileName ? currentFileName : 'Untitled Scene'} - Blender Lite
        </span>
      </div>

      {/* Settings */}
      <Tooltip title="Settings">
        <Button icon={<SettingOutlined />} type="text" />
      </Tooltip>
    </div>
  )
}