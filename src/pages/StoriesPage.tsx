import { Link } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { allDishes } from '../data/dishDatabase'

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

interface CuisineWindow {
  id: string
  tag: string
  title: string
  subtitle: string
  story: string
  color: string
  borderColor: string
  dishIds: string[]
}

const cuisineWindows: CuisineWindow[] = [
  {
    id: 'northwest',
    tag: '西北风味',
    title: '从黄土高原到紫金港',
    subtitle: 'Biangbiang面 · 羊肉泡馍 · 大盘鸡 · 油泼拉条',
    color: 'rgba(200, 140, 60, 0.12)',
    borderColor: 'rgba(200, 140, 60, 0.35)',
    dishIds: ['2F_Biangbiang面', '2F_羊肉泡馍', '2F_大盘鸡', '2F_油泼拉条'],
    story: `银泉食堂二楼西北风味区，是西北籍学子们的"精神故乡"。Biangbiang面的宽厚筋道、羊肉泡馍的浓郁鲜美、大盘鸡的豪迈奔放……每一道菜品都力求还原西北本土风味。

"我们的辣椒直接从陕西运过来，面条也是手工扯制。"西北窗口的师傅说，"就是希望孩子们能吃到和家里一样的味道。"

西北风味的引进，源于浙大生源的全国化。来自陕西、甘肃、宁夏的学生，在异乡求学时最思念的就是那一碗热腾腾的羊肉泡馍。后勤集团敏锐地捕捉到这一需求，专门开辟了西北风味窗口，聘请当地师傅掌勺，从食材到工艺都严格遵循原产地标准。`,
  },
  {
    id: 'cantonese',
    tag: '粤式经典',
    title: '煲仔里的匠心与等待',
    subtitle: '煲仔饭 · 广式烤鸡饭 · 广式香肠煲仔饭',
    color: 'rgba(200, 80, 60, 0.12)',
    borderColor: 'rgba(200, 80, 60, 0.35)',
    dishIds: ['1FA_烤鸡煲仔饭', '2F_广式烤鸡饭', '1FA_广式香肠煲仔饭'],
    story: `煲仔饭是银泉食堂最具"仪式感"的菜品之一。每一份都是现点现做，从生米到熟饭需要等待15分钟。但当揭开锅盖的那一刻——金黄酥脆的锅巴、油亮的腊肠、嫩滑的鸡肉，所有的等待都变得值得。

"我喜欢看师傅做煲仔饭的过程，很有烟火气。"一位经常光顾的同学说。在这个快节奏的时代，一份需要等待的煲仔饭，反而成了难得的慢生活体验。

后勤集团推行"一堂一品"战略，银泉食堂的煲仔饭凭借醇厚口感成为金字招牌。校友返校时，第一件事就是来二楼速选区点一份煲仔饭，重温当年的味道。`,
  },
  {
    id: 'sichuan',
    tag: '川渝风味',
    title: '麻辣鲜香里的江湖气',
    subtitle: '瓦香鸡 · 麻辣豆花牛肉煲 · 干煸肥肠煲仔饭',
    color: 'rgba(200, 60, 60, 0.12)',
    borderColor: 'rgba(200, 60, 60, 0.35)',
    dishIds: ['1FA_(麻辣)瓦香鸡', '1FA_麻辣豆花牛肉煲', '1FA_干煸肥肠煲仔饭'],
    story: `瓦香鸡是一道源自川渝地区的经典菜品，以独特的瓦罐烹制方式锁住食材的鲜美。银泉食堂的瓦香鸡选用鲜嫩鸡肉块，配以软糯的土豆和火红的干辣椒，再加上麻香四溢的花椒。

川渝风味在浙大食堂中一直占有重要地位。浙江地处江南，本地口味偏清淡，但随着越来越多的川渝学子来到浙大，对辣味的需求日益增长。食堂的川渝窗口应运而生，成为校园里最具"江湖气"的地方。

"我们推广八大菜系和地方菜系，首要原则是保留地方独有的风味。"厨师长介绍道。辣椒从四川直接采购，花椒选用汉源特级，只为让每一道菜都地道正宗。`,
  },
  {
    id: 'western',
    tag: '西式简餐',
    title: '食堂里的国际味道',
    subtitle: '黑椒牛柳意面 · 奥尔良鸡胸轻食 · T骨猪排',
    color: 'rgba(100, 120, 200, 0.12)',
    borderColor: 'rgba(100, 120, 200, 0.35)',
    dishIds: ['1FB_经典意面', '1FB_奥尔良鸡胸轻食', '1FB_T骨猪排'],
    story: `黑椒牛柳意面是银泉食堂一楼B口西式简餐区的代表菜品，将中式烹饪技法与西式食材巧妙融合。嫩滑的黑椒牛柳切成条状，与彩椒、洋葱一同快炒，再与煮至弹牙的意大利面相拌。

轻食系列的出现反映了当代大学生饮食观念的转变——不仅要好吃，更要吃得健康、吃得有品质。奥尔良鸡胸轻食以低油低盐、高蛋白为特点，深受健身人群和注重健康饮食的师生喜爱。

西式简餐窗口的设立，让食堂不再局限于传统中式菜品，为师生提供了更多元化的选择，也体现了浙大兼容并包的校园文化。`,
  },
  {
    id: 'jiangxi',
    tag: '地方特色',
    title: '一碗拌粉里的乡愁',
    subtitle: '南昌拌粉 · 湘味拌粉 · 江西风味',
    color: 'rgba(80, 160, 120, 0.12)',
    borderColor: 'rgba(80, 160, 120, 0.35)',
    dishIds: ['2F_南昌拌粉', '2F_湘味拌粉', '2F_肉末拌粉'],
    story: `南昌拌粉源自江西南昌的传统小吃，银泉食堂将其引入校园，让广大师生足不出校就能品尝到地道的江西风味。以爽滑的米粉为基底，配上香脆的花生米、爽口的酸菜、鲜香的辣椒油，再加上葱花点缀。

对于来自江西的学子来说，这是一份乡愁的慰藉。一位来自南昌的同学说："第一次在这里吃到拌粉的时候，差点哭出来。那种味道，和家里早餐摊上的几乎一模一样。"

地方特色菜品的引入，不仅满足了各地学子的口味需求，更搭建了一座文化交流的桥梁。在食堂里，你可以听到来自天南海北的方言，看到不同地域的同学因为一道共同喜爱的菜品而攀谈起来。`,
  },
  {
    id: 'history',
    tag: '校史传承',
    title: '"西迁菜"与味觉记忆',
    subtitle: '泰来面馆 · 西迁系列 · 校庆纪念',
    color: 'rgba(160, 100, 160, 0.12)',
    borderColor: 'rgba(160, 100, 160, 0.35)',
    dishIds: ['2F_南昌拌粉'],
    story: `为迎接浙大130周年校庆，后勤集团深入挖掘浙大西迁历史，结合遵义、泰和等地的历史节点，开发了"西迁菜"系列。"泰来面馆"的招牌面食，让每一位品尝的师生都能感受到那段艰苦卓绝却弦歌不辍的岁月。

"西迁菜"的开发不是简单的菜品创新，而是一次深刻的校史教育。每一道菜背后都有一个历史故事：遵义的红色记忆、泰和的办学艰辛、湄潭的茶香岁月……通过味觉，师生们与历史产生了最直接的连接。

后勤集团希望通过饮食这一载体，让校史教育更加生动可感。一口"西迁面"，不仅是味蕾的满足，更是一次穿越时空的精神对话。`,
  },
]

