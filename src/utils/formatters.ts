/**
 * 데이터 포맷팅 유틸리티 함수들
 * 숫자, 날짜, 통화 등의 포맷팅을 담당
 */

import { CURRENCY_FORMATS } from './constants'

// 통화 포맷팅
export const formatCurrency = (
  value: number,
  currency: 'USD' | 'KRW' | 'BTC' | 'ETH' = 'USD',
  options: {
    showSymbol?: boolean
    compact?: boolean
    decimals?: number
  } = {}
): string => {
  const {
    showSymbol = true,
    compact = false,
    decimals
  } = options

  const format = CURRENCY_FORMATS[currency]
  const finalDecimals = decimals ?? format.decimals

  // 컴팩트 형식 (1.2K, 1.5M 등)
  if (compact && value >= 1000) {
    const compactValue = formatCompactNumber(value)
    return showSymbol ? `${format.symbol}${compactValue}` : compactValue
  }

  // 일반 형식
  const formatted = new Intl.NumberFormat(format.locale, {
    minimumFractionDigits: finalDecimals,
    maximumFractionDigits: finalDecimals
  }).format(value)

  return showSymbol ? `${format.symbol}${formatted}` : formatted
}

// 컴팩트 숫자 포맷팅 (1.2K, 1.5M, 2.1B 등)
export const formatCompactNumber = (value: number): string => {
  if (value < 1000) return value.toString()

  const units = [
    { value: 1e12, label: 'T' },
    { value: 1e9, label: 'B' },
    { value: 1e6, label: 'M' },
    { value: 1e3, label: 'K' }
  ]

  for (const unit of units) {
    if (value >= unit.value) {
      const formatted = (value / unit.value).toFixed(1)
      return `${formatted}${unit.label}`
    }
  }

  return value.toString()
}

// 퍼센트 포맷팅
export const formatPercentage = (
  value: number,
  options: {
    decimals?: number
    showSign?: boolean
    showSymbol?: boolean
  } = {}
): string => {
  const {
    decimals = 2,
    showSign = true,
    showSymbol = true
  } = options

  const sign = showSign && value > 0 ? '+' : ''
  const symbol = showSymbol ? '%' : ''
  const formatted = value.toFixed(decimals)

  return `${sign}${formatted}${symbol}`
}

// 가격 변동률 포맷팅 (색상 정보 포함)
export const formatPriceChange = (value: number): {
  formatted: string
  direction: 'up' | 'down' | 'neutral'
  color: string
} => {
  const direction = value > 0 ? 'up' : value < 0 ? 'down' : 'neutral'
  const colors = {
    up: '#10b981',
    down: '#ef4444',
    neutral: '#6b7280'
  }

  return {
    formatted: formatPercentage(value, { showSign: true }),
    direction,
    color: colors[direction]
  }
}

// 시가총액 포맷팅
export const formatMarketCap = (value: number): string => {
  return formatCurrency(value, 'USD', { compact: true })
}

// 거래량 포맷팅
export const formatVolume = (value: number): string => {
  return formatCurrency(value, 'USD', { compact: true })
}

// 날짜 포맷팅
export const formatDate = (
  date: Date | string,
  options: {
    format?: 'short' | 'medium' | 'long' | 'relative'
    locale?: string
  } = {}
): string => {
  const {
    format = 'medium',
    locale = 'ko-KR'
  } = options

  const dateObj = typeof date === 'string' ? new Date(date) : date

  switch (format) {
    case 'short':
      return dateObj.toLocaleDateString(locale, {
        year: '2-digit',
        month: 'numeric',
        day: 'numeric'
      })

    case 'medium':
      return dateObj.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })

    case 'long':
      return dateObj.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      })

    case 'relative':
      return formatRelativeTime(dateObj)

    default:
      return dateObj.toLocaleDateString(locale)
  }
}

// 상대적 시간 포맷팅 (1시간 전, 2일 전 등)
export const formatRelativeTime = (date: Date): string => {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  const intervals = [
    { label: '년', seconds: 31536000 },
    { label: '월', seconds: 2592000 },
    { label: '주', seconds: 604800 },
    { label: '일', seconds: 86400 },
    { label: '시간', seconds: 3600 },
    { label: '분', seconds: 60 }
  ]

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds)
    if (count >= 1) {
      return `${count}${interval.label} 전`
    }
  }

  return '방금 전'
}

// 시간 포맷팅 (HH:MM)
export const formatTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
}

// D-Day 포맷팅
export const formatDDay = (date: Date | string): string => {
  const targetDate = typeof date === 'string' ? new Date(date) : date
  const today = new Date()
  const diffTime = targetDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays > 0) {
    return `D-${diffDays}`
  } else if (diffDays === 0) {
    return 'D-Day'
  } else {
    return `D+${Math.abs(diffDays)}`
  }
}

// 문자열 줄임 처리
export const truncateText = (
  text: string,
  maxLength: number,
  options: {
    suffix?: string
    wordBoundary?: boolean
  } = {}
): string => {
  const { suffix = '...', wordBoundary = true } = options

  if (text.length <= maxLength) {
    return text
  }

  let truncated = text.slice(0, maxLength - suffix.length)

  if (wordBoundary) {
    const lastSpaceIndex = truncated.lastIndexOf(' ')
    if (lastSpaceIndex > 0) {
      truncated = truncated.slice(0, lastSpaceIndex)
    }
  }

  return truncated + suffix
}

// 토큰 심볼 포맷팅 (대문자로 변환)
export const formatTokenSymbol = (symbol: string): string => {
  return symbol.toUpperCase()
}

// 주소 포맷팅 (중간 부분을 ... 으로 생략)
export const formatAddress = (
  address: string,
  options: {
    startLength?: number
    endLength?: number
  } = {}
): string => {
  const { startLength = 6, endLength = 4 } = options

  if (address.length <= startLength + endLength) {
    return address
  }

  const start = address.slice(0, startLength)
  const end = address.slice(-endLength)
  return `${start}...${end}`
}

// 숫자 입력값 검증 및 포맷팅
export const formatNumberInput = (value: string): string => {
  // 숫자와 소수점만 허용
  const cleaned = value.replace(/[^0-9.]/g, '')
  
  // 소수점이 여러 개인 경우 첫 번째만 유지
  const parts = cleaned.split('.')
  if (parts.length > 2) {
    return parts[0] + '.' + parts.slice(1).join('')
  }
  
  return cleaned
}

// 파일 크기 포맷팅
export const formatFileSize = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let size = bytes
  let unitIndex = 0

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }

  return `${size.toFixed(1)} ${units[unitIndex]}`
}

// URL 검증 및 포맷팅
export const formatUrl = (url: string): string => {
  if (!url) return ''
  
  // http:// 또는 https://가 없으면 추가
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`
  }
  
  return url
}

// 소셜 미디어 핸들 포맷팅
export const formatSocialHandle = (handle: string, platform: 'twitter' | 'telegram'): string => {
  if (!handle) return ''
  
  const cleanHandle = handle.replace(/^@/, '')
  
  switch (platform) {
    case 'twitter':
      return `@${cleanHandle}`
    case 'telegram':
      return `@${cleanHandle}`
    default:
      return cleanHandle
  }
}
