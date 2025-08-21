/**
 * 상수 정의 파일
 * 프로젝트 전반에서 사용되는 상수값들을 관리
 */

import type { ICOCategory, ICOStatus } from '../types/ico'

// API 관련 상수
export const API_ENDPOINTS = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  COINGECKO_BASE: 'https://api.coingecko.com/api/v3',
  COINMARKETCAP_BASE: 'https://pro-api.coinmarketcap.com/v1',
  WEBSOCKET_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:3000/ws'
} as const

// 페이지네이션 상수
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  MOBILE_PAGE_SIZE: 10
} as const

// 캐시 TTL (Time To Live) 상수
export const CACHE_TTL = {
  PRICE_DATA: 5 * 60 * 1000,      // 5분
  ICO_LIST: 10 * 60 * 1000,       // 10분
  PROJECT_DETAIL: 30 * 60 * 1000, // 30분
  TRENDING: 2 * 60 * 1000          // 2분
} as const

// ICO 카테고리 레이블 매핑
export const ICO_CATEGORY_LABELS: Record<ICOCategory, string> = {
  defi: 'DeFi (탈중앙화 금융)',
  nft: 'NFT (대체 불가능한 토큰)',
  gaming: '게임',
  metaverse: '메타버스',
  ai: '인공지능',
  infrastructure: '인프라',
  social: '소셜 미디어',
  privacy: '프라이버시',
  exchange: '거래소',
  other: '기타'
}

// ICO 상태 레이블 매핑
export const ICO_STATUS_LABELS: Record<ICOStatus, string> = {
  upcoming: '출시 예정',
  active: '진행 중',
  ended: '종료됨',
  cancelled: '취소됨'
}

// 카테고리별 색상 매핑
export const CATEGORY_COLORS: Record<ICOCategory, string> = {
  defi: '#10b981',       // 초록색
  nft: '#8b5cf6',        // 보라색
  gaming: '#f59e0b',     // 주황색
  metaverse: '#ec4899',  // 핑크색
  ai: '#3b82f6',         // 파란색
  infrastructure: '#6b7280', // 회색
  social: '#14b8a6',     // 청록색
  privacy: '#374151',    // 진한 회색
  exchange: '#ef4444',   // 빨간색
  other: '#9ca3af'       // 연한 회색
}

// 상태별 색상 매핑
export const STATUS_COLORS: Record<ICOStatus, string> = {
  upcoming: '#3b82f6',   // 파란색
  active: '#10b981',     // 초록색
  ended: '#6b7280',      // 회색
  cancelled: '#ef4444'   // 빨간색
}

// 가격 변동 색상
export const PRICE_CHANGE_COLORS = {
  UP: '#10b981',         // 초록색 (상승)
  DOWN: '#ef4444',       // 빨간색 (하락)
  NEUTRAL: '#6b7280'     // 회색 (변동없음)
} as const

// 차트 색상 스키마
export const CHART_COLORS = {
  PRIMARY: '#1a365d',
  SECONDARY: '#2d3748',
  SUCCESS: '#10b981',
  DANGER: '#ef4444',
  WARNING: '#f59e0b',
  INFO: '#3b82f6',
  GRID: '#e5e7eb',
  TOOLTIP_BG: '#1f2937',
  TOOLTIP_TEXT: '#ffffff'
} as const

// 정렬 옵션
export const SORT_OPTIONS = [
  { key: 'name', label: '이름순' },
  { key: 'price', label: '가격순' },
  { key: 'change_24h', label: '24시간 변동률' },
  { key: 'market_cap', label: '시가총액' },
  { key: 'volume_24h', label: '거래량' },
  { key: 'created_at', label: '등록일' }
] as const

// 통화 포맷 옵션
export const CURRENCY_FORMATS = {
  USD: {
    symbol: '$',
    code: 'USD',
    locale: 'en-US',
    decimals: 2
  },
  KRW: {
    symbol: '₩',
    code: 'KRW',
    locale: 'ko-KR',
    decimals: 0
  },
  BTC: {
    symbol: '₿',
    code: 'BTC',
    locale: 'en-US',
    decimals: 8
  },
  ETH: {
    symbol: 'Ξ',
    code: 'ETH',
    locale: 'en-US',
    decimals: 6
  }
} as const

// 이미지 플레이스홀더 URL
export const PLACEHOLDER_IMAGES = {
  LOGO: 'https://via.placeholder.com/64x64/1a365d/ffffff?text=ICO',
  AVATAR: 'https://via.placeholder.com/40x40/6b7280/ffffff?text=U',
  BANNER: 'https://via.placeholder.com/1200x300/f3f4f6/1a365d?text=ICO+Banner',
  CHART: 'https://via.placeholder.com/400x200/f8fafc/6b7280?text=Chart'
} as const

// 애니메이션 지속시간
export const ANIMATION_DURATION = {
  FAST: 150,
  DEFAULT: 300,
  SLOW: 500
} as const

// 브레이크포인트 (px)
export const BREAKPOINTS = {
  MOBILE: 640,
  TABLET: 768,
  DESKTOP: 1024,
  LARGE: 1280
} as const

// 로컬 스토리지 키
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'icocom_user_preferences',
  WISHLIST: 'icocom_wishlist',
  RECENT_SEARCHES: 'icocom_recent_searches',
  THEME: 'icocom_theme',
  LANGUAGE: 'icocom_language',
  AUTH_TOKEN: 'icocom_auth_token',
  REFRESH_TOKEN: 'icocom_refresh_token'
} as const

// API 오류 코드
export const API_ERROR_CODES = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  RATE_LIMITED: 'RATE_LIMITED',
  SERVER_ERROR: 'SERVER_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR'
} as const

// 성공 메시지
export const SUCCESS_MESSAGES = {
  WISHLIST_ADDED: 'ICO 프로젝트가 위시리스트에 추가되었습니다.',
  WISHLIST_REMOVED: 'ICO 프로젝트가 위시리스트에서 제거되었습니다.',
  PROFILE_UPDATED: '프로필이 성공적으로 업데이트되었습니다.',
  PREFERENCES_SAVED: '설정이 저장되었습니다.'
} as const

// 오류 메시지
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '네트워크 연결을 확인해주세요.',
  SERVER_ERROR: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
  UNAUTHORIZED: '로그인이 필요합니다.',
  FORBIDDEN: '접근 권한이 없습니다.',
  NOT_FOUND: '요청한 정보를 찾을 수 없습니다.',
  VALIDATION_ERROR: '입력된 정보를 확인해주세요.',
  RATE_LIMITED: '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.'
} as const

// 기본 설정값
export const DEFAULT_SETTINGS = {
  THEME: 'light' as const,
  LANGUAGE: 'ko' as const,
  CURRENCY: 'USD' as const,
  PAGE_SIZE: 20,
  NOTIFICATIONS: {
    price_alerts: true,
    new_ico_alerts: true,
    trending_alerts: false,
    portfolio_updates: true,
    newsletter: false
  }
} as const

// 검증 규칙
export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 20,
  BIO_MAX_LENGTH: 500
} as const
