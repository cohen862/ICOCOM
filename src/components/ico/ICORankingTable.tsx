/**
 * ICORankingTable 컴포넌트
 * 업로드된 이미지의 중앙 랭킹 테이블을 구현
 * "점수가 높은 ICO"와 "트렌딩 높은 프리세일" 섹션
 */

import React, { useState, useEffect } from 'react'
import { Card, Table, Avatar, Typography, Button, Space } from 'antd'
import { useNavigate } from 'react-router-dom'
import { 
  CaretUpOutlined, 
  CaretDownOutlined,
  FireOutlined,
  TrophyOutlined,
  RiseOutlined,
  ReloadOutlined
} from '@ant-design/icons'
import type { ICOListItem } from '../../types/ico'
import { getICOList } from '../../services/icoService'
import { formatCurrency, formatPercentage } from '../../utils/formatters'

const { Text, Title } = Typography

// 타입 정의
interface ICORankingTableProps {
  section: 'trending' | 'presale' | 'ending'
  title: string
  limit?: number
  onRowClick?: (record: ICOListItem) => void
  className?: string
}

interface RankingData extends ICOListItem {
  rank: number
  change_24h_value: number
}

/**
 * ICORankingTable 컴포넌트
 * 업로드된 디자인의 랭킹 테이블 구현
 */
const ICORankingTable: React.FC<ICORankingTableProps> = ({
  section,
  title,
  limit = 5,
  onRowClick,
  className = ''
}) => {

  const navigate = useNavigate()

  // 상태 관리
  const [data, setData] = useState<RankingData[]>([])
  const [loading, setLoading] = useState(true)

  // 데이터 로드
  const loadData = async () => {
    try {
      setLoading(true)
      
      const response = await getICOList({
        page: 1,
        page_size: limit,
        filters: {
          sort_by: section === 'trending' ? 'change_24h' : 'volume_24h',
          sort_order: 'desc'
        }
      })

      if (response.success && response.data) {
        const rankingData: RankingData[] = response.data.projects.map((project, index) => ({
          ...project,
          rank: index + 1,
          change_24h_value: project.price * (project.change_percentage_24h / 100)
        }))
        
        setData(rankingData)
      }
    } catch (error) {
      console.error('Error loading ranking data:', error)
    } finally {
      setLoading(false)
    }
  }

  // 초기 로드 및 실시간 업데이트
  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000) // 30초마다 업데이트
    return () => clearInterval(interval)
  }, [section, limit])

  // 테이블 컬럼 정의 (업로드된 이미지 참고)
  const columns = [
    {
      title: '#',
      dataIndex: 'rank',
      key: 'rank',
      width: 50,
      render: (rank: number) => (
        <div style={rankCellStyle}>
          {rank <= 3 ? (
            <TrophyOutlined 
              style={{ 
                color: rank === 1 ? '#ffd700' : rank === 2 ? '#c0c0c0' : '#cd7f32',
                fontSize: '1.2rem'
              }} 
            />
          ) : (
            <Text strong style={{ color: '#6b7280' }}>{rank}</Text>
          )}
        </div>
      )
    },
    {
      title: '프로젝트',
      key: 'project',
      render: (record: RankingData) => (
        <div style={projectCellStyle}>
          <Avatar 
            src={record.logo_url} 
            size={40}
            style={{ marginRight: '12px' }}
          >
            {record.symbol[0]}
          </Avatar>
          <div>
            <Text strong style={projectNameStyle}>{record.name}</Text>
            <br />
            <Text style={symbolStyle}>{record.symbol}</Text>
          </div>
        </div>
      )
    },
    {
      title: '가격',
      dataIndex: 'price',
      key: 'price',
      align: 'right' as const,
      render: (price: number) => (
        <Text strong style={priceStyle}>
          {formatCurrency(price, 'USD')}
        </Text>
      )
    },
    {
      title: '24시간 변동',
      key: 'change',
      align: 'right' as const,
      render: (record: RankingData) => {
        const isPositive = record.change_percentage_24h > 0
        const isNegative = record.change_percentage_24h < 0
        
        return (
          <div style={changeCellStyle}>
            <div style={{
              ...changeValueStyle,
              color: isPositive ? '#10b981' : isNegative ? '#ef4444' : '#6b7280'
            }}>
              {isPositive && <CaretUpOutlined style={{ marginRight: '4px' }} />}
              {isNegative && <CaretDownOutlined style={{ marginRight: '4px' }} />}
              {formatPercentage(record.change_percentage_24h, { showSign: true })}
            </div>
            <Text style={changeSubStyle}>
              {formatCurrency(record.change_24h_value, 'USD', { showSymbol: true })}
            </Text>
          </div>
        )
      }
    }
  ]

  // 행 클릭 핸들러
  const handleRowClick = (record: RankingData) => {
    onRowClick?.(record)
    // 코인 상세 페이지로 이동
    navigate(`/coin/${record.id}`)
  }

  // 섹션별 아이콘 및 색상
  const getSectionConfig = () => {
    if (section === 'trending') {
      return {
        icon: <FireOutlined style={{ color: '#ef4444' }} />,
        gradient: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
        borderColor: '#fecaca'
      }
    } else if (section === 'presale') {
      return {
        icon: <RiseOutlined style={{ color: '#10b981' }} />,
        gradient: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
        borderColor: '#bbf7d0'
      }
    } else {
      return {
        icon: <FireOutlined style={{ color: '#f59e0b' }} />,
        gradient: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
        borderColor: '#fde68a'
      }
    }
  }

  const config = getSectionConfig()

  return (
    <Card
      className={className}
      style={{
        ...cardStyle,
        background: config.gradient,
        borderColor: config.borderColor
      }}
      title={
        <div style={titleContainerStyle}>
          {config.icon}
          <Title level={4} style={titleStyle}>
            {title}
          </Title>
          <Button
            type="text"
            icon={<ReloadOutlined />}
            onClick={loadData}
            loading={loading}
            style={reloadButtonStyle}
          />
        </div>
      }
      styles={{ body: { padding: '0' } }}
    >
      <Table
        dataSource={data}
        columns={columns}
        pagination={false}
        loading={loading}
        rowKey="id"
        onRow={(record) => ({
          onClick: () => handleRowClick(record),
          style: { cursor: 'pointer' }
        })}
        rowClassName={(_, index) => 
          index % 2 === 0 ? 'table-row-even' : 'table-row-odd'
        }
        style={tableStyle}
        size="small"
      />

      {/* 하단 요약 정보 */}
      <div style={summaryStyle}>
        <Space size="large">
          <div style={summaryItemStyle}>
            <Text style={summaryLabelStyle}>총 프로젝트</Text>
            <Text strong style={summaryValueStyle}>{data.length}개</Text>
          </div>
          <div style={summaryItemStyle}>
            <Text style={summaryLabelStyle}>평균 변동률</Text>
            <Text strong style={summaryValueStyle}>
              {data.length > 0 ? 
                formatPercentage(data.reduce((sum, item) => sum + item.change_percentage_24h, 0) / data.length) 
                : '0%'
              }
            </Text>
          </div>
          <div style={summaryItemStyle}>
            <Text style={summaryLabelStyle}>마지막 업데이트</Text>
            <Text style={summaryValueStyle}>
              {new Date().toLocaleTimeString('ko-KR')}
            </Text>
          </div>
        </Space>
      </div>
    </Card>
  )
}

