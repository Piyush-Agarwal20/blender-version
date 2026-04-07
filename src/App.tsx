import React from 'react'
import { ConfigProvider, theme } from 'antd'
import { Layout } from './components/Layout'
import { useKeyboardControls } from './hooks/useKeyboard'
import './App.css'

const App: React.FC = () => {
  useKeyboardControls()

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#ff6b35',
          colorBgBase: '#1a1a1a',
          colorBgContainer: '#262626',
          colorBgElevated: '#2d2d2d',
          colorText: '#ffffff',
          colorTextSecondary: '#b3b3b3',
          colorBorder: '#434343',
          borderRadius: 4,
        },
      }}
    >
      <Layout />
    </ConfigProvider>
  )
}

export default App