/**
 * ICOList 컴포넌트
 * ICO 프로젝트 목록을 그리드 형태로 표시
 * 필터링, 정렬, 페이지네이션 기능 포함
 */

import React, { useState, useEffect, useMemo } from 'react'
import { Row, Col, Input, Select, Button, Empty, Spin, message } from 'antd'
import { 
  SearchOutlined, 
  FilterOutlined,
  ReloadOutlined,
  LayoutOutlined,
  UnorderedListOutlined
} from '@ant-design/icons'
import ICOCard from './ICOCard'
import LoadingSpinner from '../ui/LoadingSpinner'
import type { ICOListItem, ICOFilterOptions} from '../../types/ico'
import { getICOList, searchICOs } from '../../services/icoService'
import { ICO_CATEGORY_LABELS, ICO_STATUS_LABELS, SORT_OPTIONS } from '../../utils/constants'

// 타입 정의
interface ICOListProps {
  projects?: ICOListItem[] // 직접 전달받은 프로젝트 목록
  showFilters?: boolean
  showSearch?: boolean
  showSort?: boolean
  pageSize?: number
  layout?: 'grid' | 'list'
  onProjectClick?: (project: ICOListItem) => void
  onWishlistToggle?: (projectId: string, isAdded: boolean) => void
  className?: string
}

interface ListState {
  projects: ICOListItem[]
  loading: boolean
  searchQuery: string
  filters: ICOFilterOptions
  currentPage: number
  totalCount: number
  hasMore: boolean
  viewMode: 'grid' | 'list'
}

/**
 * ICOList 컴포넌트
 * ICO 프로젝트들을 목록으로 표시하고 관리
 */
