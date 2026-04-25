import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import macbooks from '../data/macbooks.json'
import MacBookCard from '../components/MacBookCard'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'

export default function Category() {
  const [searchParams] = useSearchParams()
  const initialSeries = searchParams.get('series')
  const initialStatus = searchParams.get('status')

  const [search, setSearch] = useState('')
  const [activeSeries, setActiveSeries] = useState(initialSeries ? [initialSeries] : [])
  const [activeChipType, setActiveChipType] = useState([])
  const [activeStatus, setActiveStatus] = useState(initialStatus ? [initialStatus] : [])
  const [sortBy, setSortBy] = useState('year-desc')

  const seriesFilters = useMemo(() => {
    const counts = {}
    macbooks.forEach((m) => {
      counts[m.series] = (counts[m.series] || 0) + 1
    })
    return Object.entries(counts).map(([s, c]) => ({ value: s, label: s, count: c }))
  }, [])

  const chipTypeFilters = [
    { value: 'Intel', label: 'Intel', count: macbooks.filter((m) => m.chipType === 'Intel').length },
    { value: 'Apple Silicon', label: 'Apple Silicon', count: macbooks.filter((m) => m.chipType === 'Apple Silicon').length },
  ]

  const statusFilters = [
    { value: '在售', label: '在售', count: macbooks.filter((m) => m.discontinued === '在售').length },
    { value: '停产', label: '停产', count: macbooks.filter((m) => m.discontinued !== '在售').length },
  ]

  const toggle = (arr, setArr) => (val) => {
    setArr((prev) => (prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]))
  }

  const filtered = useMemo(() => {
    let result = macbooks

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.chip.toLowerCase().includes(q) ||
          String(m.year).includes(q)
      )
    }

    if (activeSeries.length > 0) {
      result = result.filter((m) => activeSeries.includes(m.series))
    }

    if (activeChipType.length > 0) {
      result = result.filter((m) => activeChipType.includes(m.chipType))
    }

    if (activeStatus.length > 0) {
      result = result.filter((m) => {
        if (activeStatus.includes('在售') && m.discontinued === '在售') return true
        if (activeStatus.includes('停产') && m.discontinued !== '在售') return true
        return false
      })
    }

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'year-desc': return b.year - a.year || b.month - a.month
        case 'year-asc': return a.year - b.year || a.month - b.month
        case 'price-desc': return (b.priceCNY || 0) - (a.priceCNY || 0)
        case 'price-asc': return (a.priceCNY || 0) - (b.priceCNY || 0)
        default: return 0
      }
    })

    return result
  }, [search, activeSeries, activeChipType, activeStatus, sortBy])

  const clearAll = () => {
    setSearch('')
    setActiveSeries([])
    setActiveChipType([])
    setActiveStatus([])
  }

  const hasFilters = search || activeSeries.length || activeChipType.length || activeStatus.length

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">分类浏览</h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          按系列、芯片、状态筛选 MacBook 机型
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <SearchBar value={search} onChange={setSearch} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 text-sm rounded-xl border outline-none cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="year-desc">最新优先</option>
            <option value="year-asc">最早优先</option>
            <option value="price-desc">价格从高到低</option>
            <option value="price-asc">价格从低到高</option>
          </select>
        </div>

        <div className="space-y-3">
          <div>
            <span className="text-xs font-medium mr-3" style={{ color: 'var(--text-secondary)' }}>系列</span>
            <FilterBar filters={seriesFilters} activeFilters={activeSeries} onToggle={toggle(activeSeries, setActiveSeries)} />
          </div>
          <div>
            <span className="text-xs font-medium mr-3" style={{ color: 'var(--text-secondary)' }}>芯片</span>
            <FilterBar filters={chipTypeFilters} activeFilters={activeChipType} onToggle={toggle(activeChipType, setActiveChipType)} />
          </div>
          <div>
            <span className="text-xs font-medium mr-3" style={{ color: 'var(--text-secondary)' }}>状态</span>
            <FilterBar filters={statusFilters} activeFilters={activeStatus} onToggle={toggle(activeStatus, setActiveStatus)} />
          </div>
        </div>

        {hasFilters && (
          <button onClick={clearAll} className="text-xs cursor-pointer" style={{ color: 'var(--accent)' }}>
            清除所有筛选
          </button>
        )}
      </div>

      {/* Results */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          共 {filtered.length} 款机型
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20" style={{ color: 'var(--text-secondary)' }}>
          <p className="text-lg mb-2">没有找到匹配的机型</p>
          <p className="text-sm">调整筛选条件试试</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((m) => (
            <MacBookCard key={m.id} macbook={m} />
          ))}
        </div>
      )}
    </div>
  )
}
