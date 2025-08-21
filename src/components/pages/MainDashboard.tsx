/**
 * MainDashboard 컴포넌트
 * 업로드된 이미지의 전체 레이아웃을 구현하는 메인 대시보드
 * 2열 구조: 랭킹 테이블 + 실시간 뉴스 링크 (사이드바는 Layout에서 관리)
 */

import React from 'react'
import { Row, Col } from 'antd'
import TickerHeader from '../common/TickerHeader'
import ICORankingTable from '../ico/ICORankingTable'
import NewsPanel from '../common/NewsPanel'
import type { ICOListItem } from '../../types/ico'

// 타입 정의
interface MainDashboardProps {
  className?: string
}

/**
 * MainDashboard 컴포넌트
 * 업로드된 이미지를 참고한 전체 대시보드 레이아웃
 */
const MainDashboard: React.FC<MainDashboardProps> = ({ 
  className = ''
}) => {

  // ICO 프로젝트 클릭 핸들러
  const handleProjectClick = (project: ICOListItem) => {
    console.log('프로젝트 클릭:', project)
    // TODO: 상세 페이지로 이동
  }

  // 뉴스 클릭 핸들러
  const handleNewsClick = (news: any) => {
    console.log('뉴스 클릭:', news)
    // TODO: 뉴스 상세 페이지 또는 외부 링크 처리
  }

  return (
    <div className={className} style={containerStyle}>
      {/* 전광판 헤더 */}
      <TickerHeader />
      
      {/* 메인 그리드 */}
      <Row gutter={[24, 24]} style={{ height: '100%' }}>
        
        {/* 중앙: 랭킹 테이블들 */}
        <Col xs={24} lg={14} xl={15} style={{ height: '100%' }}>
          <div style={rankingContainerStyle}>
            
            {/* 점수가 높은 ICO */}
            <div style={rankingItemStyle}>
              <div style={tableWrapperStyle} className="table-wrapper">
                <ICORankingTable
                  section="trending"
                  title="🔥 점수가 높은 ICO"
                  limit={5}
                  onRowClick={handleProjectClick}
                />
              </div>
            </div>

            {/* 트래픽 높은 프리세일 */}
            <div style={rankingItemStyle}>
              <div style={tableWrapperStyle} className="table-wrapper">
                <ICORankingTable
                  section="presale"
                  title="📈 트래픽 높은 프리세일"
                  limit={5}
                  onRowClick={handleProjectClick}
                />
              </div>
            </div>

            {/* 곧 종료되는 세일 */}
            <div style={rankingItemStyle}>
              <div style={tableWrapperStyle} className="table-wrapper">
                <ICORankingTable
                  section="ending"
                  title="⏰ 곧 종료되는 세일"
                  limit={5}
                  onRowClick={handleProjectClick}
                />
              </div>
            </div>

          </div>
        </Col>

        {/* 우측: 뉴스 패널 */}
        <Col xs={24} lg={10} xl={9} style={{ height: '100%' }}>
          <div style={chartContainerStyle}>
            <NewsPanel
              onNewsClick={handleNewsClick}
            />
          </div>
        </Col>

      </Row>
    </div>
  )
}

// 스타일 정의 (업로드된 이미지의 핑크 그라데이션 배경 참고)
const containerStyle: React.CSSProperties = {
  minHeight: '1500px',
  background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 25%, #bbf7d0 50%, #86efac 75%, #4ade80 100%)',
  overflow: 'auto',
  padding: '20px'
}

const rankingContainerStyle: React.CSSProperties = {
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  paddingTop: '0px',
  flex: 1
}

const rankingItemStyle: React.CSSProperties = {
  flex: '1 1 0',
  minHeight: '460px',
  maxHeight: '560px'
}

const tableWrapperStyle: React.CSSProperties = {
  height: '100%',
  overflow: 'visible',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  padding: '8px'
}

const chartContainerStyle: React.CSSProperties = {
  height: '100%',
  background: '#ffffff',
  borderRadius: '16px',
  padding: '20px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  border: '1px solid #e5e7eb',
  overflow: 'auto'
}

export default MainDashboard
