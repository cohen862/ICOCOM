/**
 * ChartGrid 컴포넌트
 * 업로드된 이미지의 우측 차트 영역을 구현
 * 여러 ICO 프로젝트의 미니 차트들을 그리드로 표시
 */

import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Typography, Spin } from 'antd'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import type { ICOListItem } from '../../types/ico'
import { getICOList } from '../../services/icoService'
import { formatCurrency, formatPercentage } from '../../utils/formatters'

const { Text } = Typography

// 타입 정의
interface ChartGridProps {
  columns?: number
  limit?: number
  onChartClick?: (project: ICOListItem) => void
  className?: string
}

interface ChartData {
  project: ICOListItem
  priceHistory: { time: string; price: number }[]
}

/**
 * ChartGrid 컴포넌트
 * 업로드된 이미지의 우측 미니 차트 그리드 구현
 */
const ChartGrid: React.FC<ChartGridProps> = ({
  columns = 2,
  limit = 8,
  onChartClick,
  className = ''
}) => {

  // 상태 관리
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [loading, setLoading] = useState(true)

  // 임시 가격 히스토리 생성 함수
  const generatePriceHistory = (currentPrice: number, changePercent: number) => {
    const history = []
    const points = 20 // 20개 데이터 포인트
    
    for (let i = 0; i < points; i++) {
      const timeProgress = i / (points - 1)
      const randomVariation = (Math.random() - 0.5) * 0.1 // ±5% 랜덤 변동
      const trendComponent = (changePercent / 100) * timeProgress
      const totalChange = trendComponent + randomVariation
      const price = currentPrice * (1 - totalChange)
      
      history.push({
        time: `${i}`,
        price: Math.max(price, 0.01) // 최소 가격 보장
      })
    }
    
    return history.reverse() // 최신 데이터가 마지막에 오도록
  }

  // 데이터 로드
  const loadChartData = async () => {
    try {
      setLoading(true)
      
      const response = await getICOList({
        page: 1,
        page_size: limit
      })

      if (response.success && response.data) {
        const charts: ChartData[] = response.data.projects.map(project => ({
          project,
          priceHistory: generatePriceHistory(project.price, project.change_percentage_24h)
        }))
        
        setChartData(charts)
      }
    } catch (error) {
      console.error('Error loading chart data:', error)
    } finally {
      setLoading(false)
    }
  }

  // 초기 로드
  useEffect(() => {
    loadChartData()
    // 실시간 업데이트 (1분마다)
    const interval = setInterval(loadChartData, 60000)
    return () => clearInterval(interval)
  }, [limit])

  // 차트 클릭 핸들러
  const handleChartClick = (chartItem: ChartData) => {
    onChartClick?.(chartItem.project)
  }

  // 개별 차트 컴포넌트
  const MiniChart: React.FC<{ data: ChartData }> = ({ data }) => {
    const { project, priceHistory } = data
    const isPositive = project.change_percentage_24h > 0
    const isNegative = project.change_percentage_24h < 0
    
    const lineColor = isPositive ? '#10b981' : isNegative ? '#ef4444' : '#6b7280'
    const backgroundColor = isPositive 
      ? 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
      : isNegative 
      ? 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)'
      : 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)'

    return (
      <Card
        style={{
          ...miniChartCardStyle,
          background: backgroundColor,
          borderColor: lineColor,
          borderWidth: '2px'
        }}
        styles={{ body: { padding: '12px' } }}
        onClick={() => handleChartClick(data)}
        hoverable
      >
        {/* 프로젝트 정보 헤더 */}
        <div style={chartHeaderStyle}>
          <div>
            <Text strong style={projectNameStyle}>{project.symbol}</Text>
            <br />
            <Text style={priceTextStyle}>
              {formatCurrency(project.price, 'USD')}
            </Text>
          </div>
          <div style={changeIndicatorStyle}>
            <Text 
              style={{
                color: lineColor,
                fontSize: '0.85rem',
                fontWeight: 'bold'
              }}
            >
              {formatPercentage(project.change_percentage_24h, { showSign: true })}
            </Text>
          </div>
        </div>

        {/* 미니 차트 */}
        <div style={chartContainerStyle}>
          <ResponsiveContainer width="100%" height={60}>
            <LineChart data={priceHistory}>
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke={lineColor}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 3, fill: lineColor }}
              />
              {/* 축 숨김 */}
              <XAxis hide />
              <YAxis hide />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 하단 정보 */}
        <div style={chartFooterStyle}>
          <Text style={volumeTextStyle}>
            Vol: {formatCurrency(project.market_cap, 'USD', { compact: true })}
          </Text>
        </div>
      </Card>
    )
  }

  if (loading) {
    return (
      <div style={loadingContainerStyle}>
        <Spin size="large" />
        <Text style={{ marginTop: '16px', color: '#6b7280' }}>
          차트 데이터 로딩 중...
        </Text>
      </div>
    )
  }

  return (
    <div className={className} style={containerStyle}>
      {/* 헤더 */}
      <div style={headerStyle}>
        <Typography.Title level={4} style={titleStyle}>
          📈 실시간 차트
        </Typography.Title>
        <Text style={subtitleStyle}>
          {chartData.length}개 프로젝트 • 실시간 업데이트
        </Text>
      </div>

      {/* 차트 그리드 */}
      <Row gutter={[12, 12]}>
        {chartData.map((item) => (
          <Col 
            key={item.project.id} 
            span={24 / columns}
            xs={24}
            sm={12}
            md={24 / columns}
          >
            <MiniChart data={item} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

// 스타일 정의 (업로드된 이미지 참고)
const containerStyle: React.CSSProperties = {
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}

const loadingContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '300px',
  background: 'white',
  borderRadius: '12px'
}

const headerStyle: React.CSSProperties = {
  marginBottom: '16px',
  padding: '0 4px'
}

const titleStyle: React.CSSProperties = {
  margin: 0,
  marginBottom: '4px',
  color: '#1f2937'
}

const subtitleStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: '#6b7280'
}

const miniChartCardStyle: React.CSSProperties = {
  borderRadius: '12px',
  border: '2px solid',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  height: '140px',
  overflow: 'hidden'
}

const chartHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '8px'
}

const projectNameStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#1f2937'
}

const priceTextStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: '#6b7280'
}

const changeIndicatorStyle: React.CSSProperties = {
  textAlign: 'right'
}

const chartContainerStyle: React.CSSProperties = {
  height: '60px',
  margin: '8px -12px'
}

const chartFooterStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '4px'
}

const volumeTextStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: '#9ca3af'
}

export default ChartGrid
