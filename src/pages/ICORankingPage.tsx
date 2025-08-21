/**
 * ICORankingPage 컴포넌트
 * ICO 랭킹 페이지 - 다양한 기준으로 ICO 프로젝트들을 랭킹
 */

import React, { useState } from 'react'
import { Card, Tabs, Typography, Space, Select, Button } from 'antd'
import { 
  TrophyOutlined, 
  FireOutlined,
  RiseOutlined,
  ReloadOutlined
} from '@ant-design/icons'
import ICORankingTable from '../components/ico/ICORankingTable'
import type { ICOListItem } from '../types/ico'

const { Title, Text } = Typography
const { TabPane } = Tabs

/**
 * ICORankingPage 컴포넌트
 * ICO 프로젝트들의 다양한 랭킹을 제공
 */
const ICORankingPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('24h')

  // ICO 프로젝트 클릭 핸들러
  const handleProjectClick = (project: ICOListItem) => {
    console.log('프로젝트 클릭:', project)
    // TODO: 상세 페이지로 이동
  }

  return (
    <div style={containerStyle}>
      {/* 헤더 */}
      <div style={headerStyle}>
        <Title level={2} style={titleStyle}>
          <TrophyOutlined style={{ marginRight: '12px' }} />
          ICO 랭킹
        </Title>
        <Text style={subtitleStyle}>
          다양한 기준으로 ICO 프로젝트들을 비교하고 분석하세요
        </Text>
      </div>

      {/* 필터 섹션 */}
      <Card style={filterCardStyle}>
        <Space size="large" style={filterContainerStyle}>
          <div style={filterItemStyle}>
            <Text strong>카테고리:</Text>
            <Select
              value={selectedCategory}
              onChange={setSelectedCategory}
              style={{ width: 150 }}
              options={[
                { label: '전체', value: 'all' },
                { label: 'DeFi', value: 'defi' },
                { label: 'NFT', value: 'nft' },
                { label: '게임', value: 'gaming' },
                { label: 'AI', value: 'ai' },
                { label: '인프라', value: 'infrastructure' }
              ]}
            />
          </div>
          <div style={filterItemStyle}>
            <Text strong>기간:</Text>
            <Select
              value={selectedTimeframe}
              onChange={setSelectedTimeframe}
              style={{ width: 120 }}
              options={[
                { label: '24시간', value: '24h' },
                { label: '7일', value: '7d' },
                { label: '30일', value: '30d' },
                { label: '전체', value: 'all' }
              ]}
            />
          </div>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={() => console.log('새로고침')}
          >
            새로고침
          </Button>
        </Space>
      </Card>

      {/* 랭킹 탭 */}
      <Tabs defaultActiveKey="score" style={tabsStyle}>
        <TabPane 
          tab={
            <span>
              <TrophyOutlined />
              점수 랭킹
            </span>
          } 
          key="score"
        >
          <div style={rankingSectionStyle}>
            <Title level={3} style={sectionTitleStyle}>
              🔥 점수가 높은 ICO
            </Title>
            <ICORankingTable
              section="trending"
              title=""
              limit={10}
              onRowClick={handleProjectClick}
            />
          </div>
        </TabPane>

        <TabPane 
          tab={
            <span>
              <FireOutlined />
              인기 랭킹
            </span>
          } 
          key="popular"
        >
          <div style={rankingSectionStyle}>
            <Title level={3} style={sectionTitleStyle}>
              📈 인기 있는 ICO
            </Title>
            <ICORankingTable
              section="presale"
              title=""
              limit={10}
              onRowClick={handleProjectClick}
            />
          </div>
        </TabPane>

        <TabPane 
          tab={
            <span>
              <RiseOutlined />
              성장 랭킹
            </span>
          } 
          key="growth"
        >
          <div style={rankingSectionStyle}>
            <Title level={3} style={sectionTitleStyle}>
              ⚡ 빠르게 성장하는 ICO
            </Title>
            <ICORankingTable
              section="ending"
              title=""
              limit={10}
              onRowClick={handleProjectClick}
            />
          </div>
        </TabPane>
      </Tabs>

      {/* 통계 정보 */}
      <Card style={statsCardStyle}>
        <Title level={4} style={statsTitleStyle}>
          랭킹 통계
        </Title>
        <div style={statsGridStyle}>
          <div style={statItemStyle}>
            <Text style={statLabelStyle}>총 프로젝트</Text>
            <Text style={statValueStyle}>247개</Text>
          </div>
          <div style={statItemStyle}>
            <Text style={statLabelStyle}>평균 점수</Text>
            <Text style={statValueStyle}>7.8/10</Text>
          </div>
          <div style={statItemStyle}>
            <Text style={statLabelStyle}>평균 수익률</Text>
            <Text style={statValueStyle}>+23.5%</Text>
          </div>
          <div style={statItemStyle}>
            <Text style={statLabelStyle}>성공률</Text>
            <Text style={statValueStyle}>68%</Text>
          </div>
        </div>
      </Card>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
  padding: '20px'
}

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '24px'
}

const titleStyle: React.CSSProperties = {
  color: '#1a365d',
  marginBottom: '8px'
}

const subtitleStyle: React.CSSProperties = {
  color: '#4a5568',
  fontSize: '1rem'
}

const filterCardStyle: React.CSSProperties = {
  marginBottom: '24px',
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
}

const filterContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap'
}

const filterItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
}

const tabsStyle: React.CSSProperties = {
  background: 'white',
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  marginBottom: '24px'
}

const rankingSectionStyle: React.CSSProperties = {
  padding: '20px 0'
}

const sectionTitleStyle: React.CSSProperties = {
  color: '#1a365d',
  marginBottom: '20px',
  textAlign: 'center'
}

const statsCardStyle: React.CSSProperties = {
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
}

const statsTitleStyle: React.CSSProperties = {
  color: '#1a365d',
  marginBottom: '20px',
  textAlign: 'center'
}

const statsGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '20px'
}

const statItemStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '16px',
  background: '#f8fafc',
  borderRadius: '8px',
  border: '1px solid #e2e8f0'
}

const statLabelStyle: React.CSSProperties = {
  display: 'block',
  color: '#6b7280',
  fontSize: '0.9rem',
  marginBottom: '8px'
}

const statValueStyle: React.CSSProperties = {
  display: 'block',
  color: '#1a365d',
  fontSize: '1.5rem',
  fontWeight: 'bold'
}

export default ICORankingPage
