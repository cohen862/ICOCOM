/**
 * Footer 컴포넌트
 * 웹사이트 하단에 위치하는 푸터
 * 회사 정보, 링크, 소셜 미디어, 저작권 정보 등을 포함
 */

import React from 'react'
import { Button } from 'antd'
import {
  TwitterOutlined,
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  HeartFilled
} from '@ant-design/icons'

// 타입 정의
interface FooterProps {
  onLinkClick?: (key: string) => void
}

interface FooterLink {
  key: string
  label: string
  href?: string
}

interface FooterSection {
  title: string
  links: FooterLink[]
}

/**
 * Footer 컴포넌트
 * 정보 제공 및 네비게이션을 위한 하단 영역
 */
const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  
  // 푸터 섹션 데이터
  const footerSections: FooterSection[] = [
    {
      title: '서비스',
      links: [
        { key: 'ico-list', label: 'ICO 목록' },
        { key: 'trending', label: '트렌딩' },
        { key: 'new-icos', label: '신규 ICO' },
        { key: 'ended-icos', label: '종료된 ICO' }
      ]
    },
    {
      title: '정보',
      links: [
        { key: 'about', label: '서비스 소개' },
        { key: 'how-it-works', label: '이용 방법' },
        { key: 'faq', label: '자주 묻는 질문' },
        { key: 'blog', label: '블로그' }
      ]
    },
    {
      title: '정책',
      links: [
        { key: 'terms', label: '이용약관' },
        { key: 'privacy', label: '개인정보처리방침' },
        { key: 'disclaimer', label: '면책조항' },
        { key: 'cookie-policy', label: '쿠키 정책' }
      ]
    },
    {
      title: '지원',
      links: [
        { key: 'contact', label: '문의하기' },
        { key: 'support', label: '고객지원' },
        { key: 'api-docs', label: 'API 문서' },
        { key: 'developers', label: '개발자' }
      ]
    }
  ]

  // 소셜 미디어 링크
  const socialLinks = [
    {
      key: 'twitter',
      icon: <TwitterOutlined />,
      label: 'Twitter',
      url: 'https://twitter.com/icocom'
    },
    {
      key: 'github',
      icon: <GithubOutlined />,
      label: 'GitHub',
      url: 'https://github.com/icocom'
    },
    {
      key: 'linkedin',
      icon: <LinkedinOutlined />,
      label: 'LinkedIn',
      url: 'https://linkedin.com/company/icocom'
    },
    {
      key: 'email',
      icon: <MailOutlined />,
      label: 'Email',
      url: 'mailto:contact@icocom.io'
    }
  ]

  // 링크 클릭 처리
  const handleLinkClick = (key: string, href?: string) => {
    if (href && href.startsWith('http')) {
      // 외부 링크는 새 탭에서 열기
      window.open(href, '_blank', 'noopener,noreferrer')
    } else if (href && href.startsWith('mailto:')) {
      // 이메일 링크 처리
      window.location.href = href
    } else {
      // 내부 링크는 라우터로 처리
      onLinkClick?.(key)
    }
  }

  return (
    <footer style={footerStyle}>
      {/* 메인 푸터 영역 */}
      <div style={containerStyle}>
        {/* 상단 영역: 로고와 섹션들 */}
        <div style={topSectionStyle} className="footer-top-section">
          {/* 좌측: 로고 및 설명 */}
          <div style={brandSectionStyle}>
            <div style={logoAreaStyle}>
              <h3 style={logoTitleStyle}>ICOCOM</h3>
              <p style={logoDescriptionStyle}>
                신뢰할 수 있는 ICO 정보와 실시간 가격 데이터를 제공하는 
                종합 정보 플랫폼입니다.
              </p>
            </div>

            {/* 소셜 미디어 링크 */}
            <div style={socialLinksStyle}>
              <p style={socialTitleStyle}>팔로우하기</p>
              <div style={socialButtonsStyle}>
                {socialLinks.map(social => (
                  <Button
                    key={social.key}
                    type="text"
                    icon={social.icon}
                    size="large"
                    style={socialButtonStyle}
                    onClick={() => handleLinkClick(social.key, social.url)}
                    title={social.label}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 우측: 링크 섹션들 */}
          <div style={linksSectionStyle} className="footer-links-section">
            {footerSections.map(section => (
              <div key={section.title} style={linkColumnStyle}>
                <h4 style={sectionTitleStyle}>{section.title}</h4>
                <ul style={linkListStyle}>
                  {section.links.map(link => (
                    <li key={link.key} style={linkItemStyle}>
                      <button
                        style={linkButtonStyle}
                        onClick={() => handleLinkClick(link.key, link.href)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#1a365d'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = '#6b7280'
                        }}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 구분선 */}
        <div style={dividerStyle}></div>

        {/* 하단 영역: 저작권 및 추가 정보 */}
        <div style={bottomSectionStyle} className="footer-bottom-section">
          <div style={copyrightStyle}>
            <p style={copyrightTextStyle}>
              © 2025 ICOCOM. All rights reserved.
            </p>
            <p style={disclaimerStyle}>
              투자에는 위험이 따릅니다. 투자 결정은 신중히 하시기 바랍니다.
            </p>
          </div>

          <div style={extraInfoStyle} className="footer-extra-info">
            <span style={madeWithLoveStyle}>
              Made with <HeartFilled style={{ color: '#e53e3e', margin: '0 2px' }} /> in Korea
            </span>
            <div style={versionInfoStyle}>
              <span style={versionTextStyle}>v1.0.0</span>
              <span style={statusIndicatorStyle}>
                <span style={statusDotStyle}></span>
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 뉴스레터 구독 영역 (옵션) */}
      <div style={newsletterSectionStyle}>
        <div style={containerStyle}>
          <div style={newsletterContentStyle} className="footer-newsletter-content">
            <div style={newsletterTextStyle}>
              <h4 style={newsletterTitleStyle}>
                📧 ICO 소식을 놓치지 마세요!
              </h4>
              <p style={newsletterDescStyle}>
                새로운 ICO 정보와 트렌드 분석을 이메일로 받아보세요.
              </p>
            </div>
            <Button 
              type="primary" 
              size="large"
              style={newsletterButtonStyle}
              onClick={() => onLinkClick?.('newsletter')}
            >
              뉴스레터 구독
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}

// 스타일 정의
const footerStyle: React.CSSProperties = {
  backgroundColor: '#1f2937',
  color: 'white'
}

const containerStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
}

const topSectionStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 2fr',
  gap: '3rem',
  padding: '3rem 0 2rem'
}

const brandSectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem'
}

const logoAreaStyle: React.CSSProperties = {}

const logoTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: 'white',
  marginBottom: '0.5rem'
}

const logoDescriptionStyle: React.CSSProperties = {
  color: '#9ca3af',
  lineHeight: 1.6,
  margin: 0
}

const socialLinksStyle: React.CSSProperties = {}

const socialTitleStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: '600',
  color: '#d1d5db',
  marginBottom: '0.75rem'
}

const socialButtonsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '0.5rem'
}

const socialButtonStyle: React.CSSProperties = {
  color: '#9ca3af',
  borderRadius: '8px',
  transition: 'all 0.2s ease'
}

const linksSectionStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '2rem'
}

const linkColumnStyle: React.CSSProperties = {}

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontWeight: '600',
  color: 'white',
  marginBottom: '1rem'
}

const linkListStyle: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
  margin: 0
}

const linkItemStyle: React.CSSProperties = {
  marginBottom: '0.5rem'
}

const linkButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#9ca3af',
  fontSize: '0.9rem',
  cursor: 'pointer',
  padding: '0.25rem 0',
  transition: 'color 0.2s ease',
  textAlign: 'left'
}

const dividerStyle: React.CSSProperties = {
  height: '1px',
  backgroundColor: '#374151',
  margin: '2rem 0'
}

const bottomSectionStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  padding: '1rem 0 2rem'
}

const copyrightStyle: React.CSSProperties = {}

const copyrightTextStyle: React.CSSProperties = {
  color: '#9ca3af',
  fontSize: '0.9rem',
  margin: '0 0 0.25rem 0'
}

const disclaimerStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '0.8rem',
  margin: 0
}

const extraInfoStyle: React.CSSProperties = {
  textAlign: 'right'
}

const madeWithLoveStyle: React.CSSProperties = {
  color: '#9ca3af',
  fontSize: '0.85rem',
  display: 'block',
  marginBottom: '0.5rem'
}

const versionInfoStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  fontSize: '0.8rem'
}

const versionTextStyle: React.CSSProperties = {
  color: '#6b7280'
}

const statusIndicatorStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: '#10b981'
}

const statusDotStyle: React.CSSProperties = {
  width: '8px',
  height: '8px',
  backgroundColor: '#10b981',
  borderRadius: '50%',
  animation: 'pulse 2s infinite'
}

const newsletterSectionStyle: React.CSSProperties = {
  backgroundColor: '#111827',
  borderTop: '1px solid #374151'
}

const newsletterContentStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '2rem 0'
}

const newsletterTextStyle: React.CSSProperties = {}

const newsletterTitleStyle: React.CSSProperties = {
  color: 'white',
  fontSize: '1.25rem',
  fontWeight: '600',
  marginBottom: '0.5rem'
}

const newsletterDescStyle: React.CSSProperties = {
  color: '#9ca3af',
  margin: 0
}

const newsletterButtonStyle: React.CSSProperties = {
  backgroundColor: '#1a365d',
  borderColor: '#1a365d',
  height: '48px',
  padding: '0 2rem',
  fontSize: '1rem'
}

// 반응형 스타일을 위한 CSS 추가
const responsiveStyles = `
@media (max-width: 768px) {
  .footer-top-section {
    grid-template-columns: 1fr !important;
    gap: 2rem !important;
    padding: 2rem 0 1rem !important;
  }
  
  .footer-links-section {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 1.5rem !important;
  }
  
  .footer-bottom-section {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 1rem !important;
  }
  
  .footer-extra-info {
    text-align: left !important;
  }
  
  .footer-newsletter-content {
    flex-direction: column !important;
    gap: 1rem !important;
    text-align: center !important;
  }
}
`

// 스타일 추가
if (typeof document !== 'undefined') {
  const existingStyle = document.getElementById('footer-responsive-styles')
  if (!existingStyle) {
    const styleElement = document.createElement('style')
    styleElement.id = 'footer-responsive-styles'
    styleElement.innerHTML = responsiveStyles
    document.head.appendChild(styleElement)
  }
}

export default Footer