const ICOList: React.FC<ICOListProps> = ({
  projects: externalProjects,
  showFilters = true,
  showSearch = true,
  showSort = true,
  pageSize = 12,
  layout = 'grid',
  onProjectClick,
  onWishlistToggle,
  className = ''
}) => {

  // 상태 관리
  const [state, setState] = useState<ListState>({
    projects: [],
    loading: true,
    searchQuery: '',
    filters: {},
    currentPage: 1,
    totalCount: 0,
    hasMore: false,
    viewMode: layout
  })

  // 외부에서 전달받은 프로젝트가 있으면 사용
  const displayProjects = externalProjects || state.projects
  const displayTotalCount = externalProjects ? externalProjects.length : state.totalCount

  // 위시리스트 상태 (임시 - 추후 전역 상태로 이동)
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())

  // 필터 옵션들
  const categoryOptions = Object.entries(ICO_CATEGORY_LABELS).map(([key, label]) => ({
    label,
    value: key
  }))

  const statusOptions = Object.entries(ICO_STATUS_LABELS).map(([key, label]) => ({
    label,
    value: key
  }))

  // ICO 데이터 로드
  const loadICOData = async (reset: boolean = false) => {
    try {
      setState(prev => ({ ...prev, loading: true }))

      const params = {
        page: reset ? 1 : state.currentPage,
        page_size: pageSize,
        search: state.searchQuery,
        filters: state.filters
      }

      const response = await getICOList(params)

      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          projects: reset ? response.data!.projects : [...prev.projects, ...response.data!.projects],
          totalCount: response.data!.total_count,
          hasMore: response.data!.has_next,
          currentPage: reset ? 1 : prev.currentPage,
          loading: false
        }))
      } else {
        message.error(response.error || 'ICO 목록을 불러오는데 실패했습니다.')
        setState(prev => ({ ...prev, loading: false }))
      }
    } catch (error) {
      console.error('Error loading ICO data:', error)
      message.error('네트워크 오류가 발생했습니다.')
      setState(prev => ({ ...prev, loading: false }))
    }
  }

  // 검색 처리
  const handleSearch = async (query: string) => {
    setState(prev => ({ ...prev, searchQuery: query }))
    
    if (query.trim()) {
      // 실시간 검색
      try {
        const response = await searchICOs({ query, limit: 20 })
        if (response.success && response.data) {
          setState(prev => ({
            ...prev,
            projects: response.data!,
            totalCount: response.data!.length,
            hasMore: false,
            currentPage: 1
          }))
        }
      } catch (error) {
        console.error('Search error:', error)
      }
    } else {
      // 검색어가 없으면 전체 목록 로드
      loadICOData(true)
    }
  }

  // 필터 변경 처리
  const handleFilterChange = (key: keyof ICOFilterOptions, value: any) => {
    setState(prev => ({
      ...prev,
      filters: { ...prev.filters, [key]: value },
      currentPage: 1
    }))
  }

  // 필터 초기화
  const handleFilterReset = () => {
    setState(prev => ({
      ...prev,
      filters: {},
      searchQuery: '',
      currentPage: 1
    }))
  }

  // 더 보기 (페이지네이션)
  const handleLoadMore = () => {
    setState(prev => ({
      ...prev,
      currentPage: prev.currentPage + 1
    }))
  }

  // 보기 모드 변경
  const handleViewModeChange = (mode: 'grid' | 'list') => {
    setState(prev => ({ ...prev, viewMode: mode }))
  }

  // 위시리스트 토글
  const handleWishlistToggle = (projectId: string, isAdded: boolean) => {
    const newWishlist = new Set(wishlist)
    if (isAdded) {
      newWishlist.add(projectId)
      message.success('위시리스트에 추가되었습니다.')
    } else {
      newWishlist.delete(projectId)
      message.success('위시리스트에서 제거되었습니다.')
    }
    setWishlist(newWishlist)
    onWishlistToggle?.(projectId, isAdded)
  }

  // 초기 로드 및 필터/검색 변경시 재로드
  useEffect(() => {
    loadICOData(true)
  }, [state.filters])

  useEffect(() => {
    if (state.currentPage > 1) {
      loadICOData(false)
    }
  }, [state.currentPage])

  // 그리드 설정
  const gridConfig = useMemo(() => {
    if (state.viewMode === 'list') {
      return { xs: 24, sm: 24, md: 24, lg: 24, xl: 24 }
    }
    return { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 }
  }, [state.viewMode])

  return (
    <div className={className} style={containerStyle}>
      {/* 검색 및 필터 영역 */}
      {(showSearch || showFilters || showSort) && (
        <div style={filterSectionStyle}>
          <Row gutter={[16, 16]} align="middle">
            {/* 검색 */}
            {showSearch && (
              <Col xs={24} sm={12} md={8}>
                <Input
                  placeholder="ICO 프로젝트, 토큰 검색..."
                  prefix={<SearchOutlined />}
                  value={state.searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  allowClear
                  size="large"
                />
              </Col>
            )}

            {/* 카테고리 필터 */}
            {showFilters && (
              <Col xs={24} sm={12} md={4}>
                <Select
                  placeholder="카테고리"
                  mode="multiple"
                  allowClear
                  value={state.filters.category}
                  onChange={(value) => handleFilterChange('category', value)}
                  options={categoryOptions}
                  size="large"
                  style={{ width: '100%' }}
                />
              </Col>
            )}

            {/* 상태 필터 */}
            {showFilters && (
              <Col xs={24} sm={12} md={4}>
                <Select
                  placeholder="상태"
                  mode="multiple"
                  allowClear
                  value={state.filters.status}
                  onChange={(value) => handleFilterChange('status', value)}
                  options={statusOptions}
                  size="large"
                  style={{ width: '100%' }}
                />
              </Col>
            )}

            {/* 정렬 */}
            {showSort && (
              <Col xs={24} sm={12} md={4}>
                <Select
                  placeholder="정렬"
                  value={state.filters.sort_by}
                  onChange={(value) => handleFilterChange('sort_by', value)}
                  allowClear
                  size="large"
                  style={{ width: '100%' }}
                >
                  {SORT_OPTIONS.map(option => (
                    <Select.Option key={option.key} value={option.key}>
                      {option.label}
                    </Select.Option>
                  ))}
                </Select>
              </Col>
            )}

            {/* 액션 버튼들 */}
            <Col xs={24} sm={12} md={4}>
              <div style={actionButtonsStyle}>
                {/* 보기 모드 전환 */}
                <Button.Group>
                  <Button
                    icon={<LayoutOutlined />}
                    onClick={() => handleViewModeChange('grid')}
                    type={state.viewMode === 'grid' ? 'primary' : 'default'}
                  />
                  <Button
                    icon={<UnorderedListOutlined />}
                    onClick={() => handleViewModeChange('list')}
                    type={state.viewMode === 'list' ? 'primary' : 'default'}
                  />
                </Button.Group>

                {/* 새로고침 */}
                <Button
                  icon={<ReloadOutlined />}
                  onClick={() => loadICOData(true)}
                  loading={state.loading}
                />

                {/* 필터 초기화 */}
                <Button
                  icon={<FilterOutlined />}
                  onClick={handleFilterReset}
                  disabled={Object.keys(state.filters).length === 0 && !state.searchQuery}
                >
                  초기화
                </Button>
              </div>
            </Col>
          </Row>
        </div>
      )}

      {/* 결과 통계 */}
      <div style={statsStyle}>
        <span style={statsTextStyle}>
          총 <strong>{displayTotalCount.toLocaleString()}</strong>개의 ICO 프로젝트
        </span>
        {state.searchQuery && (
          <span style={searchInfoStyle}>
            '<strong>{state.searchQuery}</strong>' 검색 결과
          </span>
        )}
      </div>

      {/* ICO 프로젝트 목록 */}
      {state.loading && state.projects.length === 0 ? (
        <LoadingSpinner text="ICO 데이터를 불러오는 중..." />
      ) : state.projects.length === 0 ? (
        <Empty
          description="검색 조건에 맞는 ICO 프로젝트가 없습니다."
          style={emptyStyle}
        />
      ) : (
        <div style={listContainerStyle}>
          <Row gutter={[16, 16]}>
            {displayProjects.map((project) => (
              <Col key={project.id} {...gridConfig}>
                <ICOCard
                  project={project}
                  onClick={onProjectClick}
                  onWishlistToggle={handleWishlistToggle}
                  isInWishlist={wishlist.has(project.id)}
                  size={state.viewMode === 'list' ? 'compact' : 'default'}
                />
              </Col>
            ))}
          </Row>

          {/* 더 보기 버튼 */}
          {state.hasMore && !externalProjects && (
            <div style={loadMoreStyle}>
              <Button
                type="primary"
                size="large"
                onClick={handleLoadMore}
                loading={state.loading}
                style={loadMoreButtonStyle}
              >
                더 보기 ({displayProjects.length} / {displayTotalCount})
              </Button>
            </div>
          )}

          {/* 로딩 스피너 (더 보기 시) */}
          {state.loading && displayProjects.length > 0 && !externalProjects && (
            <div style={loadingMoreStyle}>
              <Spin size="large" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  padding: '0',
  minHeight: '400px'
}

const filterSectionStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '24px',
  borderRadius: '12px',
  marginBottom: '24px',
  border: '1px solid #e5e7eb'
}

const actionButtonsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
  justifyContent: 'flex-end'
}

const statsStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
  padding: '0 4px'
}

const statsTextStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#6b7280'
}

const searchInfoStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: '#1a365d'
}

const listContainerStyle: React.CSSProperties = {
  minHeight: '300px'
}

const emptyStyle: React.CSSProperties = {
  padding: '60px 20px',
  backgroundColor: 'white',
  borderRadius: '12px',
  border: '1px solid #e5e7eb'
}

const loadMoreStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '32px',
  padding: '20px'
}

const loadMoreButtonStyle: React.CSSProperties = {
  backgroundColor: '#1a365d',
  borderColor: '#1a365d',
  borderRadius: '8px',
  padding: '0 32px',
  height: '48px',
  fontSize: '1rem'
}

const loadingMoreStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '20px'
}

export default ICOList
