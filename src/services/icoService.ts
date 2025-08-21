/**
 * ICO 서비스
 * ICO 데이터 관련 API 호출을 담당하는 서비스 레이어
 * 현재는 임시 데이터를 반환하지만, 추후 실제 API 연동 시 이 파일만 수정하면 됨
 */

import type { 
  ICOProject, 
  ICOListItem, 
  TrendingICO, 
  ICOSearchResult,
  ICOFilterOptions,
  ICOCategory,
  ICOStatus
} from '../types/ico'
import type { BaseApiResponse } from '../types/common'
import {
  mockICOProjects,
  mockICOListItems,
  mockTrendingICOs,
  generateRandomICOData,
  getPaginatedICOData,
  searchICOData,
  filterICOData
} from '../data/mockICOData'

// API 응답 시뮬레이션을 위한 지연 함수
const simulateApiDelay = (ms: number = 500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 성공 응답 생성 함수
const createSuccessResponse = <T>(data: T): BaseApiResponse<T> => ({
  success: true,
  data,
  timestamp: new Date().toISOString()
})

// 오류 응답 생성 함수
const createErrorResponse = <T = any>(message: string): BaseApiResponse<T> => ({
  success: false,
  data: undefined as any,
  error: message,
  timestamp: new Date().toISOString()
})

/**
 * ICO 목록 조회
 * 페이지네이션, 검색, 필터링 지원
 */
export const getICOList = async (params: {
  page?: number
  page_size?: number
  search?: string
  filters?: ICOFilterOptions
}): Promise<BaseApiResponse<ICOSearchResult>> => {
  try {
    await simulateApiDelay()

    const {
      page = 1,
      page_size = 20,
      search = '',
      filters = {}
    } = params

    // 더 많은 데이터가 필요한 경우 추가 생성
    let allData = [...mockICOListItems]
    if (allData.length < page_size * 3) {
      const additionalData = generateRandomICOData(50)
      allData = [...allData, ...additionalData]
    }

    // 검색 적용
    let filteredData = search ? searchICOData(search, allData) : allData

    // 필터링 적용
    if (Object.keys(filters).length > 0) {
      filteredData = filterICOData({
        categories: filters.category,
        statuses: filters.status,
        priceRange: filters.price_min && filters.price_max 
          ? [filters.price_min, filters.price_max] 
          : undefined,
        marketCapRange: filters.market_cap_min && filters.market_cap_max 
          ? [filters.market_cap_min, filters.market_cap_max] 
          : undefined
      }, filteredData)
    }

    // 정렬 적용
    if (filters.sort_by) {
      filteredData.sort((a, b) => {
        const aValue = a[filters.sort_by as keyof ICOListItem] as number
        const bValue = b[filters.sort_by as keyof ICOListItem] as number
        
        if (filters.sort_order === 'desc') {
          return bValue - aValue
        }
        return aValue - bValue
      })
    }

    // 페이지네이션 적용
    const paginatedResult = getPaginatedICOData(page, page_size, filteredData)

    const result: ICOSearchResult = {
      projects: paginatedResult.items,
      total_count: paginatedResult.pagination.total_count,
      page: paginatedResult.pagination.page,
      page_size: paginatedResult.pagination.page_size,
      has_next: paginatedResult.pagination.has_next,
      has_previous: paginatedResult.pagination.has_previous
    }

    return createSuccessResponse(result)

  } catch (error) {
    console.error('Error fetching ICO list:', error)
    return createErrorResponse('ICO 목록을 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * ICO 상세 정보 조회
 */
export const getICODetail = async (projectId: string): Promise<BaseApiResponse<ICOProject>> => {
  try {
    await simulateApiDelay()

    const project = mockICOProjects.find(p => p.id === projectId)
    
    if (!project) {
      return createErrorResponse('해당 ICO 프로젝트를 찾을 수 없습니다.')
    }

    return createSuccessResponse(project)

  } catch (error) {
    console.error('Error fetching ICO detail:', error)
    return createErrorResponse('ICO 상세 정보를 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * 트렌딩 ICO 목록 조회
 */
export const getTrendingICOs = async (): Promise<BaseApiResponse<TrendingICO[]>> => {
  try {
    await simulateApiDelay(300)

    return createSuccessResponse(mockTrendingICOs)

  } catch (error) {
    console.error('Error fetching trending ICOs:', error)
    return createErrorResponse('트렌딩 ICO 목록을 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * ICO 검색
 */
export const searchICOs = async (params: {
  query: string
  limit?: number
  categories?: ICOCategory[]
}): Promise<BaseApiResponse<ICOListItem[]>> => {
  try {
    await simulateApiDelay(200)

    const { query, limit = 10, categories } = params

    if (!query.trim()) {
      return createSuccessResponse([])
    }

    let results = searchICOData(query)

    // 카테고리 필터 적용
    if (categories && categories.length > 0) {
      results = results.filter(item => categories.includes(item.category))
    }

    // 제한 개수 적용
    results = results.slice(0, limit)

    return createSuccessResponse(results)

  } catch (error) {
    console.error('Error searching ICOs:', error)
    return createErrorResponse('ICO 검색 중 오류가 발생했습니다.')
  }
}

/**
 * 카테고리별 ICO 개수 조회
 */
export const getCategoryStats = async (): Promise<BaseApiResponse<Record<ICOCategory, number>>> => {
  try {
    await simulateApiDelay(200)

    const stats: Record<ICOCategory, number> = {
      defi: 0,
      nft: 0,
      gaming: 0,
      metaverse: 0,
      ai: 0,
      infrastructure: 0,
      social: 0,
      privacy: 0,
      exchange: 0,
      other: 0
    }

    mockICOListItems.forEach(item => {
      stats[item.category]++
    })

    return createSuccessResponse(stats)

  } catch (error) {
    console.error('Error fetching category stats:', error)
    return createErrorResponse('카테고리 통계를 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * 새로운 ICO 목록 조회 (최근 등록순)
 */
export const getNewICOs = async (limit: number = 5): Promise<BaseApiResponse<ICOListItem[]>> => {
  try {
    await simulateApiDelay(300)

    // 최근 등록순으로 정렬
    const sortedProjects = [...mockICOListItems].sort((a, b) => {
      // 임시로 ID 순서로 정렬 (실제로는 created_at 사용)
      return b.id.localeCompare(a.id)
    })

    const newICOs = sortedProjects.slice(0, limit)

    return createSuccessResponse(newICOs)

  } catch (error) {
    console.error('Error fetching new ICOs:', error)
    return createErrorResponse('신규 ICO 목록을 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * ICO 상태별 개수 조회
 */
export const getStatusStats = async (): Promise<BaseApiResponse<Record<ICOStatus, number>>> => {
  try {
    await simulateApiDelay(200)

    const stats: Record<ICOStatus, number> = {
      upcoming: 0,
      active: 0,
      ended: 0,
      cancelled: 0
    }

    mockICOListItems.forEach(item => {
      stats[item.status]++
    })

    return createSuccessResponse(stats)

  } catch (error) {
    console.error('Error fetching status stats:', error)
    return createErrorResponse('상태별 통계를 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * 추천 ICO 목록 조회
 */
export const getFeaturedICOs = async (limit: number = 6): Promise<BaseApiResponse<ICOListItem[]>> => {
  try {
    await simulateApiDelay(300)

    // is_featured가 true인 프로젝트들 중에서 선택
    const featuredProjects = mockICOProjects
      .filter(project => project.is_featured)
      .map(project => mockICOListItems.find(item => item.id === project.id))
      .filter(Boolean) as ICOListItem[]

    const result = featuredProjects.slice(0, limit)

    return createSuccessResponse(result)

  } catch (error) {
    console.error('Error fetching featured ICOs:', error)
    return createErrorResponse('추천 ICO 목록을 불러오는 중 오류가 발생했습니다.')
  }
}

/**
 * ICO 가격 업데이트 시뮬레이션
 * 실시간 가격 변동을 시뮬레이션
 */
export const simulatePriceUpdate = (projectId: string): ICOListItem | null => {
  const project = mockICOListItems.find(p => p.id === projectId)
  if (!project) return null

  // 가격 변동 시뮬레이션 (-2% ~ +2%)
  const changePercent = (Math.random() - 0.5) * 4
  const newPrice = project.price * (1 + changePercent / 100)
  
  // 24시간 변동률도 업데이트
  const new24hChange = project.change_percentage_24h + changePercent
  
  const updatedProject: ICOListItem = {
    ...project,
    price: Number(newPrice.toFixed(6)),
    change_percentage_24h: Number(new24hChange.toFixed(2)),
    price_direction: new24hChange > 0.5 ? 'up' : new24hChange < -0.5 ? 'down' : 'neutral'
  }

  // 실제 데이터 업데이트 (메모리상에서)
  const index = mockICOListItems.findIndex(p => p.id === projectId)
  if (index !== -1) {
    mockICOListItems[index] = updatedProject
  }

  return updatedProject
}

/**
 * 모든 ICO 가격 일괄 업데이트
 */
export const updateAllPrices = (): void => {
  mockICOListItems.forEach(project => {
    simulatePriceUpdate(project.id)
  })
}

// 실시간 가격 업데이트를 위한 간격 설정 (개발용)
let priceUpdateInterval: NodeJS.Timeout | null = null

export const startPriceUpdates = (intervalMs: number = 10000): void => {
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval)
  }
  
  priceUpdateInterval = setInterval(() => {
    updateAllPrices()
    console.log('가격 데이터 업데이트됨:', new Date().toLocaleTimeString())
  }, intervalMs)
}

export const stopPriceUpdates = (): void => {
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval)
    priceUpdateInterval = null
  }
}
