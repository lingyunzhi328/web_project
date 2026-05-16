import { Link } from 'react-router'
import { useEffect, useState } from 'react'

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay + 100)
    return () => clearTimeout(timer)
  }, [delay])
  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

interface Section {
  id: string
  icon: string
  title: string
  subtitle: string
  color: string
  borderColor: string
  content: { q: string; a: string }[]
}

const sections: Section[] = [
  {
    id: 'experience',
    icon: '👨\u200d🍳',
    title: '从厨房到银泉',
    subtitle: '厨师的初到经历与工作日常',
    color: 'rgba(200, 148, 60, 0.1)',
    borderColor: 'rgba(200, 148, 60, 0.3)',
    content: [
      {
        q: '您好，能跟我们分享一下你初到银泉食堂工作的经历吗？',
        a: '刚来的时候，我对食堂的运作和菜品标准并不是完全了解。但我记得第一天到食堂时，看到厨房里热气腾腾的锅碗瓢盆，看到师傅们认真准备每一道菜的场景，我就知道自己来对地方了。\n\n经过一段时间的适应，我慢慢掌握了这里的节奏。每一道菜的分量、口味、摆盘，都有严格的要求。我发现，银泉食堂不仅仅是做饭的地方，更是传递温暖和关怀的地方。每次听到学生们说"这道菜真好吃"，我都特别有成就感。',
      },
    ],
  },
  {
    id: 'dishes',
    icon: '🍜',
    title: '招牌与人气',
    subtitle: '银泉食堂的招牌菜品与师生反馈',
    color: 'rgba(0, 100, 200, 0.1)',
    borderColor: 'rgba(0, 100, 200, 0.3)',
    content: [
      {
        q: '银泉食堂有没有哪些招牌菜或者特别受欢迎的菜品？',
        a: '那当然有了！比如我们的招牌菜——广式煲仔饭，特别受学生们的欢迎。这道菜不仅味道好，而且分量足，很多学生排队就是为了吃这一口。\n\n还有我们特色的西北风味菜品，比如Biangbiang面、羊肉泡馍，来自西北的学生都说"就是这个味"。另外，我们的轻食系列也越来越受欢迎，像奥尔良鸡胸轻食、金枪鱼轻食，很多注重健康饮食的学生都特别喜欢。',
      },
    ],
  },
  {
    id: 'pricing',
    icon: '💰',
    title: '定价与满意度',
    subtitle: '菜品定价策略与学生反馈',
    color: 'rgba(100, 160, 100, 0.1)',
    borderColor: 'rgba(100, 160, 100, 0.3)',
    content: [
      {
        q: '食堂的菜品是如何定价的？学生们对价格是否满意？',
        a: '我们食堂的菜品定价是由学校和后勤集团统一管理的，会综合考虑食材成本、制作成本以及学生的消费能力。我们一直秉持着"质优价廉"的原则，确保每一位学生都能吃得起、吃得好。\n\n在定价过程中，我们也会参考学生的意见。比如，有些学生反映某些菜品的价格偏高，我们就会去核实成本，看看是否有调整的空间。总体来说，学生们对价格的满意度还是比较高的。',
      },
    ],
  },
  {
    id: 'culture',
    icon: '🏔️',
    title: '地域文化传承',
    subtitle: '保留地方风味与慰藉学子乡愁',
    color: 'rgba(180, 100, 80, 0.1)',
    borderColor: 'rgba(180, 100, 80, 0.3)',
    content: [
      {
        q: '您如何看待食堂在传承地域文化方面的作用？',
        a: '我觉得食堂在传承地域文化方面起着非常重要的作用。我们推广八大菜系和地方菜系，首要原则是保留地方独有的风味。比如西北风味的辣椒，我们直接从陕西当地采购；做Biangbiang面的师傅，也是专门从西北聘请过来的。\n\n很多来自五湖四海的学生，在食堂吃到家乡的味道，那种感动是难以形容的。我记得有一次，一个来自兰州的学生吃到我们的牛肉拉面，眼眶都红了，说"和我妈做的味道一模一样"。那一刻，我觉得我们的工作特别有意义。',
      },
    ],
  },
  {
    id: 'brand',
    icon: '🏆',
    title: '"一堂一品"战略',
    subtitle: '差异化竞争与文化认同',
    color: 'rgba(160, 100, 160, 0.1)',
    borderColor: 'rgba(160, 100, 160, 0.3)',
    content: [
      {
        q: '对于"一堂一品"战略，您有什么理解和体会？',
        a: '"一堂一品"是我们后勤集团推行的重要战略，核心是让每个食堂都有自己的特色和招牌。就拿我们银泉食堂来说，"广式煲仔饭"就是我们的金字招牌，很多校友返校第一件事就是来吃这个。\n\n这种策略让各个食堂形成了差异化竞争，每个食堂都在努力做出自己的特色菜品。同时，通过微信公众号投票评选十大人气菜品，也给了我们改进的方向和动力。我认为"一堂一品"不仅提升了食堂的餐饮质量，更重要的是创造了一种文化认同。',
      },
    ],
  },
  {
    id: 'anniversary',
    icon: '🎉',
    title: '校庆与"西迁菜"',
    subtitle: '130周年校庆特别活动与菜品',
    color: 'rgba(200, 160, 60, 0.1)',
    borderColor: 'rgba(200, 160, 60, 0.3)',
    content: [
      {
        q: '对于浙大130周年校庆，食堂有没有推出什么特别活动或菜品？',
        a: '有的，为了迎接130周年校庆，我们后勤集团深入挖掘了浙大西迁历史，推出了"西迁菜"系列。这个系列结合了遵义、泰和等地的历史节点，开发了多道具有纪念意义的菜品。\n\n比如"泰来面馆"的招牌面食，就是为了纪念浙大在泰和办学的历史。每一道菜背后都有一个故事，师生们在品尝美食的同时，也能感受到浙大筚路蓝缕的办学历程。我们还计划在校庆期间举办"舌尖上的浙大"美食节，邀请校友们回到食堂，重温当年的味道。',
      },
    ],
  },
]

