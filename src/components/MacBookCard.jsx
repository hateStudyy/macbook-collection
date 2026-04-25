import { Link } from 'react-router-dom'

const SERIES_ICONS = {
  'MacBook': '💻',
  'MacBook Air': '🪶',
  'MacBook Pro': '⚡',
}

const SERIES_COLORS = {
  'MacBook': '#8e8e93',
  'MacBook Air': '#34c759',
  'MacBook Pro': '#007aff',
}

export default function MacBookCard({ macbook }) {
  const isOnSale = macbook.discontinued === '在售'
  const hasImage = macbook.image && macbook.image !== 'placeholder'

  return (
    <Link
      to={`/detail/${macbook.id}`}
      className="group block rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)'
      }}
    >
      {/* Image / Placeholder */}
      <div
        className="aspect-[16/10] flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: 'var(--bg-secondary)' }}
      >
        {hasImage ? (
          <img
            src={macbook.image}
            alt={macbook.name}
            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none'
              if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          className={`${hasImage ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}
          style={{ display: hasImage ? 'none' : 'flex' }}
        >
          <div className="text-center">
            <div className="text-3xl mb-1 opacity-30">{SERIES_ICONS[macbook.series] || '💻'}</div>
            <div className="text-[10px] opacity-30 font-medium">{macbook.screen}</div>
          </div>
        </div>
        {/* Year badge */}
        <span
          className="absolute top-2 right-2 text-[10px] px-1.5 py-0.5 rounded-md font-medium backdrop-blur-sm"
          style={{
            backgroundColor: 'rgba(0,0,0,0.06)',
            color: 'var(--text-secondary)',
          }}
        >
          {macbook.year}
        </span>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-1.5 mb-1.5">
          <h3 className="text-xs font-semibold leading-snug line-clamp-2" style={{ color: 'var(--text-primary)' }}>
            {macbook.name}
          </h3>
          {isOnSale && (
            <span className="shrink-0 text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 mt-0.5">
              在售
            </span>
          )}
        </div>
        <p className="text-[11px] mb-2 leading-relaxed line-clamp-1" style={{ color: 'var(--text-secondary)' }}>
          {macbook.chip}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
            ¥{macbook.priceCNY?.toLocaleString()}
          </span>
          <span
            className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
            style={{
              backgroundColor: `${SERIES_COLORS[macbook.series] || '#8e8e93'}15`,
              color: SERIES_COLORS[macbook.series] || '#8e8e93',
            }}
          >
            {macbook.series.replace('MacBook ', '')}
          </span>
        </div>
      </div>
    </Link>
  )
}
