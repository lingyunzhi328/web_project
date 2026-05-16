import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router'
import { galleryConfig, workDetailConfig } from '../config'
import { allDishes } from '../data/dishDatabase'

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [prevWork, setPrevWork] = useState<string | null>(null)
  const [nextWork, setNextWork] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // Try gallery config first, then dish database
  let work = galleryConfig.works.find((w) => w.id.toLowerCase() === (id || '').toLowerCase())
  let isDbDish = false
  let dbDish: typeof allDishes[0] | undefined

  if (!work) {
    dbDish = allDishes.find((d) => d.id.toLowerCase() === (id || '').toLowerCase())
    isDbDish = !!dbDish
    if (dbDish) {
      work = {
        id: dbDish.id,
        title: dbDish.name,
        type: dbDish.canteen,
        status: dbDish.note || dbDish.area,
        metrics: dbDish.area,
        image: dbDish.image || '',
        artist: dbDish.area,
        location: dbDish.canteen,
        medium: dbDish.note || '',
        article: `${dbDish.name} — ${dbDish.area}${dbDish.note ? ' · ' + dbDish.note : ''}`,
      }
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    const timer = setTimeout(() => setIsVisible(true), 50)

    if (work) {
      const currentIndex = isDbDish
        ? allDishes.findIndex((d) => d.id === work!.id)
        : galleryConfig.works.findIndex((w) => w.id === work!.id)
      const sourceList = isDbDish ? allDishes : galleryConfig.works
      setPrevWork(currentIndex > 0 ? sourceList[currentIndex - 1].id : null)
      setNextWork(currentIndex < sourceList.length - 1 ? sourceList[currentIndex + 1].id : null)
    }

    return () => clearTimeout(timer)
  }, [id, work, isDbDish])

  const handleNav = (dir: 'prev' | 'next') => {
    setIsVisible(false)
    setTimeout(() => {
      if (dir === 'prev' && prevWork) navigate(`/work/${prevWork}`)
      if (dir === 'next' && nextWork) navigate(`/work/${nextWork}`)
    }, 300)
  }

  const formatTitle = (title: string) => title.replace(/_/g, ' ')

  // Determine back link
  const backLink = isDbDish ? '/museum' : '/gallery'
  const backLabel = isDbDish ? '返回博物馆' : '返回图鉴'

  if (!work) {
    return (
      <div style={{ background: '#000', color: '#fff', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 300 }}>{workDetailConfig.workNotFound}</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '32px' }}>{workDetailConfig.workNotFoundMessage}</p>
          <Link to="/nav" style={{ color: '#fff', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)' }}>{workDetailConfig.backToListLabel}</Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh' }}>
      {/* Back Navigation */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px clamp(24px, 4vw, 60px)', pointerEvents: 'none' }}>
        <Link to={backLink} style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '0.75rem', letterSpacing: '0.08em' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
          {backLabel}
        </Link>
        <div style={{ display: 'flex', gap: '16px', pointerEvents: 'auto' }}>
          {prevWork && (
            <button onClick={() => handleNav('prev')} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
          )}
          {nextWork && (
            <button onClick={() => handleNav('next')} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
        {/* Image */}
        <div style={{ width: '100%', height: '80vh', minHeight: '400px', maxHeight: '900px', overflow: 'hidden' }}>
          {work.image ? (
            <img src={work.image} alt={work.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)' }}>
              <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '1.2rem' }}>{formatTitle(work.title)}</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(40px, 6vh, 80px) clamp(24px, 4vw, 60px)' }}>
          <h1 className="font-geist-mono" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 400, lineHeight: 1.1, marginBottom: '32px' }}>{formatTitle(work.title)}</h1>

          {/* Meta */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '48px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px' }}>
            {work.type && (
              <div>
                <div className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '6px' }}>供应食堂</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{work.type}</div>
              </div>
            )}
            {work.status && (
              <div>
                <div className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '6px' }}>备注</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{work.status}</div>
              </div>
            )}
            {work.location && (
              <div>
                <div className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '6px' }}>{workDetailConfig.locationLabel}</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{work.location}</div>
              </div>
            )}
            {work.artist && (
              <div>
                <div className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '6px' }}>{workDetailConfig.artistLabel}</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{work.artist}</div>
              </div>
            )}
            {work.medium && (
              <div>
                <div className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '6px' }}>{workDetailConfig.mediumLabel}</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{work.medium}</div>
              </div>
            )}
          </div>

          {/* Article */}
          {work.article && (
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '32px' }}>
              <div className="font-mono-data" style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '20px' }}>{workDetailConfig.footerNote}</div>
              <div style={{ fontSize: '1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.7)' }}>
                {work.article.split('\n\n').map((p, i) => (
                  <p key={i} style={{ marginBottom: '20px' }}>{p}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