export default function InterviewPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const active = sections.find(s => s.id === activeSection)

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Noto Serif SC", serif' }}>
      {/* Header */}
      <div style={{ padding: '24px clamp(24px, 6vw, 80px)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>厨师访谈</span>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(50px, 8vh, 100px) clamp(24px, 6vw, 60px) 0' }}>
        <FadeIn>
          <h1 className="font-geist-mono" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400, margin: '0 0 12px' }}>厨师访谈</h1>
          <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>银泉食堂 · 特色菜厨师深度访谈</div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)', marginBottom: '48px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            访谈时间：2025年5月 · 访谈地点：浙江大学银泉食堂 · 访谈对象：银泉食堂特色菜厨师
          </div>
        </FadeIn>

        {/* Section Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '64px' }}>
          {sections.map((s, idx) => (
            <FadeIn key={s.id} delay={100 + idx * 60}>
              <button
                onClick={() => setActiveSection(s.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: s.color,
                  border: `1px solid ${s.borderColor}`,
                  borderRadius: '14px',
                  padding: '24px',
                  cursor: 'none',
                  color: '#fff',
                  transition: 'all 0.3s ease',
                  display: 'block',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 30px ${s.color}` }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{s.icon}</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '4px' }}>{s.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>{s.subtitle}</div>
              </button>
            </FadeIn>
          ))}
        </div>

        {/* Interview Intro */}
        <FadeIn delay={500}>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '28px', marginBottom: '64px' }}>
            <div style={{ fontSize: '0.85rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.6)' }}>
              <p style={{ marginBottom: '14px' }}>
                本次访谈围绕银泉食堂特色菜厨师展开，深入探讨了食堂菜品的研发、制作、定价、文化意义等方面。厨师从后勤工作者的角度，分享了关于"一堂一品"战略、"西迁菜"系列、地域文化传承等方面的独特见解。
              </p>
              <p>
                通过访谈，我们了解到食堂不仅是提供餐饮服务的场所，更是校园文化传承的重要载体。每一道菜品背后都凝聚着厨师们的心血与智慧，承载着师生们的情感与记忆。
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Detail Modal */}
      {active && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0,0,0,0.88)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setActiveSection(null) }}
        >
          <div
            style={{
              background: '#0a0a0a',
              border: `1px solid ${active.borderColor}`,
              borderRadius: '20px',
              maxWidth: '750px',
              width: '100%',
              maxHeight: '85vh',
              overflow: 'auto',
              position: 'relative',
              boxShadow: `0 0 60px ${active.color}`,
            }}
          >
            {/* Close */}
            <button
              onClick={() => setActiveSection(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'none', zIndex: 2 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>

            {/* Header */}
            <div style={{ padding: '36px 32px 24px', borderBottom: `1px solid ${active.borderColor}` }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{active.icon}</div>
              <div className="font-mono-data" style={{ fontSize: '0.6rem', letterSpacing: '0.15em', color: active.borderColor, marginBottom: '8px' }}>{active.subtitle}</div>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 600, margin: 0 }}>{active.title}</h2>
            </div>

            {/* Q&A */}
            <div style={{ padding: '32px' }}>
              {active.content.map((item, idx) => (
                <div key={idx}>
                  {/* Question */}
                  <div style={{ display: 'flex', gap: '14px', marginBottom: '16px', alignItems: 'flex-start' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: active.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: active.borderColor, fontFamily: '"Geist Mono", monospace', flexShrink: 0, border: `1px solid ${active.borderColor}` }}>Q</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.5, paddingTop: '6px' }}>{item.q}</div>
                  </div>

                  {/* Answer */}
                  <div style={{ display: 'flex', gap: '14px', marginBottom: '24px', alignItems: 'flex-start' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', fontFamily: '"Geist Mono", monospace', flexShrink: 0, border: '1px solid rgba(255,255,255,0.1)' }}>A</div>
                    <div style={{ fontSize: '0.88rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.65)', whiteSpace: 'pre-line', paddingTop: '4px' }}>
                      {item.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px clamp(24px, 6vw, 80px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '0.7rem', fontFamily: '"Geist Mono", monospace' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)' }}>浙江大学 SQTP 项目</span>
      </div>
    </div>
  )
}
