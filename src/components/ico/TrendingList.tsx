/**
 * TrendingList 컴포넌트
 * 트렌딩 ICO 프로젝트들을 순위별로 표시
 * 실시간 가격 변동률 기반으로 정렬
 */

import React, { useState, useEffect } from 'react'
import { List, Avatar, Typography, Tag, Spin, message } from 'antd'
import { 
  CaretUpOutlined, 
  CaretDownOutlined,
  FireOutlined,
  CrownOutlined
} from '@ant-design/icons'
import type { TrendingICO } from '../../types/ico'
import { getTrendingICOs } from '../../services/icoService'
import { formatPriceChange } from '../../utils/formatters'

const { Text } = Typography

// 타입 정의
interface TrendingListProps {
  limit?: number
  showRank?: boolean
  showAnimation?: boolean
  onItemClick?: (project: TrendingICO) => void
  className?: string
}

/**
 * TrendingList 컴포넌트
 * 인기 상승 ICO 프로젝트들을 순위와 함께 표시
 */
const TrendingList: React.FC<TrendingListProps> = ({
  limit = 5,
  showRank = true,
  showAnimation = true,
  onItemClick,
  className = ''
}) => {

  // 상태 관리
  const [trendingData, setTrendingData] = useState<TrendingICO[]>([])
  const [loading, setLoading] = useState(true)

  // 트렌딩 데이터 로드
  const loadTrendingData = async () => {
    try {
      setLoading(true)
      const response = await getTrendingICOs()
      
      if (response.success && response.data) {
        const limitedData = response.data.slice(0, limit)
        setTrendingData(limitedData)
      } else {
        message.error('트렌딩 데이터를 불러오는데 실패했습니다.')
      }
    } catch (error) {
      console.error('Error loading trending data:', error)
      message.error('네트워크 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  // 아이템 클릭 핸들러
  const handleItemClick = (item: TrendingICO) => {
    onItemClick?.(item)
  }

  // 순위별 아이콘 반환
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <CrownOutlined style={{ color: '#ffd700', fontSize: '1.2rem' }} />
      case 2:
        return <span style={{ color: '#c0c0c0', fontSize: '1.1rem', fontWeight: 'bold' }}>2</span>
      case 3:
        return <span style={{ color: '#cd7f32', fontSize: '1.1rem', fontWeight: 'bold' }}>3</span>
      default:
        return <span style={{ color: '#6b7280', fontSize: '1rem', fontWeight: 'bold' }}>{rank}</span>
    }
  }

  // 순위별 배경색 반환
  const getRankBackground = (rank: number): string => {
    switch (rank) {
      case 1:
        return 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
      case 2:
        return 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)'
      case 3:
        return 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)'
      default:
        return '#ffffff'
    }
  }

  // 컴포넌트 마운트 시 데이터 로드
  useEffect(() => {
    loadTrendingData()
    
    // 실시간 업데이트 (30초마다)
    const interval = setInterval(loadTrendingData, 30000)
    return () => clearInterval(interval)
  }, [limit])

  // 로딩 상태
  if (loading) {
    return (
      <div style={loadingContainerStyle}>
        <Spin size="large" />
        <Text style={loadingTextStyle}>트렌딩 데이터 로딩 중...</Text>
      </div>
    )
  }

  return (
    <div className={className} style={containerStyle}>
      {/* 헤더 */}
      <div style={headerStyle}>
        <FireOutlined style={headerIconStyle} />
        <Typography.Title level={4} style={headerTitleStyle}>
          🔥 트렌딩 ICO
        </Typography.Title>
        <Text style={headerSubtitleStyle}>
          24시간 변동률 기준
        </Text>
      </div>

      {/* 트렌딩 목록 */}
      <List
        dataSource={trendingData}
        renderItem={(item) => {
          const priceChangeInfo = formatPriceChange(item.change_percentage_24h)
          const isTop3 = item.rank <= 3

          return (
            <List.Item
              style={{
                ...listItemStyle,
                background: getRankBackground(item.rank),
                border: isTop3 ? '2px solid #fbbf24' : '1px solid #e5e7eb',
                boxShadow: isTop3 ? '0 4px 12px rgba(251, 191, 36, 0.2)' : '0 2px 4px rgba(0, 0, 0, 0.05)',
                animation: showAnimation && isTop3 ? 'pulse 2s infinite' : 'none'
              }}
              onClick={() => handleItemClick(item)}
            >
              <List.Item.Meta
                avatar={
                  <div style={avatarContainerStyle}>
                    {/* 순위 표시 */}
                    {showRank && (
                      <div style={rankBadgeStyle}>
                        {getRankIcon(item.rank)}
                      </div>
                    )}
                    
                    {/* 프로젝트 로고 */}
                    <Avatar
                      src={item.logo_url}
                      size={isTop3 ? 48 : 40}
                      style={{
                        border: '2px solid white',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                      }}
                    >
                      {item.symbol[0]}
                    </Avatar>
                  </div>
                }
                title={
                  <div style={titleContainerStyle}>
                    <Text 
                      strong 
                      style={{
                        fontSize: isTop3 ? '1.1rem' : '1rem',
                        color: '#1f2937'
                      }}
                    >
                      {item.name}
                    </Text>
                    <Tag 
                      color="blue" 
                      style={{
                        fontSize: '0.75rem',
                        marginLeft: '8px'
                      }}
                    >
                      {item.symbol}
                    </Tag>
                  </div>
                }
                description={
                  <div style={descriptionStyle}>
                    <div style={changeContainerStyle}>
                      {priceChangeInfo.direction === 'up' ? (
                        <CaretUpOutlined style={{ color: priceChangeInfo.color }} />
                      ) : priceChangeInfo.direction === 'down' ? (
                        <CaretDownOutlined style={{ color: priceChangeInfo.color }} />
                      ) : null}
                      
                      <Text 
                        style={{
                          color: priceChangeInfo.color,
                          fontWeight: 'bold',
                          fontSize: isTop3 ? '1rem' : '0.9rem'
                        }}
                      >
                        {priceChangeInfo.formatted}
                      </Text>
                    </div>
                    
                    <Text style={rankTextStyle}>
                      #{item.rank} 순위
                    </Text>
                  </div>
                }
              />

              {/* HOT 배지 (상위 3위) */}
              {isTop3 && (
                <div style={hotBadgeStyle}>
                  <FireOutlined style={{ marginRight: '4px' }} />
                  HOT
                </div>
              )}
            </List.Item>
          )
        }}
      />

      {/* 업데이트 시간 */}
      <div style={updateTimeStyle}>
        <Text style={updateTextStyle}>
          마지막 업데이트: {new Date().toLocaleTimeString('ko-KR')}
        </Text>
      </div>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '12px',
  border: '1px solid #e5e7eb',
  overflow: 'hidden'
}

const loadingContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 20px',
  backgroundColor: 'white',
  borderRadius: '12px'
}

const loadingTextStyle: React.CSSProperties = {
  marginTop: '12px',
  color: '#6b7280'
}

const headerStyle: React.CSSProperties = {
  padding: '20px 24px 16px',
  borderBottom: '1px solid #e5e7eb',
  background: 'linear-gradient(135deg, #1a365d 0%, #2d3748 100%)',
  color: 'white'
}

const headerIconStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  color: '#fbbf24',
  marginRight: '8px'
}

const headerTitleStyle: React.CSSProperties = {
  color: 'white',
  margin: '0 0 4px 0',
  fontSize: '1.25rem'
}

const headerSubtitleStyle: React.CSSProperties = {
  color: '#cbd5e0',
  fontSize: '0.85rem'
}

const listItemStyle: React.CSSProperties = {
  padding: '16px 20px',
  margin: '8px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  position: 'relative'
}

const avatarContainerStyle: React.CSSProperties = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center'
}

const rankBadgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '-8px',
  left: '-8px',
  backgroundColor: 'white',
  borderRadius: '50%',
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
  zIndex: 1
}

const titleContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '4px'
}

const descriptionStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}

const changeContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '4px'
}

const rankTextStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: '#6b7280'
}

const hotBadgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '8px',
  right: '8px',
  backgroundColor: '#ef4444',
  color: 'white',
  padding: '2px 8px',
  borderRadius: '12px',
  fontSize: '0.7rem',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center'
}

const updateTimeStyle: React.CSSProperties = {
  padding: '12px 24px',
  borderTop: '1px solid #e5e7eb',
  backgroundColor: '#f8fafc',
  textAlign: 'center'
}

const updateTextStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: '#6b7280'
}

// CSS 애니메이션 (인라인으로 추가)
const pulseAnimation = `
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.02);
    opacity: 0.9;
  }
}
`

// 스타일 태그 추가
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style')
  styleElement.innerHTML = pulseAnimation
  document.head.appendChild(styleElement)
}

export default TrendingList
