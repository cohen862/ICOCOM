/**
 * 메인 App 컴포넌트
 * 애플리케이션의 최상위 컴포넌트로 라우팅과 전역 상태를 관리
 */

import React from 'react'
import { ConfigProvider } from 'antd'
import koKR from 'antd/locale/ko_KR'

// 임시 컴포넌트 (실제 컴포넌트 개발 전까지 사용)
const TemporaryHomePage: React.FC = () => {
  const headerStyle = {
    backgroundColor: 'white',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    borderBottom: '1px solid #e5e7eb',
    padding: '1rem 0'
  }

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem'
  }

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1a365d',
    margin: 0,
    display: 'inline-block'
  }

  const subtitleStyle = {
    marginLeft: '1rem',
    fontSize: '0.9rem',
    color: '#6b7280'
  }

  const mainStyle = {
    padding: '3rem 0',
    textAlign: 'center' as const
  }

  const heroTitleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1.5rem'
  }

  const heroDescStyle = {
    fontSize: '1.25rem',
    color: '#6b7280',
    maxWidth: '800px',
    margin: '0 auto 3rem',
    lineHeight: 1.6
  }

  const cardContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  }

  const statusStyle = {
    backgroundColor: '#dbeafe',
    border: '1px solid #93c5fd',
    borderRadius: '0.5rem',
    padding: '1.5rem',
    margin: '2rem auto',
    maxWidth: '800px'
  }

  const footerStyle = {
    backgroundColor: '#1f2937',
    color: 'white',
    padding: '2rem 0',
    marginTop: '4rem',
    textAlign: 'center' as const
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* 임시 헤더 */}
      <header style={headerStyle}>
        <div style={containerStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <h1 style={titleStyle}>ICOCOM</h1>
              <span style={subtitleStyle}>ICO 종합 정보 플랫폼</span>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main style={containerStyle}>
        <div style={mainStyle}>
          <h2 style={heroTitleStyle}>
            신뢰할 수 있는 ICO 정보 플랫폼
          </h2>
          <p style={heroDescStyle}>
            실시간 가격 데이터와 트렌딩 정보를 통해 투자자들이 쉽게 ICO 프로젝트를 
            비교·분석할 수 있는 환경을 제공합니다.
          </p>

          {/* 기능 카드들 */}
          <div style={cardContainerStyle}>
            <div className="card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                📊 실시간 데이터
              </h3>
              <p style={{ color: '#6b7280' }}>
                실시간 토큰 가격, 24시간 변동률, 거래량 데이터를 제공합니다.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                📈 트렌딩 분석
              </h3>
              <p style={{ color: '#6b7280' }}>
                인기 ICO 프로젝트와 상승률 기준 정렬로 트렌드를 파악하세요.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                🔍 스마트 검색
              </h3>
              <p style={{ color: '#6b7280' }}>
                프로젝트명, 카테고리별 필터링으로 원하는 ICO를 쉽게 찾으세요.
              </p>
            </div>
          </div>

          {/* 개발 상태 알림 */}
          <div style={statusStyle}>
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e40af', marginBottom: '0.5rem' }}>
              🚧 개발 진행 중
            </h4>
            <p style={{ color: '#1e40af', margin: 0 }}>
              현재 프로젝트 기반 환경이 성공적으로 구축되었습니다. 
              ICO 데이터 연동과 실시간 기능을 순차적으로 개발 중입니다.
            </p>
          </div>
        </div>
      </main>

      {/* 임시 푸터 */}
      <footer style={footerStyle}>
        <div style={containerStyle}>
          <p style={{ color: '#9ca3af', margin: 0 }}>
            © 2025 ICOCOM. ICO 종합 정보 플랫폼 - 개발 중
          </p>
        </div>
      </footer>
    </div>
  )
}

/**
 * 메인 App 컴포넌트
 * Ant Design의 ConfigProvider로 전역 설정을 적용
 */
const App: React.FC = () => {
  return (
    <ConfigProvider
      locale={koKR}  // 한국어 로케일 설정
      theme={{
        token: {
          // Ant Design 커스텀 테마 토큰
          colorPrimary: '#1a365d',    // 프라이머리 컬러
          borderRadius: 8,            // 기본 보더 반지름
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        },
      }}
    >
      {/* 현재는 임시 홈페이지 컴포넌트만 렌더링 */}
      {/* 추후 React Router로 교체 예정 */}
      <TemporaryHomePage />
    </ConfigProvider>
  )
}

export default App
