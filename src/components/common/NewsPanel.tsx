/**
 * NewsPanel 컴포넌트
 * 우측 영역에 뉴스 링크들을 표시하는 패널
 */

import React from 'react'
import { List, Typography, Tag, Space } from 'antd'
import { 
  FireOutlined, 
  ClockCircleOutlined,
  LinkOutlined,
  StarOutlined
} from '@ant-design/icons'

const { Text, Title } = Typography

// 뉴스 아이템 타입 정의
interface NewsItem {
  id: string
  title: string
  url: string
  source: string
  publishedAt: string
  category: 'crypto' | 'ico' | 'defi' | 'nft' | 'general'
  isHot?: boolean
  isNew?: boolean
}

// 타입 정의
interface NewsPanelProps {
  className?: string
  onNewsClick?: (news: NewsItem) => void
}

/**
 * NewsPanel 컴포넌트
 * 암호화폐 관련 뉴스 링크들을 표시
 */
const NewsPanel: React.FC<NewsPanelProps> = ({
  className = '',
  onNewsClick
}) => {

  // 샘플 뉴스 데이터
  const newsData: NewsItem[] = [
    {
      id: '1',
      title: '비트코인 ETF 승인으로 인한 시장 급등세',
      url: 'https://example.com/bitcoin-etf-approval',
      source: 'CoinDesk',
      publishedAt: '2시간 전',
      category: 'crypto',
      isHot: true
    },
    {
      id: '2',
      title: '새로운 DeFi 프로토콜, 24시간 내 1억 달러 TVL 달성',
      url: 'https://example.com/new-defi-protocol',
      source: 'DeFi Pulse',
      publishedAt: '4시간 전',
      category: 'defi',
      isNew: true
    },
    {
      id: '3',
      title: '메이저 ICO 프로젝트, 프리세일 성공적으로 완료',
      url: 'https://example.com/major-ico-presale',
      source: 'ICO Bench',
      publishedAt: '6시간 전',
      category: 'ico'
    },
    {
      id: '4',
      title: 'NFT 마켓플레이스, 거래량 사상 최고 기록',
      url: 'https://example.com/nft-marketplace-record',
      source: 'NFT News',
      publishedAt: '8시간 전',
      category: 'nft'
    },
    {
      id: '5',
      title: '이더리움 2.0 업그레이드, 성공적으로 진행',
      url: 'https://example.com/ethereum-2-upgrade',
      source: 'Ethereum Foundation',
      publishedAt: '12시간 전',
      category: 'crypto'
    },
    {
      id: '6',
      title: '새로운 레이어2 솔루션, 가스비 절약 효과 입증',
      url: 'https://example.com/layer2-solution',
      source: 'Crypto News',
      publishedAt: '1일 전',
      category: 'defi'
    }
  ]

  // 카테고리별 색상 매핑
  const categoryColors = {
    crypto: '#3b82f6',
    ico: '#10b981',
    defi: '#f59e0b',
    nft: '#8b5cf6',
    general: '#6b7280'
  }

  // 카테고리별 레이블
  const categoryLabels = {
    crypto: '암호화폐',
    ico: 'ICO',
    defi: 'DeFi',
    nft: 'NFT',
    general: '일반'
  }

  // 뉴스 클릭 핸들러
  const handleNewsClick = (news: NewsItem) => {
    onNewsClick?.(news)
    // 새 탭에서 링크 열기
    window.open(news.url, '_blank')
  }

  // 뉴스 아이템 렌더링
  const renderNewsItem = (news: NewsItem) => (
    <List.Item
      style={newsItemStyle}
      onClick={() => handleNewsClick(news)}
    >
      <div style={newsContentStyle}>
        {/* 제목과 배지 */}
        <div style={titleSectionStyle}>
          <Text 
            strong 
            style={titleStyle}
            ellipsis={{ tooltip: news.title }}
          >
            {news.title}
          </Text>
          <Space size="small" style={badgeContainerStyle}>
            {news.isHot && (
              <Tag color="red" icon={<FireOutlined />} style={badgeStyle}>
                HOT
              </Tag>
            )}
            {news.isNew && (
              <Tag color="green" style={badgeStyle}>
                NEW
              </Tag>
            )}
            <Tag 
              color={categoryColors[news.category]} 
              style={badgeStyle}
            >
              {categoryLabels[news.category]}
            </Tag>
          </Space>
        </div>

        {/* 출처와 시간 */}
        <div style={metaSectionStyle}>
          <Text style={sourceStyle}>{news.source}</Text>
          <Space size="small">
            <ClockCircleOutlined style={timeIconStyle} />
            <Text style={timeStyle}>{news.publishedAt}</Text>
          </Space>
        </div>

        {/* 링크 아이콘 */}
        <LinkOutlined style={linkIconStyle} />
      </div>
    </List.Item>
  )

  return (
    <div className={className} style={containerStyle}>
      {/* 헤더 */}
      <div style={headerStyle}>
        <Title level={4} style={headerTitleStyle}>
          <StarOutlined style={{ marginRight: '8px' }} />
          실시간 뉴스
        </Title>
        <Text style={headerSubtitleStyle}>
          최신 암호화폐 & ICO 소식
        </Text>
      </div>

      {/* 뉴스 리스트 */}
      <List
        dataSource={newsData}
        renderItem={renderNewsItem}
        style={listStyle}
        size="small"
      />
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  height: '100%',
  background: '#ffffff',
  borderRadius: '16px',
  padding: '20px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  border: '1px solid #e5e7eb',
  overflow: 'auto'
}

const headerStyle: React.CSSProperties = {
  marginBottom: '20px',
  paddingBottom: '16px',
  borderBottom: '1px solid #f3f4f6'
}

const headerTitleStyle: React.CSSProperties = {
  margin: 0,
  marginBottom: '4px',
  color: '#1f2937',
  fontSize: '1.25rem'
}

const headerSubtitleStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '0.875rem'
}

const listStyle: React.CSSProperties = {
  background: 'transparent'
}

const newsItemStyle: React.CSSProperties = {
  padding: '12px 0',
  borderBottom: '1px solid #f3f4f6',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  borderRadius: '8px',
  marginBottom: '4px'
}

const newsContentStyle: React.CSSProperties = {
  width: '100%',
  position: 'relative'
}

const titleSectionStyle: React.CSSProperties = {
  marginBottom: '8px'
}

const titleStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#1f2937',
  lineHeight: '1.4',
  display: 'block',
  marginBottom: '6px'
}

const badgeContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px'
}

const badgeStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  padding: '2px 6px',
  borderRadius: '4px'
}

const metaSectionStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '0.8rem'
}

const sourceStyle: React.CSSProperties = {
  color: '#3b82f6',
  fontWeight: '500'
}

const timeIconStyle: React.CSSProperties = {
  color: '#9ca3af',
  fontSize: '0.8rem'
}

const timeStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '0.8rem'
}

const linkIconStyle: React.CSSProperties = {
  position: 'absolute',
  top: '0',
  right: '0',
  color: '#9ca3af',
  fontSize: '0.8rem'
}

export default NewsPanel
