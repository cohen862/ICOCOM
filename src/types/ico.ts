/**
 * ICO 관련 TypeScript 타입 정의
 * 이 파일은 ICO 데이터 구조를 정의하여 타입 안정성을 보장합니다.
 */

// ICO 프로젝트의 카테고리 분류
export type ICOCategory = 
  | 'defi'          // 탈중앙화 금융
  | 'nft'           // 대체 불가능한 토큰
  | 'gaming'        // 게임
  | 'metaverse'     // 메타버스
  | 'ai'            // 인공지능
  | 'infrastructure' // 인프라스트럭처
  | 'social'        // 소셜 미디어
  | 'privacy'       // 프라이버시
  | 'exchange'      // 거래소
  | 'other'         // 기타

// ICO 프로젝트의 현재 상태
export type ICOStatus = 
  | 'upcoming'      // 출시 예정
  | 'active'        // 진행 중
  | 'ended'         // 종료됨
  | 'cancelled'     // 취소됨

// 가격 변동 방향 (24시간 기준)
export type PriceChangeDirection = 'up' | 'down' | 'neutral'

// 메인 ICO 프로젝트 인터페이스
export interface ICOProject {
  // 기본 정보
  id: string                    // 고유 식별자
  name: string                  // 프로젝트 이름
  symbol: string                // 토큰 심볼 (예: BTC, ETH)
  description: string           // 프로젝트 설명
  category: ICOCategory         // 프로젝트 카테고리
  status: ICOStatus            // 현재 상태
  
  // 가격 정보
  price: number                 // 현재 가격 (USD)
  change_24h: number           // 24시간 변동 금액
  change_percentage_24h: number // 24시간 변동률 (%)
  price_direction: PriceChangeDirection // 변동 방향
  
  // 시장 정보
  market_cap: number           // 시가총액
  volume_24h: number          // 24시간 거래량
  total_supply: number        // 총 발행량
  circulating_supply: number  // 유통량
  
  // ICO 정보
  token_price: number         // ICO 토큰 가격
  soft_cap: number           // 소프트 캡 (최소 목표 금액)
  hard_cap: number           // 하드 캡 (최대 목표 금액)
  raised_amount: number      // 현재까지 모금된 금액
  start_date: Date           // ICO 시작일
  end_date: Date             // ICO 종료일
  
  // 추가 정보
  website: string            // 공식 웹사이트
  whitepaper: string        // 백서 URL
  logo_url: string          // 로고 이미지 URL
  rating: number            // 평점 (1-5)
  is_trending: boolean      // 트렌딩 여부
  is_featured: boolean      // 추천 프로젝트 여부
  
  // 메타데이터
  created_at: Date          // 등록일
  updated_at: Date          // 마지막 업데이트일
}

// ICO 리스트 아이템 (간소화된 버전)
export interface ICOListItem {
  id: string
  name: string
  symbol: string
  price: number
  change_percentage_24h: number
  price_direction: PriceChangeDirection
  market_cap: number
  logo_url: string
  category: ICOCategory
  status: ICOStatus
  is_trending: boolean
}

// 트렌딩 ICO 아이템
export interface TrendingICO {
  id: string
  name: string
  symbol: string
  change_percentage_24h: number
  logo_url: string
  rank: number               // 트렌딩 순위
}

// ICO 검색 필터 옵션
export interface ICOFilterOptions {
  category?: ICOCategory[]
  status?: ICOStatus[]
  price_min?: number
  price_max?: number
  market_cap_min?: number
  market_cap_max?: number
  sort_by?: 'name' | 'price' | 'change_24h' | 'market_cap' | 'volume_24h'
  sort_order?: 'asc' | 'desc'
}

// ICO 검색 결과
export interface ICOSearchResult {
  projects: ICOListItem[]
  total_count: number
  page: number
  page_size: number
  has_next: boolean
  has_previous: boolean
}

// 가격 히스토리 데이터 포인트
export interface PriceHistoryPoint {
  timestamp: Date
  price: number
  volume: number
}

// ICO 상세 정보 (추가 데이터 포함)
export interface ICODetailInfo extends ICOProject {
  price_history: PriceHistoryPoint[]  // 가격 히스토리 (차트용)
  team_members: TeamMember[]          // 팀 멤버 정보
  social_links: SocialLinks           // 소셜 미디어 링크
  roadmap: RoadmapItem[]             // 로드맵
}

// 팀 멤버 정보
export interface TeamMember {
  id: string
  name: string
  role: string
  avatar_url: string
  linkedin?: string
  twitter?: string
}

// 소셜 미디어 링크
export interface SocialLinks {
  twitter?: string
  telegram?: string
  discord?: string
  reddit?: string
  medium?: string
  github?: string
}

// 로드맵 아이템
export interface RoadmapItem {
  id: string
  title: string
  description: string
  date: Date
  status: 'completed' | 'in_progress' | 'planned'
}

// API 응답 타입들
export interface ICOListResponse {
  success: boolean
  data: ICOSearchResult
  message?: string
}

export interface ICODetailResponse {
  success: boolean
  data: ICODetailInfo
  message?: string
}

// 유틸리티 타입들
export type ICOSortField = ICOFilterOptions['sort_by']
export type ICOSortOrder = ICOFilterOptions['sort_order']

// 컴포넌트 Props 타입들
export interface ICOCardProps {
  project: ICOListItem
  onClick?: (project: ICOListItem) => void
}

export interface ICOListProps {
  projects: ICOListItem[]
  loading?: boolean
  onProjectClick?: (project: ICOListItem) => void
  onLoadMore?: () => void
  hasMore?: boolean
}

export interface TrendingListProps {
  trending: TrendingICO[]
  loading?: boolean
}
