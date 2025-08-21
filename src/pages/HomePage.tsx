/**
 * HomePage 컴포넌트
 * 메인 홈페이지 - 기존 App.tsx의 홈페이지 내용을 분리
 */

import React from 'react'
import { Card, Row, Col, Typography, Button, Space } from 'antd'
import { 
  LineChartOutlined, 
  FireOutlined, 
  SearchOutlined,
  RocketOutlined
} from '@ant-design/icons'
import type { ICOListItem, TrendingICO } from '../types/ico'
import ICOList from '../components/ico/ICOList'
import TrendingList from '../components/ico/TrendingList'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const { Title, Paragraph } = Typography

/**
 * HomePage 컴포넌트
 * ICOCOM 플랫폼의 메인 홈페이지
 */
const HomePage: React.FC = () => {
  return (
    <div style={containerStyle}>
      {/* 헤더 섹션 */}
      <div style={headerSectionStyle}>
        <Title level={1} style={mainTitleStyle}>
          ICOCOM
        </Title>
        <Paragraph style={subtitleStyle}>
          신뢰할 수 있는 ICO 정보 플랫폼
        </Paragraph>
        <Space size="large" style={featureCardsStyle}>
          <Card style={featureCardStyle}>
            <LineChartOutlined style={featureIconStyle} />
            <Title level={4}>실시간 데이터</Title>
            <Paragraph>최신 ICO 정보와 실시간 가격 데이터를 제공합니다.</Paragraph>
          </Card>
          <Card style={featureCardStyle}>
            <FireOutlined style={featureIconStyle} />
            <Title level={4}>트렌딩 분석</Title>
            <Paragraph>인기 있는 ICO 프로젝트와 트렌딩 정보를 확인하세요.</Paragraph>
          </Card>
          <Card style={featureCardStyle}>
            <SearchOutlined style={featureIconStyle} />
            <Title level={4}>스마트 검색</Title>
            <Paragraph>고급 필터링과 검색으로 원하는 프로젝트를 찾으세요.</Paragraph>
          </Card>
        </Space>
      </div>

      {/* 개발 상태 섹션 */}
      <div style={statusSectionStyle}>
        <Card style={statusCardStyle}>
          <Title level={3} style={statusTitleStyle}>
            <RocketOutlined style={{ marginRight: '8px' }} />
            개발 진행 상황
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <div style={progressItemStyle}>
                <Title level={4}>✅ 완료된 기능</Title>
                <ul style={progressListStyle}>
                  <li>프로젝트 기본 구조</li>
                  <li>ICO 데이터 모델링</li>
                  <li>기본 UI 컴포넌트</li>
                  <li>랭킹 테이블 시스템</li>
                  <li>뉴스 패널</li>
                  <li>사이드바 네비게이션</li>
                </ul>
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div style={progressItemStyle}>
                <Title level={4}>🚧 진행 중인 기능</Title>
                <ul style={progressListStyle}>
                  <li>라우팅 시스템 구축</li>
                  <li>페이지 간 네비게이션</li>
                  <li>상세 페이지 개발</li>
                  <li>검색 및 필터링</li>
                </ul>
              </div>
            </Col>
          </Row>
          <div style={nextStepStyle}>
            <Title level={4}>🎯 다음 단계</Title>
            <Paragraph>
              현재 라우팅 시스템을 구축하여 사이드바 메뉴 클릭 시 실제 페이지 이동이 가능하도록 
              개발하고 있습니다. 각 기능별 페이지를 독립적으로 개발하여 사용자 경험을 향상시킬 예정입니다.
            </Paragraph>
          </div>
        </Card>
      </div>

      {/* ICO 목록 섹션 */}
      <div style={icoSectionStyle}>
        <Title level={2} style={sectionTitleStyle}>
          최신 ICO 프로젝트
        </Title>
        <ICOList 
          showFilters={true}
          showSearch={true}
          pageSize={6}
          layout="grid"
        />
      </div>

      {/* 트렌딩 섹션 */}
      <div style={trendingSectionStyle}>
        <Title level={2} style={sectionTitleStyle}>
          트렌딩 ICO
        </Title>
        <TrendingList limit={5} />
      </div>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
  padding: '20px'
}

const headerSectionStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '60px 20px',
  marginBottom: '40px'
}

const mainTitleStyle: React.CSSProperties = {
  fontSize: '3rem',
  fontWeight: 'bold',
  color: '#1a365d',
  marginBottom: '16px',
  background: 'linear-gradient(135deg, #1a365d 0%, #2d3748 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text'
}

const subtitleStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  color: '#4a5568',
  marginBottom: '40px'
}

const featureCardsStyle: React.CSSProperties = {
  justifyContent: 'center',
  flexWrap: 'wrap'
}

const featureCardStyle: React.CSSProperties = {
  width: '280px',
  textAlign: 'center',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  border: '1px solid #e2e8f0'
}

const featureIconStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  color: '#1a365d',
  marginBottom: '16px'
}

const statusSectionStyle: React.CSSProperties = {
  marginBottom: '40px'
}

const statusCardStyle: React.CSSProperties = {
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  border: '1px solid #e2e8f0'
}

const statusTitleStyle: React.CSSProperties = {
  color: '#1a365d',
  marginBottom: '24px'
}

const progressItemStyle: React.CSSProperties = {
  padding: '20px',
  background: '#f8fafc',
  borderRadius: '8px',
  border: '1px solid #e2e8f0'
}

const progressListStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: '20px',
  color: '#4a5568'
}

const nextStepStyle: React.CSSProperties = {
  marginTop: '24px',
  padding: '20px',
  background: '#e6fffa',
  borderRadius: '8px',
  border: '1px solid #81e6d9'
}

const icoSectionStyle: React.CSSProperties = {
  marginBottom: '40px'
}

const trendingSectionStyle: React.CSSProperties = {
  marginBottom: '40px'
}

const sectionTitleStyle: React.CSSProperties = {
  color: '#1a365d',
  marginBottom: '24px',
  textAlign: 'center'
}

export default HomePage
