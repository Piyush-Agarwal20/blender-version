import React from 'react'
import { Card, Tree, Button, Space, Input, Tooltip } from 'antd'
import {
  EyeOutlined,
  EyeInvisibleOutlined,
  DeleteOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import { useSceneStore } from '../stores/sceneStore'
import type { TreeDataNode } from 'antd'

export const LeftPanel: React.FC = () => {
  const { objects, selectedObjects, selectObject, removeObject, updateObject } = useSceneStore()

  const treeData: TreeDataNode[] = Object.values(objects).map((obj) => ({
    title: (
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <span>{obj.name}</span>
        <Space size="small">
          <Tooltip title={obj.visible ? 'Hide' : 'Show'}>
            <Button
              size="small"
              type="text"
              icon={obj.visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                updateObject(obj.id, { visible: !obj.visible })
              }}
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Button
              size="small"
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                removeObject(obj.id)
              }}
            />
          </Tooltip>
        </Space>
      </div>
    ),
    key: obj.id,
    icon: getObjectIcon(obj.type),
  }))

  return (
    <div style={{ height: '100%', background: '#262626' }}>
      <Card
        title="Scene Outliner"
        size="small"
        style={{ height: '50%', background: '#262626', border: 'none' }}
        headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
        bodyStyle={{ padding: '8px', background: '#262626' }}
        extra={
          <Input
            placeholder="Search objects"
            prefix={<SearchOutlined />}
            size="small"
            style={{ width: 120 }}
          />
        }
      >
        <Tree
          treeData={treeData}
          selectedKeys={selectedObjects}
          onSelect={(keys) => {
            if (keys.length > 0) {
              selectObject(keys[0] as string)
            }
          }}
          style={{ background: '#262626', color: '#fff' }}
        />
      </Card>

      <div style={{ height: '50%', display: 'flex', flexDirection: 'column' }}>
        <Card
          title="Properties"
          size="small"
          style={{ flex: 1, background: '#262626', border: 'none', borderTop: '1px solid #333' }}
          headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
          bodyStyle={{ padding: '8px', background: '#262626' }}
        >
          {selectedObjects.length > 0 ? (
            <div style={{ color: '#fff' }}>
              <p>Object: {objects[selectedObjects[0]]?.name}</p>
              <p>Type: {objects[selectedObjects[0]]?.type}</p>
              {/* Add more property controls here */}
            </div>
          ) : (
            <div style={{ color: '#999', textAlign: 'center', marginTop: 20 }}>
              Select an object to edit properties
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

function getObjectIcon(type: string) {
  switch (type) {
    case 'mesh':
      return '🟦'
    case 'light':
      return '💡'
    case 'camera':
      return '📷'
    default:
      return '📦'
  }
}