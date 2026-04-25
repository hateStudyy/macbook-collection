import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import macbooks from '../data/macbooks.json'
import MacBookCard from '../components/MacBookCard'
import SearchBar from '../components/SearchBar'

export default function Home() {
  const [search, setSearch] = useState('')

  const stats = useMemo(() => {
    const series = new Set(macbooks.map((m) => m.series))
    const years = new Set(macbooks.map((m) => m.year))
    const onSale = macbooks.filter((m) => m.discontinued === '在售').length
    return { total: macbooks.length, series: series.size, yearSpan: `${Math.min(...years)}-${Math.max(...years)}`, onSale }
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return macbooks
    const q = search.toLowerCase()
    return macbooks.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.chip.toLowerCase().includes(q) ||
        m.series.toLowerCase().includes(q) ||
        String(m.year).includes(q) ||
        m.chipType.toLowerCase().includes(q)
    )
  }, [search])

  const featured = useMemo(() => {
    return macbooks.filter((m) => m.discontinued === '在售').slice(0, 4)
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 px-4 text-center w-full" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-3xl mx-auto w-full">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4 leading-tight">
            MacBook
            <br />
            <span style={{ color: 'var(--accent)' }}>收藏博物馆</span>
          </h1>
          <p className="text-base sm:text-lg mb-8 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            收录 {stats.yearSpan} 年苹果全系列 {stats.total} 款 MacBook 机型，从 Intel Core Duo 到 Apple M5，二十年笔记本进化史
          </p>
          <div className="flex justify-center mb-8">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="flex justify-center gap-6 sm:gap-10 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold">{stats.total}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>机型总数</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold">{stats.series}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>产品系列</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold">{stats.onSale}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>在售机型</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold">20</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>年跨度</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Results or Featured */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {search.trim() ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">
                搜索结果
                <span className="text-sm font-normal ml-2" style={{ color: 'var(--text-secondary)' }}>
                  ({filtered.length} 款)
                </span>
              </h2>
              <button onClick={() => setSearch('')} className="text-xs cursor-pointer" style={{ color: 'var(--accent)' }}>
                清除搜索
              </button>
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-16" style={{ color: 'var(--text-secondary)' }}>
                <p className="text-lg mb-2">未找到匹配的机型</p>
                <p className="text-sm">试试搜索 "M4"、"Air"、"2024"</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map((m) => (
                  <MacBookCard key={m.id} macbook={m} />
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {/* Currently on sale */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">当前在售</h2>
              <Link to="/category?status=在售" className="text-xs" style={{ color: 'var(--accent)' }}>
                查看全部 →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
              {featured.map((m) => (
                <MacBookCard key={m.id} macbook={m} />
              ))}
            </div>

            {/* By Series */}
            {['MacBook Air', 'MacBook Pro', 'MacBook'].map((series) => {
              const items = macbooks.filter((m) => m.series === series).slice(-8)
              if (items.length === 0) return null
              return (
                <div key={series} className="mb-16">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">{series}</h2>
                    <Link to={`/category?series=${series}`} className="text-xs" style={{ color: 'var(--accent)' }}>
                      查看全部 →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {items.map((m) => (
                      <MacBookCard key={m.id} macbook={m} />
                    ))}
                  </div>
                </div>
              )
            })}
          </>
        )}
      </section>
    </div>
  )
}
