import { Link } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import {
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend, CategoryScale, LinearScale, BarElement,
  ArcElement,
} from 'chart.js'
import { Radar, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend, CategoryScale, LinearScale, BarElement, ArcElement)

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

// Chart colors
const C1 = 'rgba(0, 100, 200, 0.8)'
const C1a = 'rgba(0, 100, 200, 0.15)'
const C2 = 'rgba(200, 148, 60, 0.8)'
const C2a = 'rgba(200, 148, 60, 0.12)'
const C3 = 'rgba(180, 80, 80, 0.8)'
const C3a = 'rgba(180, 80, 80, 0.12)'
const C4 = 'rgba(100, 160, 100, 0.8)'
const C4a = 'rgba(100, 160, 100, 0.12)'

const commonOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: { color: 'rgba(255,255,255,0.5)', font: { size: 11, family: '"Inter", sans-serif' }, padding: 16 },
    },
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.85)',
      titleColor: '#fff',
      bodyColor: 'rgba(255,255,255,0.7)',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
    },
  },
}

const radarData = {
  labels: ['辣度偏好', '甜度偏好', '咸度偏好', '酸度偏好', '油腻度偏好'],
  datasets: [
    { label: '师生整体偏好', data: [72, 48, 68, 38, 35], backgroundColor: C1a, borderColor: C1, pointBackgroundColor: C1, borderWidth: 2, pointRadius: 4 },
    { label: '银泉食堂实际', data: [75, 45, 62, 32, 30], backgroundColor: C2a, borderColor: C2, pointBackgroundColor: C2, borderWidth: 2, pointRadius: 4 },
  ],
}

const radarOptions = {
  ...commonOptions,
  scales: {
    r: {
      angleLines: { color: 'rgba(255,255,255,0.06)' },
      grid: { color: 'rgba(255,255,255,0.04)' },
      pointLabels: { color: 'rgba(255,255,255,0.45)', font: { size: 12, family: '"Noto Serif SC", serif' } },
      ticks: { color: 'rgba(255,255,255,0.2)', backdropColor: 'transparent', stepSize: 20 },
      suggestedMin: 0, suggestedMax: 100,
    },
  },
}

const barData = {
  labels: ['肥牛拌饭', '南昌拌粉', '虾仁馄饨', '烤鸭卷', 'Biangbiang面', '煲仔饭', '黑椒意面', '羊肉泡馍', '瓦香鸡', '蛋黄馄饨'],
  datasets: [
    { label: '得票率 (%)', data: [32, 28, 25, 24, 22, 20, 18, 16, 15, 14], backgroundColor: [C1, C1, C2, C2, C3, C3, C4, C4, 'rgba(160,100,180,0.8)', 'rgba(160,100,180,0.8)'], borderRadius: 6, borderWidth: 0 },
  ],
}

const barOptions = {
  ...commonOptions,
  scales: {
    x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.35)', font: { size: 10 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.25)', stepSize: 5 } },
  },
  plugins: {
    ...commonOptions.plugins,
    legend: { display: false },
  },
}

const spicyData = {
  labels: ['微辣', '中辣', '重辣', '不辣'],
  datasets: [{ data: [35, 42, 18, 5], backgroundColor: [C4a.replace('0.12', '0.5'), C2a.replace('0.12', '0.6'), C3a.replace('0.12', '0.6'), 'rgba(255,255,255,0.08)'], borderWidth: 0 }],
}

const regionData = {
  labels: ['江浙沪', '川渝湘', '西北', '华北', '华南', '其他'],
  datasets: [{ data: [32, 24, 14, 12, 10, 8], backgroundColor: [C1a.replace('0.15', '0.5'), C3a.replace('0.12', '0.5'), C2a.replace('0.12', '0.5'), C4a.replace('0.12', '0.5'), 'rgba(160,100,180,0.3)', 'rgba(255,255,255,0.08)'], borderWidth: 0 }],
}

