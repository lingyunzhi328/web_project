import { useEffect, useRef, useCallback, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { galleryConfig, type WorkItem } from '../config'

export default function GalleryPage() {
  const navigate = useNavigate()
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [hoveredWork, setHoveredWork] = useState<string | null>(null)
  const [visibleWorks, setVisibleWorks] = useState<Set<number>>(new Set())
  const workRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // 3D wireframe background
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    const resize = () => {
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    let t = 0
    const draw = () => {
      t += 0.003
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(255,255,255,0.04)'
      ctx.lineWidth = 0.5

      const cols = 18
      const rows = 12
      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          const x = (c / cols) * w
          const y = (r / rows) * h
          const ox = Math.sin(t + c * 0.3) * 8
          const oy = Math.cos(t + r * 0.4) * 6
          if (c < cols) {
            ctx.beginPath()
            ctx.moveTo(x + ox, y + oy)
            ctx.lineTo(((c + 1) / cols) * w + Math.sin(t + (c + 1) * 0.3) * 8, y + oy)
            ctx.stroke()
          }
          if (r < rows) {
            ctx.beginPath()
            ctx.moveTo(x + ox, y + oy)
            ctx.lineTo(x + ox, ((r + 1) / rows) * h + Math.cos(t + (r + 1) * 0.4) * 6)
            ctx.stroke()
          }
        }
      }
      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Scroll observer for card reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            setVisibleWorks((prev) => new Set([...prev, idx]))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    workRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const columns = 4
  const columnGroups: WorkItem[][] = Array.from({ length: columns }, () => [])
  galleryConfig.works.forEach((work, i) => {
    columnGroups[i % columns].push(work)
  })

  const handleCardClick = useCallback(
    (work: WorkItem) => {
      navigate(`/work/${work.id}`)
    },
    [navigate]
  )

  const formatTitle = (title: string) => title.replace(/_/g, ' ')

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', position: 'relative' }}>
      {/* 3D Wireframe BG */}
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ position: 'relative', zIndex: 2, padding: '24px clamp(24px, 6vw, 80px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>人气菜品 · TOP 16</span>
      </div>

      <section ref={sectionRef} style={{ position: 'relative', zIndex: 1, padding: 'clamp(40px, 6vh, 80px) clamp(24px, 4vw, 60px)', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '40px', maxWidth: '1600px', margin: '0 auto' }}>
        {/* Sticky Sidebar */}
        <div ref={sidebarRef} style={{ position: 'sticky', top: '40px', height: 'fit-content' }}>
          {galleryConfig.eyebrowLabel && (
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '16px' }}>{galleryConfig.eyebrowLabel}</div>
          )}

          <h2 className="font-geist-mono" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 400, lineHeight: 1.15, margin: 0 }}>
            {galleryConfig.titleLines.map((line, i) => (
              <span key={i} style={{ display: 'block' }}>{line}</span>
            ))}
          </h2>

          {galleryConfig.stats.length > 0 && (
            <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {galleryConfig.stats.map((s, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                  <span className="font-mono-data" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em' }}>{s.label}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{s.value}</span>
                </div>
              ))}
            </div>
          )}

          {galleryConfig.sideLabel && (
            <div className="font-mono-data" style={{ marginTop: '48px', fontSize: '0.55rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.15em' }}>
              {galleryConfig.sideLabel}
            </div>
          )}
        </div>

        {/* 4-Column Parallax Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {columnGroups.map((group, colIdx) => (
            <div key={colIdx} style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: colIdx % 2 === 1 ? '60px' : '0' }}>
              {group.map((work, i) => {
                const globalIdx = galleryConfig.works.indexOf(work)
                const isVisible = visibleWorks.has(globalIdx)
                return (
                  <div
                    key={work.id}
                    ref={(el) => { workRefs.current[globalIdx] = el }}
                    data-index={globalIdx}
                    onClick={() => handleCardClick(work)}
                    onMouseEnter={() => setHoveredWork(work.id)}
                    onMouseLeave={() => setHoveredWork(null)}
                    style={{
                      cursor: 'none',
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)',
                      transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 80}ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 80}ms`,
                    }}
                  >
                    <div style={{
                      background: hoveredWork === work.id ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.02)',
                      borderRadius: '12px',
                      border: `1px solid ${hoveredWork === work.id ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)'}`,
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      transform: hoveredWork === work.id ? 'translateY(-4px)' : 'translateY(0)',
                      boxShadow: hoveredWork === work.id ? '0 12px 40px rgba(0,0,0,0.4)' : 'none',
                    }}>
                      <div style={{ position: 'relative', overflow: 'hidden' }}>
                        <img src={work.image} alt={work.title} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease', transform: hoveredWork === work.id ? 'scale(1.05)' : 'scale(1)' }} loading="lazy" />
                        {work.status && (
                          <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', padding: '20px 12px 12px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
                            <span className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em' }}>{work.status}</span>
                          </div>
                        )}
                      </div>
                      <div style={{ padding: '14px 14px 16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                          <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)' }}>{work.id}</span>
                          <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>{work.metrics}</span>
                        </div>
                        <div style={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.2 }}>{formatTitle(work.title)}</div>
                        <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{work.type}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