function getDishByName(name: string) {
  return allDishes.find(d => d.name === name || d.id === name)
}

function findDishForWindow(window: CuisineWindow) {
  for (const id of window.dishIds) {
    const dish = allDishes.find(d => d.id === id || d.name === id)
    if (dish && dish.image) return dish
  }
  // Fallback: find any dish from the area with an image
  const areaMatch = allDishes.filter(d => d.image && (
    (window.id === 'northwest' && (d.name.includes('面') || d.name.includes('馍') || d.name.includes('大盘'))) ||
    (window.id === 'cantonese' && (d.name.includes('煲仔') || d.name.includes('广式'))) ||
    (window.id === 'sichuan' && (d.name.includes('瓦香') || d.name.includes('麻辣'))) ||
    (window.id === 'western' && (d.name.includes('意面') || d.name.includes('轻食') || d.name.includes('猪排'))) ||
    (window.id === 'jiangxi' && d.name.includes('拌粉'))
  ))
  return areaMatch[0] || null
}

export default function StoriesPage() {
  const [activeWindow, setActiveWindow] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const active = cuisineWindows.find(w => w.id === activeWindow)

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Noto Serif SC", serif' }}>
      {/* Header */}
      <div style={{ padding: '24px clamp(24px, 6vw, 80px)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: '"Geist Mono", monospace', letterSpacing: '0.1em' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>文化故事</span>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(50px, 8vh, 100px) clamp(24px, 6vw, 60px)' }}>
        <FadeIn>
          <h1 className="font-geist-mono" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400, margin: '0 0 12px' }}>文化故事</h1>
          <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', marginBottom: '48px', fontStyle: 'italic' }}>一道菜，一段历史，一份情怀</div>
        </FadeIn>

        {/* Cuisine Windows Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
          {cuisineWindows.map((w, idx) => {
            const dish = findDishForWindow(w)
            return (
              <FadeIn key={w.id} delay={150 + idx * 80}>
                <button
                  onClick={() => setActiveWindow(w.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: w.color,
                    border: `1px solid ${w.borderColor}`,
                    borderRadius: '16px',
                    padding: 0,
                    overflow: 'hidden',
                    cursor: 'none',
                    transition: 'all 0.3s ease',
                    display: 'block',
                    color: '#fff',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 32px ${w.color}` }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
                >
                  {/* Image */}
                  {dish && dish.image ? (
                    <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                      <img src={dish.image} alt={w.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                  ) : (
                    <div style={{ aspectRatio: '16/9', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: 'rgba(255,255,255,0.15)' }}>{w.tag}</span>
                    </div>
                  )}
                  {/* Info */}
                  <div style={{ padding: '24px' }}>
                    <div className="font-mono-data" style={{ fontSize: '0.6rem', letterSpacing: '0.15em', marginBottom: '10px', color: w.borderColor }}>{w.tag}</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '6px' }}>{w.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{w.subtitle}</div>
                  </div>
                </button>
              </FadeIn>
            )
          })}
        </div>
      </div>

      {/* Detail Modal */}
      {active && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            animation: 'fadeIn 0.3s ease',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setActiveWindow(null) }}
        >
          <div
            style={{
              background: '#0a0a0a',
              border: `1px solid ${active.borderColor}`,
              borderRadius: '20px',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '85vh',
              overflow: 'auto',
              position: 'relative',
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveWindow(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'none',
                zIndex: 2,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>

            {/* Header image */}
            {(() => {
              const dish = findDishForWindow(active)
              return dish && dish.image ? (
                <div style={{ aspectRatio: '21/9', overflow: 'hidden', borderRadius: '20px 20px 0 0' }}>
                  <img src={dish.image} alt={active.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : null
            })()}

            <div style={{ padding: '32px' }}>
              <div className="font-mono-data" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', marginBottom: '12px', color: active.borderColor }}>{active.tag}</div>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 600, margin: '0 0 24px' }}>{active.title}</h2>
              <div style={{ fontSize: '0.9rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.65)', whiteSpace: 'pre-line', marginBottom: '32px' }}>
                {active.story}
              </div>

              {/* Related Dishes */}
              <div className="font-mono-data" style={{ fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', marginBottom: '16px' }}>相关菜品</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' }}>
                {active.dishIds.map(dishId => {
                  const dish = getDishByName(dishId) || allDishes.find(d => d.id === dishId || d.name === dishId)
                  return dish ? (
                    <Link
                      key={dish.id}
                      to={`/work/${dish.id}`}
                      style={{ textDecoration: 'none', color: '#fff', display: 'block' }}
                    >
                      <div style={{ borderRadius: '10px', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = active.borderColor }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)' }}
                      >
                        {dish.image ? (
                          <div style={{ aspectRatio: '4/3' }}>
                            <img src={dish.image} alt={dish.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                          </div>
                        ) : (
                          <div style={{ aspectRatio: '4/3', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem' }}>{dish.name}</div>
                        )}
                        <div style={{ padding: '10px 12px', fontSize: '0.8rem', fontWeight: 500 }}>{dish.name}</div>
                      </div>
                    </Link>
                  ) : null
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px clamp(24px, 6vw, 80px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        <Link to="/nav" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '0.7rem', fontFamily: '"Geist Mono", monospace' }}>← 返回导航</Link>
        <span className="font-mono-data" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)' }}>浙江大学 SQTP 项目</span>
      </div>
    </div>
  )
}
