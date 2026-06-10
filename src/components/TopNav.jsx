import { Bell, Box, Heart, Search, UserRound } from 'lucide-react'

export function TopNav({ searchTerm, onSearchChange, favoriteCount }) {
  return (
    <header className="top-nav">
      <div className="brand">
        <div className="brand-logo">
          <Box size={28} strokeWidth={2.4} />
        </div>
        <div>
          <strong>上海骏魁</strong>
          <span>五金 3D 展示平台</span>
        </div>
      </div>

      <nav className="main-tabs" aria-label="主导航">
        {['首页', '产品分类', '3D 展示', '参数配置', '应用场景', '技术支持', '关于我们'].map((item, index) => (
          <button key={item} type="button" className={index === 0 ? 'active' : ''}>
            {item}
          </button>
        ))}
      </nav>

      <label className="search-box">
        <span className="sr-only">搜索产品</span>
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="搜索产品名称/型号"
        />
        <Search size={19} />
      </label>

      <div className="nav-actions">
        <button type="button" title="收藏">
          <Heart size={22} />
          <span>收藏</span>
          {favoriteCount > 0 && <em>{favoriteCount}</em>}
        </button>
        <button type="button" title="消息">
          <Bell size={22} />
          <span>消息</span>
        </button>
        <button type="button" title="登录">
          <UserRound size={22} />
          <span>登录</span>
        </button>
      </div>
    </header>
  )
}
