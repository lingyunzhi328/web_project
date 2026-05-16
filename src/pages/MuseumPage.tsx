import { Link } from 'react-router'
import { useEffect, useState, useRef } from 'react'
import { dishDatabase, areas } from '../data/dishDatabase'

export default function MuseumPage() {
  const [activeArea, setActiveArea] = useState(areas[0])
  const [search, setSearch] = useState('')
  const [visible, setVisible] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setVisible(true), 100)
  }, [])

  useEffect(() => {
    setVisible(false)
    setTimeout(() => setVisible(true), 150)
  }, [activeArea])

  const dishes = dishDatabase[activeArea] || []
  const filtered = search.trim()
    ? dishes.filter(d => d.name.toLowerCase().includes(search.toLowerCase()))
    : dishes

  const hasImage = (d: typeof dishes[0]) => d.image && d.image.length > 0

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Noto Serif SC", serif' }}>
      {/* Header */}
      <div style={{ padding: '24px clamp(24px, 6vw, 80px)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>菜品博物馆 · 共210道菜品</span>
      </div>

      {/* Title */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: 'clamp(40px, 6vh, 80px) clamp(24px, 4vw, 60px) 0' }}>
        <h1 className="font-geist-mono" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400, margin: '0 0 16px' }}>菜品博物馆</h1>
        <div className="font-mono-data" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', marginBottom: '32px' }}>
          银泉食堂完整菜品图鉴 · 按区域浏览
        </div>

        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', maxWidth: '400px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索菜品..."
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              padding: '10px 16px',
              color: '#fff',
              fontSize: '0.85rem',
              outline: 'none',
              width: '100%',
              fontFamily: '"Noto Serif SC", serif',
            }}
          />
        </div>

        {/* Area Tabs */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          {areas.map(area => {
            const count = dishDatabase[area]?.length || 0
            const isActive = activeArea === area
            return (
              <button
                key={area}
                onClick={() => setActiveArea(area)}
                style={{
                  padding: '14px 24px',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.4)',
                  border: 'none',
                  borderBottom: `2px solid ${isActive ? 'rgba(255,255,255,0.6)' : 'transparent'}`,
                  background: 'transparent',
                  cursor: 'none',
                  fontFamily: '"Noto Serif SC", serif',
                  transition: 'all 0.25s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {area}
                <span className="font-mono-data" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', fontWeight: 400 }}>({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dish Grid */}
      <div ref={gridRef} style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 clamp(24px, 4vw, 60px) clamp(60px, 8vh, 120px)' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'rgba(255,255,255,0.3)' }}>未找到匹配菜品</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {filtered.map((dish, idx) => (
              <div
                key={dish.id}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.4s ease ${idx * 30}ms, transform 0.4s ease ${idx * 30}ms`,
                }}
              >
                <Link
                  to={`/work/${dish.id}`}
                  onMouseEnter={() => setHoveredId(dish.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{ display: 'block', textDecoration: 'none', color: '#fff' }}
                >
                  <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${hoveredId === dish.id ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)'}`,
                    transition: 'all 0.3s ease',
                    transform: hoveredId === dish.id ? 'translateY(-3px)' : 'translateY(0)',
                    boxShadow: hoveredId === dish.id ? '0 8px 24px rgba(0,0,0,0.3)' : 'none',
                  }}>
                    {/* Image */}
                    <div style={{ aspectRatio: '4/3', background: 'rgba(255,255,255,0.02)', overflow: 'hidden', position: 'relative' }}>
                      {hasImage(dish) ? (
                        <img
                          src={dish.image}
                          alt={dish.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s', transform: hoveredId === dish.id ? 'scale(1.05)' : 'scale(1)' }}
                          loading="lazy"
                        />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.15)' }}>
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" /></svg>
                        </div>
                      )}
                      {dish.note && (
                        <div style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          fontSize: '0.6rem',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          background: 'rgba(0,0,0,0.6)',
                          color: 'rgba(255,255,255,0.7)',
                          fontFamily: '"Geist Mono", monospace',
                          letterSpacing: '0.05em',
                        }}>
                          {dish.note}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div style={{ padding: '14px 16px' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{dish.name}</div>
                      <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>{dish.canteen}</div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
