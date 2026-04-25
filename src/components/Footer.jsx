import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t py-8 px-4" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:underline">首页</Link>
          <Link to="/category" className="hover:underline">分类</Link>
          <Link to="/about" className="hover:underline">关于</Link>
        </div>
        <p>MacBook 收藏站 — 2006-2026 全系列 MacBook 机型博物馆</p>
      </div>
    </footer>
  )
}
