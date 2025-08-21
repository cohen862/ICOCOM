/**
 * 공통 TypeScript 타입 정의
 * 프로젝트 전반에서 사용되는 공통 타입들을 정의합니다.
 */

// 기본 API 응답 구조
export interface BaseApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  timestamp?: string
}

// 페이지네이션 정보
export interface PaginationInfo {
  page: number
  page_size: number
  total_count: number
  total_pages: number
  has_next: boolean
  has_previous: boolean
}

// 페이지네이션이 포함된 API 응답
export interface PaginatedResponse<T> extends BaseApiResponse<T[]> {
  pagination: PaginationInfo
}

// 로딩 상태 관리
export interface LoadingState {
  isLoading: boolean
  error?: string | null
}

// 검색 파라미터
export interface SearchParams {
  query?: string
  page?: number
  page_size?: number
  sort_by?: string
  sort_order?: 'asc' | 'desc'
}

// 컴포넌트 기본 Props
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
  'data-testid'?: string
}

// 버튼 컴포넌트 타입
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'small' | 'medium' | 'large'

// 컬러 테마
export type ColorVariant = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'warning' 
  | 'danger' 
  | 'info'

// 화면 크기 브레이크포인트
export type ScreenSize = 'mobile' | 'tablet' | 'desktop' | 'large'

// 정렬 방향
export type SortDirection = 'asc' | 'desc'

// 필터 상태
export interface FilterState {
  isActive: boolean
  count: number
}

// 모달/다이얼로그 상태
export interface ModalState {
  isOpen: boolean
  title?: string
  content?: React.ReactNode
  size?: 'small' | 'medium' | 'large' | 'fullscreen'
}

// 알림/토스트 메시지 타입
export interface NotificationMessage {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
  autoClose?: boolean
}

// 차트 데이터 포인트
export interface ChartDataPoint {
  x: number | string | Date
  y: number
  label?: string
}

// 차트 색상 스키마
export interface ChartColors {
  primary: string
  secondary: string
  success: string
  danger: string
  warning: string
  info: string
}

// 이벤트 핸들러 타입들
export type ClickHandler<T = HTMLElement> = (event: React.MouseEvent<T>) => void
export type ChangeHandler<T = HTMLInputElement> = (event: React.ChangeEvent<T>) => void
export type SubmitHandler<T = HTMLFormElement> = (event: React.FormEvent<T>) => void

// 유틸리티 타입들
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>

// 환경 변수 타입
export interface EnvironmentConfig {
  NODE_ENV: 'development' | 'production' | 'test'
  API_BASE_URL: string
  COINGECKO_API_KEY?: string
  COINMARKETCAP_API_KEY?: string
}

// 로컬 스토리지 키들
export const LOCAL_STORAGE_KEYS = {
  USER_PREFERENCES: 'icocom_user_preferences',
  WISHLIST: 'icocom_wishlist',
  THEME: 'icocom_theme',
  LANGUAGE: 'icocom_language',
  RECENT_SEARCHES: 'icocom_recent_searches',
} as const

export type LocalStorageKey = typeof LOCAL_STORAGE_KEYS[keyof typeof LOCAL_STORAGE_KEYS]

// 테마 설정
export interface ThemeConfig {
  mode: 'light' | 'dark'
  primaryColor: string
  fontSize: 'small' | 'medium' | 'large'
  compactMode: boolean
}

// 사용자 설정
export interface UserPreferences {
  theme: ThemeConfig
  language: 'ko' | 'en'
  currency: 'USD' | 'KRW' | 'BTC' | 'ETH'
  notifications: {
    priceAlerts: boolean
    newICOs: boolean
    trendingUpdates: boolean
  }
}

// 에러 타입들
export interface ApiError {
  code: string
  message: string
  details?: any
}

export interface ValidationError {
  field: string
  message: string
}

// 폼 관련 타입들
export interface FormField<T = any> {
  value: T
  error?: string
  touched: boolean
  disabled?: boolean
}

export interface FormState<T extends Record<string, any> = Record<string, any>> {
  fields: {
    [K in keyof T]: FormField<T[K]>
  }
  isValid: boolean
  isSubmitting: boolean
  submitError?: string
}
