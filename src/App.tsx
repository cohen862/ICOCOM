/**
 * 메인 App 컴포넌트
 * 애플리케이션의 최상위 컴포넌트로 라우팅과 전역 상태를 관리
 */

import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout, { useLayout } from './components/common/Layout'
import MainDashboard from './components/pages/MainDashboard'
import HomePage from './pages/HomePage'
import ICORankingPage from './pages/ICORankingPage'
import CoinDetailPage from './pages/CoinDetailPage'
import SearchPage from './pages/SearchPage'

/**
 * App 컴포넌트
 * 라우팅 시스템과 전역 레이아웃을 관리
 */
const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

/**
 * Router 내부에서 실행되는 컴포넌트
 */
const AppContent: React.FC = () => {
  const {
    isAuthenticated, userName, userAvatar, notificationCount,
    handleSearchChange, handleMenuClick, handleFooterLinkClick
  } = useLayout()

  return (
    <Layout
      isAuthenticated={isAuthenticated}
      userName={userName}
      userAvatar={userAvatar}
      notificationCount={notificationCount}
      onSearchChange={handleSearchChange}
      onMenuClick={handleMenuClick}
      onFooterLinkClick={handleFooterLinkClick}
    >
                        <Routes>
                    <Route path="/" element={<MainDashboard />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/ranking" element={<ICORankingPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/coin/:id" element={<CoinDetailPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
    </Layout>
  )
}

export default App
