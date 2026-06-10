import { Boxes, Headphones, Wrench } from 'lucide-react'
import { categories, getMaterial, materials } from '../domain/hardwareData.js'

const categoryIcons = ['⚙', '╱', '⌁', '▣', '◇', '⌂', '◌', '⌘', '◎']

export function Sidebar({ activeCategory, onCategoryChange, activeMaterial, onMaterialChange }) {
  return (
    <aside className="sidebar">
      <section className="side-panel">
        <h2>产品分类</h2>
        <div className="category-list">
          <button
            type="button"
            className={activeCategory === 'all' ? 'category-row active' : 'category-row'}
            onClick={() => onCategoryChange('all')}
          >
            <span className="category-icon"><Boxes size={16} /></span>
            <strong>全部产品</strong>
            <small>6</small>
          </button>
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              className={activeCategory === category.id ? 'category-row active' : 'category-row'}
              onClick={() => onCategoryChange(category.id)}
            >
              <span className="category-icon">{categoryIcons[index]}</span>
              <strong>{category.name}</strong>
              <small>{category.count}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="side-panel material-panel">
        <h2>材质筛选</h2>
        <button
          type="button"
          className={activeMaterial === 'all' ? 'material-row active' : 'material-row'}
          onClick={() => onMaterialChange('all')}
        >
          <span className="swatch all"><Wrench size={13} /></span>
          <strong>全部材质</strong>
        </button>
        {materials.map((material) => (
          <button
            key={material.id}
            type="button"
            className={activeMaterial === material.id ? 'material-row active' : 'material-row'}
            onClick={() => onMaterialChange(material.id)}
          >
            <span className="swatch" style={{ background: material.swatch }} />
            <strong>{material.name}</strong>
            {activeMaterial === material.id && <small>✓</small>}
          </button>
        ))}
      </section>

      <section className="support-panel">
        <h2>需要帮助?</h2>
        <p>我们的团队随时为您提供专业支持</p>
        <button type="button">
          <Headphones size={17} />
          联系我们
        </button>
        {activeMaterial !== 'all' && (
          <span className="filter-hint">当前材质：{getMaterial(activeMaterial).name}</span>
        )}
      </section>
    </aside>
  )
}