const insights = [
  { icon: '\u{1F525}', title: '辣味偏好显著', text: '超过60%的受访师生偏好中辣以上口味，与川湘菜系的高人气相呼应。辣味菜品在人气榜单中占据重要位置，瓦香鸡、南昌拌粉等辣味菜品均进入TOP 10。' },
  { icon: '\u{1F36C}', title: '甜度接受适中', text: '浙江本地师生对甜味的接受度较高，但省外生源更倾向于低甜。食堂在甜度控制上做到了较好的平衡，轻食窗口的低糖选项满足了健康需求。' },
  { icon: '\u{1F9C2}', title: '咸淡满意度高', text: '近70%受访者认为食堂菜品咸淡适中，满意度较高。咸度维度的雷达图显示了供需的良好匹配，说明后勤集团在调味方面经验丰富。' },
  { icon: '\u{1F34B}', title: '酸味两极分化', text: '对酸味的接受度呈现明显的地域差异，西南生源偏好明显。酸汤类菜品在小范围内拥有忠实粉丝，但普适性较低。' },
  { icon: '\u{1F35C}', title: '健康意识上升', text: '轻食窗口的高人气反映出健康饮食意识的增强，师生对油腻度的容忍度在逐年下降。奥尔良鸡胸轻食等健康餐品人气持续攀升。' },
  { icon: '\u{1F30D}', title: '地域文化交融', text: '来自五湖四海的学生带来了多元的口味需求，推动食堂引入八大菜系。西北风味窗口的设立正是对这一趋势的回应，体现了浙大兼容并包的校园文化。' },
]

export default function SurveyPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    // Animated particles background
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w = 0, h = 0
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
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.3 + 0.05,
    }))
    let raf = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`
        ctx.fill()
      }
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(255,255,255,${0.03 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Noto Serif SC", serif', position: 'relative' }}>
      {/* Particle background */}
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ position: 'relative', zIndex: 1, padding: '24px clamp(24px, 6vw, 80px)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>问卷数据分析</span>
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: 'clamp(50px, 8vh, 100px) clamp(24px, 6vw, 60px)' }}>
        {/* Title */}
        <FadeIn>
          <h1 className="font-geist-mono" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400, margin: '0 0 12px' }}>口味偏好与问卷数据</h1>
          <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', marginBottom: '48px' }}>基于82份问卷数据的浙大饮食口味画像</div>
        </FadeIn>

        {/* Key Stats Row */}
        <FadeIn delay={100}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px', marginBottom: '64px' }}>
            {[
              { value: '82', label: '有效问卷', sub: '覆盖多学院多年级' },
              { value: '65%', label: '喜辣比例', sub: '中辣及以上偏好' },
              { value: '70%', label: '咸淡满意度', sub: '认为咸淡适中' },
              { value: '210', label: '覆盖菜品', sub: '银泉全菜单' },
              { value: '8', label: '菜系覆盖', sub: '八大菜系均有' },
              { value: '35%', label: '轻食增长', sub: '健康饮食趋势' },
            ].map(s => (
              <div key={s.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '22px 18px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: C1, marginBottom: '4px', fontFamily: '"Geist Mono", monospace' }}>{s.value}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '2px' }}>{s.label}</div>
                <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)' }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Charts Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '64px' }}>
          {/* Radar Chart */}
          <FadeIn delay={150}>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '28px' }}>
              <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '16px' }}>口味偏好雷达图</div>
              <div style={{ maxWidth: '380px', margin: '0 auto' }}>
                <Radar data={radarData} options={radarOptions} />
              </div>
            </div>
          </FadeIn>

          {/* Spicy Distribution */}
          <FadeIn delay={200}>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '28px' }}>
              <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '16px' }}>辣度接受分布</div>
              <div style={{ maxWidth: '280px', margin: '0 auto' }}>
                <Doughnut data={spicyData} options={commonOptions} />
              </div>
            </div>
          </FadeIn>

          {/* Region Distribution */}
          <FadeIn delay={250}>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '28px' }}>
              <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '16px' }}>师生地域来源分布</div>
              <div style={{ maxWidth: '280px', margin: '0 auto' }}>
                <Doughnut data={regionData} options={commonOptions} />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bar Chart */}
        <FadeIn delay={300}>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '28px', marginBottom: '64px' }}>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '16px' }}>人气菜品 TOP 10 得票率</div>
            <Bar data={barData} options={barOptions} />
          </div>
        </FadeIn>

        {/* Insights */}
        <FadeIn delay={350}>
          <div style={{ marginBottom: '64px' }}>
            <div className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginBottom: '24px' }}>数据洞察</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {insights.map((ins, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '22px', display: 'flex', gap: '12px' }}>
                  <div style={{ fontSize: '1.5rem', flexShrink: 0, marginTop: '2px' }}>{ins.icon}</div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>{ins.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{ins.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Footer */}
      <div style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px clamp(24px, 6vw, 80px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '0.7rem', fontFamily: '"Geist Mono", monospace' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)' }}>浙江大学 SQTP 项目</span>
      </div>
    </div>
  )
}
