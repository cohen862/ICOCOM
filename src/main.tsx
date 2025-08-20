/**
 * 애플리케이션의 진입점 (Entry Point)
 * React 앱을 DOM에 마운트하는 역할
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// 개발 모드에서만 React StrictMode 활성화
// StrictMode는 개발 중 잠재적 문제를 감지하는 도구
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