// 스타일 정의 (업로드된 이미지 디자인 참고)
const cardStyle: React.CSSProperties = {
  borderRadius: '16px',
  border: '2px solid',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
  overflow: 'hidden'
}

const titleContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
}

const titleStyle: React.CSSProperties = {
  margin: 0,
  marginLeft: '8px',
  flex: 1,
  color: '#1f2937'
}

const reloadButtonStyle: React.CSSProperties = {
  color: '#6b7280'
}

const tableStyle: React.CSSProperties = {
  background: 'transparent'
}

// 테이블 행 높이 조정을 위한 전역 CSS
const tableRowStyles = `
.ant-table-tbody > tr > td {
  padding: 6px 12px !important;
  height: 32px !important;
}

.ant-table-thead > tr > th {
  padding: 8px 12px !important;
  height: 36px !important;
}

.ant-table-tbody > tr {
  height: 32px !important;
}
`

// 스타일 추가
if (typeof document !== 'undefined') {
  const existingStyle = document.getElementById('ico-ranking-table-styles')
  if (!existingStyle) {
    const styleElement = document.createElement('style')
    styleElement.id = 'ico-ranking-table-styles'
    styleElement.innerHTML = tableRowStyles
    document.head.appendChild(styleElement)
  }
}

const rankCellStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}

const projectCellStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center'
}

const projectNameStyle: React.CSSProperties = {
  color: '#1f2937',
  fontSize: '0.95rem'
}

const symbolStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '0.8rem'
}

const priceStyle: React.CSSProperties = {
  color: '#1f2937',
  fontSize: '1rem'
}

const changeCellStyle: React.CSSProperties = {
  textAlign: 'right'
}

const changeValueStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end'
}

const changeSubStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: '#6b7280'
}

const summaryStyle: React.CSSProperties = {
  padding: '12px 24px',
  background: 'rgba(255, 255, 255, 0.5)',
  borderTop: '1px solid rgba(0, 0, 0, 0.06)'
}

const summaryItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
}

const summaryLabelStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: '#6b7280'
}

const summaryValueStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#1f2937'
}

// 전역 CSS 추가 (테이블 행 스타일)
const globalStyles = `
.table-row-even {
  background-color: rgba(255, 255, 255, 0.3) !important;
}
.table-row-odd {
  background-color: rgba(255, 255, 255, 0.1) !important;
}
.table-row-even:hover,
.table-row-odd:hover {
  background-color: rgba(255, 255, 255, 0.6) !important;
  transform: translateY(-1px);
  transition: all 0.2s ease;
}
`

// 스타일 추가
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style')
  styleElement.innerHTML = globalStyles
  document.head.appendChild(styleElement)
}

export default ICORankingTable
