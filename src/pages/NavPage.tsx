import { Link } from 'react-router'
import { useEffect, useState } from 'react'

const navItems = [
  {
    label: '项目介绍',
    subtitle: 'PROJECT',
    desc: '求是味觉记忆的缘起与目标',
    path: '/intro',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    color: 'rgba(0, 64, 152, 0.15)',
    borderColor: 'rgba(0, 64, 152, 0.4)',
    hoverColor: 'rgba(0, 64, 152, 0.3)',
  },
  {
    label: '菜品博物馆',
    subtitle: 'MUSEUM',
    desc: '210道菜品 · 三大区域完整图鉴',
    path: '/museum',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7L12 2z" /><path d="M12 6v12M8 10h8M8 14h8" />
      </svg>
    ),
    color: 'rgba(200, 148, 60, 0.15)',
    borderColor: 'rgba(200, 148, 60, 0.4)',
    hoverColor: 'rgba(200, 148, 60, 0.3)',
  },
  {
    label: '人气菜品',
    subtitle: 'TOP DISHES',
    desc: '年度最受欢迎菜品排行',
    path: '/gallery',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    color: 'rgba(180, 80, 60, 0.15)',
    borderColor: 'rgba(180, 80, 60, 0.4)',
    hoverColor: 'rgba(180, 80, 60, 0.3)',
  },
  {
    label: '文化故事',
    subtitle: 'STORIES',
    desc: '菜品背后的地域文化与记忆',
    path: '/stories',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    color: 'rgba(80, 140, 100, 0.15)',
    borderColor: 'rgba(80, 140, 100, 0.4)',
    hoverColor: 'rgba(80, 140, 100, 0.3)',
  },
  {
    label: '问卷数据',
    subtitle: 'SURVEY',
    desc: '82份问卷 · 口味偏好数据分析',
    path: '/survey',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" /><line x1="3" y1="20" x2="21" y2="20" />
      </svg>
    ),
    color: 'rgba(100, 80, 180, 0.15)',
    borderColor: 'rgba(100, 80, 180, 0.4)',
    hoverColor: 'rgba(100, 80, 180, 0.3)',
  },
  {
    label: '厨师访谈',
    subtitle: 'INTERVIEW',
    desc: '银泉食堂厨师深度访谈实录',
    path: '/interview',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    color: 'rgba(180, 120, 60, 0.15)',
    borderColor: 'rgba(180, 120, 60, 0.4)',
    hoverColor: 'rgba(180, 120, 60, 0.3)',
  },
]

export default function NavPage() {
  const [hovered, setHovered] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '24px clamp(24px, 6vw, 80px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>
          ← 返回封面
        </Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em' }}>
          舌尖上的浙大 · 数字博物馆
        </span>
      </div>

      {/* Title */}
      <div style={{ textAlign: 'center', padding: '40px 24px 20px' }}>
        <h1 className="font-geist-mono" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
          导航中心
        </h1>
        <div className="font-mono-data" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em' }}>
          NAVIGATION HUB — 选择你想探索的内容
        </div>
      </div>

      {/* Nav Grid */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(20px, 4vh, 60px) 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', maxWidth: '1100px', width: '100%' }}>
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'block',
                textDecoration: 'none',
                color: '#fff',
                padding: '32px 28px',
                borderRadius: '16px',
                background: hovered === i ? item.hoverColor : item.color,
                border: `1px solid ${hovered === i ? item.borderColor : 'rgba(255,255,255,0.06)'}`,
                transition: 'all 0.35s ease',
                transform: hovered === i ? 'translateY(-4px)' : 'translateY(0)',
                boxShadow: hovered === i ? `0 8px 32px ${item.color}` : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{ color: hovered === i ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.5)', transition: 'color 0.35s' }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', fontWeight: 600, marginBottom: '2px' }}>{item.label}</div>
                  <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}>{item.subtitle}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{item.desc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '24px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <span className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em' }}>
          浙江大学 SQTP 项目 · 求是味觉记忆
        </span>
      </div>
    </div>
  )
}
