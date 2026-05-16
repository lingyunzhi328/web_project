import { Link } from 'react-router'
import { useEffect, useRef, useState } from 'react'

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

export default function IntroPage() {
  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Noto Serif SC", serif' }}>
      {/* Header */}
      <div style={{ padding: '24px clamp(24px, 6vw, 80px)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>
          ← 返回首页
        </Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>项目介绍</span>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(60px, 10vh, 120px) clamp(24px, 6vw, 60px)' }}>
        <FadeIn>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '48px', letterSpacing: '0.04em' }}>
            求是味觉记忆
          </h1>
        </FadeIn>

        <FadeIn delay={150}>
          <div style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: '64px', fontFamily: '"Inter", sans-serif' }}>
            数据可视化与文化叙事下的浙大饮食文化研究
          </div>
        </FadeIn>

        {/* Project Origin */}
        <FadeIn delay={200}>
          <div style={{ marginBottom: '64px' }}>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '20px' }}>项目缘起</div>
            <div style={{ fontSize: '1rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.7)', fontFamily: '"Inter", "Noto Serif SC", sans-serif' }}>
              <p style={{ marginBottom: '20px' }}>
                本项目旨在通过跨学科的创新实践，对浙江大学的校园饮食文化进行一次系统性的挖掘、解读与传播。项目以饮食社会学和口头历史理论为指导，融合数据科学和数字叙事方法，致力于打造一部"可感知、可互动"的浙大味觉史。
              </p>
              <p style={{ marginBottom: '20px' }}>
                浙大多校区、多风味的食堂体系是地域文化交融和校园集体记忆的丰富宝库。从银泉食堂的西北风味到玉湖的江浙小炒，从麦香的大排到临湖的创新菜，每一道菜品背后都承载着地域文化的印记与师生的情感记忆。然而，这些丰富的饮食文化资源尚未被系统性地记录与可视化呈现。
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Three Modules */}
        <FadeIn delay={250}>
          <div style={{ marginBottom: '64px' }}>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '20px' }}>三大模块</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
              {[
                { num: '01', title: '问卷调查与数据分析', desc: '通过82份问卷调研，生成口味偏好雷达图、人气菜品榜单等可视化成果，科学描绘浙大饮食数据画像。' },
                { num: '02', title: '文化故事挖掘', desc: '通过访谈等方式，挖掘特色菜品背后的地域文化、历史变迁与师生情感故事，构建味觉记忆档案。' },
                { num: '03', title: '交互式数字平台', desc: '整合数据与叙事，构建集"风味数字地图"与"文化故事库"于一体的交互式平台，实现文化的创新性传承。' },
              ].map(m => (
                <div key={m.num} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '28px' }}>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)', fontFamily: '"Geist Mono", monospace', marginBottom: '12px' }}>{m.num}</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px' }}>{m.title}</div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Methodology */}
        <FadeIn delay={300}>
          <div style={{ marginBottom: '64px' }}>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '20px' }}>理论框架</div>
            <div style={{ fontSize: '1rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.7)', fontFamily: '"Inter", "Noto Serif SC", sans-serif' }}>
              <p style={{ marginBottom: '20px' }}>
                项目以饮食社会学为核心理论框架，借鉴学术文献中关于食物作为社会互动媒介的论述，同时运用口头历史理论框架，分析师生对食堂菜品的历史记忆与情感叙事。
              </p>
              <p style={{ marginBottom: '20px' }}>
                从应用层面看，项目聚焦可视化叙事、交互式设计和轻量级网页开发。使用Chart.js进行数据可视化设计，结合HTML/CSS/JavaScript技术栈，构建响应式数字体验。
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Team */}
        <FadeIn delay={350}>
          <div style={{ marginBottom: '64px' }}>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '20px' }}>项目团队</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              {[
                { role: '项目负责人', name: '郑子毅', duty: '统筹项目推进与平台开发' },
                { role: '团队成员', name: '何嘉祺', duty: '数据采集与分析' },
                { role: '团队成员', name: '钱粮予', duty: '问卷设计与调研' },
                { role: '团队成员', name: '朱璟涵', duty: '文化故事采集' },
                { role: '团队成员', name: '张立晨', duty: '菜品信息采集' },
                { role: '团队成员', name: '龚政', duty: '数据可视化' },
                { role: '团队成员', name: '周林飞', duty: '访谈记录与整理' },
                { role: '指导教师', name: '丁甜', duty: '班主任 / 生物系统工程与食品科学学院' },
              ].map(p => (
                <div key={p.name + p.role} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '8px', padding: '20px' }}>
                  <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>{p.role}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>{p.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{p.duty}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Expected Results */}
        <FadeIn delay={400}>
          <div>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '20px' }}>预期成果</div>
            <div style={{ fontSize: '1rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.7)', fontFamily: '"Inter", "Noto Serif SC", sans-serif' }}>
              <p style={{ marginBottom: '16px' }}>1. 形成一份关于浙大饮食文化的调研报告，包含数据分析结论与典型文化故事；</p>
              <p style={{ marginBottom: '16px' }}>2. 开发一个集"风味数字地图"与"文化故事库"于一体的交互式数字博物馆；</p>
              <p style={{ marginBottom: '16px' }}>3. 通过校内新媒体平台进行阶段性成果传播，扩大项目影响力。</p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Footer */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px clamp(24px, 6vw, 80px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        <Link to="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '0.7rem', fontFamily: '"Geist Mono", monospace' }}>← 返回首页</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)' }}>浙江大学 SQTP 项目</span>
      </div>
    </div>
  )
}
