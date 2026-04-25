import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import macbooks from '../data/macbooks.json'

export default function About() {
  const timeline = useMemo(() => {
    const milestones = [
      { year: 2006, event: 'MacBook 与 MacBook Pro 诞生', desc: '苹果首次将 Intel 处理器引入笔记本产品线，告别 PowerPC 时代' },
      { year: 2008, event: 'MacBook Air 横空出世', desc: '乔布斯从信封中取出世界上最薄的笔记本电脑，重新定义轻薄' },
      { year: 2008, event: 'Unibody 一体成型铝合金', desc: '全新一体成型铝合金机身设计，开启 MacBook 工业设计新纪元' },
      { year: 2012, event: 'Retina 视网膜显示屏', desc: 'MacBook Pro 率先搭载 Retina 显示屏，像素密度革命性提升' },
      { year: 2015, event: '12 英寸 MacBook', desc: '仅重 0.92kg，首次采用 USB-C 接口与无风扇设计' },
      { year: 2016, event: 'Touch Bar 触控栏', desc: 'MacBook Pro 加入 Touch Bar，探索新的交互方式' },
      { year: 2020, event: 'Apple Silicon M1 芯片', desc: '苹果自研 M1 芯片登场，性能与能效实现历史性突破' },
      { year: 2021, event: '全新 MacBook Pro 14/16 英寸', desc: '回归 MagSafe、HDMI、SD 卡槽，M1 Pro/Max 专业级性能' },
      { year: 2022, event: 'MacBook Air 全新设计', desc: '搭载 M2 芯片，全新轻薄楔形设计，Liquid Retina 显示屏' },
      { year: 2024, event: 'M4 系列芯片', desc: 'M4、M4 Pro、M4 Max 全面更新，AI 与机器学习性能大幅提升' },
      { year: 2025, event: 'M5 Pro/Max 登场', desc: '最新一代 Apple Silicon，性能再创新高' },
    ]
    return milestones
  }, [])

  const stats = useMemo(() => {
    const intelCount = macbooks.filter((m) => m.chipType === 'Intel').length
    const appleCount = macbooks.filter((m) => m.chipType === 'Apple Silicon').length
    const airCount = macbooks.filter((m) => m.series === 'MacBook Air').length
    const proCount = macbooks.filter((m) => m.series === 'MacBook Pro').length
    return { total: macbooks.length, intelCount, appleCount, airCount, proCount }
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">关于 MacBook 收藏站</h1>
      <p className="text-center text-sm mb-12 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
        致力于收录 2006-2026 年间苹果推出的每一款 MacBook，为 Mac 爱好者打造一座数字博物馆
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-16">
        {[
          { label: '收录总数', value: stats.total },
          { label: 'MacBook Air', value: stats.airCount },
          { label: 'MacBook Pro', value: stats.proCount },
          { label: 'Intel 机型', value: stats.intelCount },
          { label: 'Apple Silicon', value: stats.appleCount },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl p-4 text-center border"
            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
          >
            <div className="text-2xl font-bold mb-1">{s.value}</div>
            <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <h2 className="text-xl font-bold mb-8 text-center">MacBook 进化时间线</h2>
      <div className="relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px" style={{ backgroundColor: 'var(--border-color)' }} />
        {timeline.map((item, i) => (
          <div key={i} className={`relative flex items-start mb-8 ${i % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
            <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full -translate-x-1.5 mt-1.5" style={{ backgroundColor: 'var(--accent)' }} />
            <div className={`ml-10 sm:ml-0 sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'sm:ml-auto sm:pl-8' : 'sm:pr-8 sm:text-right'}`}>
              <div className="text-xs font-bold mb-1" style={{ color: 'var(--accent)' }}>{item.year}</div>
              <h3 className="text-sm font-semibold mb-1">{item.event}</h3>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-16 pt-8 border-t" style={{ borderColor: 'var(--border-color)' }}>
        <h3 className="text-lg font-semibold mb-3">开始探索</h3>
        <div className="flex justify-center gap-4">
          <Link
            to="/"
            className="px-5 py-2 text-sm rounded-full text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            浏览全部机型
          </Link>
          <Link
            to="/category"
            className="px-5 py-2 text-sm rounded-full border"
            style={{ borderColor: 'var(--border-color)' }}
          >
            分类筛选
          </Link>
        </div>
      </div>
    </div>
  )
}
