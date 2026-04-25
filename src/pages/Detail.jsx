import { useParams, Link, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import macbooks from '../data/macbooks.json'

const SERIES_ICONS = { 'MacBook': '💻', 'MacBook Air': '🪶', 'MacBook Pro': '⚡' }

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)

  const macbook = useMemo(() => macbooks.find((m) => m.id === id), [id])

  const neighbors = useMemo(() => {
    if (!macbook) return { prev: null, next: null }
    const sameSeries = macbooks.filter((m) => m.series === macbook.series)
    const idx = sameSeries.findIndex((m) => m.id === id)
    return {
      prev: idx > 0 ? sameSeries[idx - 1] : null,
      next: idx < sameSeries.length - 1 ? sameSeries[idx + 1] : null,
    }
  }, [macbook, id])

  if (!macbook) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-lg mb-4">未找到该机型</p>
        <Link to="/" style={{ color: 'var(--accent)' }}>返回首页</Link>
      </div>
    )
  }

  const isOnSale = macbook.discontinued === '在售'
  const hasImage = macbook.image && macbook.image !== 'placeholder'

  const specs = [
    { label: 'CPU', value: macbook.cpu },
    { label: 'GPU', value: macbook.gpu },
    { label: '内存', value: macbook.memory },
    { label: '存储', value: macbook.storage },
    { label: '屏幕', value: `${macbook.screen} ${macbook.resolution}` },
    { label: '接口', value: macbook.ports },
    { label: '电池', value: macbook.battery },
    { label: '重量', value: macbook.weight },
    { label: '厚度', value: macbook.thickness },
    { label: '配色', value: macbook.colors?.join('、') },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs mb-6 flex-wrap" style={{ color: 'var(--text-secondary)' }}>
        <Link to="/" className="hover:underline">首页</Link>
        <span>/</span>
        <Link to={`/category?series=${macbook.series}`} className="hover:underline">{macbook.series}</Link>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)' }}>{macbook.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
        {/* Image - 2 cols */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden flex items-center justify-center aspect-[4/3]" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          {hasImage && !imgError ? (
            <img
              src={macbook.image}
              alt={macbook.name}
              className="w-full h-full object-contain p-6"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="text-center">
              <div className="text-6xl opacity-20 mb-2">{SERIES_ICONS[macbook.series] || '💻'}</div>
              <div className="text-sm opacity-20">{macbook.screen}</div>
            </div>
          )}
        </div>

        {/* Info - 3 cols */}
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              {macbook.series}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              {macbook.chipType}
            </span>
            {isOnSale ? (
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 font-medium">在售</span>
            ) : (
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400">
                停产 {macbook.discontinued}
              </span>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-bold mb-2 leading-tight">{macbook.name}</h1>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xl font-bold" style={{ color: 'var(--accent)' }}>¥{macbook.priceCNY?.toLocaleString()}</span>
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>国行首发价</span>
          </div>
          {macbook.priceNote && (
            <p className="text-[11px] mb-4" style={{ color: 'var(--text-secondary)' }}>{macbook.priceNote}</p>
          )}

          <div className="flex flex-wrap gap-1.5 mb-5">
            <span className="text-[11px] px-2.5 py-1 rounded-full border" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
              {macbook.chip}
            </span>
            <span className="text-[11px] px-2.5 py-1 rounded-full border" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
              {macbook.screen} {macbook.resolution}
            </span>
            <span className="text-[11px] px-2.5 py-1 rounded-full border" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
              {macbook.year}年{macbook.month}月
            </span>
          </div>

          {/* Specs table */}
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
            <h3 className="text-xs font-semibold px-4 py-2.5 border-b" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              详细规格
            </h3>
            <div>
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex border-b last:border-b-0 text-xs"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <span className="w-14 shrink-0 px-3 py-2 font-medium" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                    {spec.label}
                  </span>
                  <span className="px-3 py-2 flex-1 leading-relaxed">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Source */}
          {macbook.source && (
            <p className="mt-3 text-[10px]" style={{ color: 'var(--text-secondary)' }}>
              数据来源：{macbook.source}
            </p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
        {neighbors.prev ? (
          <button
            onClick={() => { navigate(`/detail/${neighbors.prev.id}`); setImgError(false) }}
            className="text-xs flex items-center gap-1.5 cursor-pointer max-w-[45%]"
            style={{ color: 'var(--accent)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
            <span className="truncate">{neighbors.prev.name}</span>
          </button>
        ) : <div />}
        {neighbors.next ? (
          <button
            onClick={() => { navigate(`/detail/${neighbors.next.id}`); setImgError(false) }}
            className="text-xs flex items-center gap-1.5 cursor-pointer max-w-[45%] text-right"
            style={{ color: 'var(--accent)' }}
          >
            <span className="truncate">{neighbors.next.name}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        ) : <div />}
      </div>
    </div>
  )
}
