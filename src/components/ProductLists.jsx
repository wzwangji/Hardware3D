import { Box, FileBox, Headset, Rotate3D, Settings2, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import { capabilityItems, getMaterial } from '../domain/hardwareData.js'

const featureIcons = [Box, SlidersHorizontal, Rotate3D, Settings2, FileBox, ShieldCheck]

export function ProductMiniature({ product }) {
  const material = getMaterial(product.materialId)
  return (
    <div className={`product-miniature type-${product.modelType}`} style={{ '--metal': material.swatch }}>
      <span />
      <span />
      <span />
    </div>
  )
}

export function ProductRail({ products, selectedProductId, onSelectProduct }) {
  return (
    <section className="product-rail">
      <header>
        <h2>推荐产品</h2>
        <button type="button">查看更多 ›</button>
      </header>
      <div className="product-card-row">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            className={selectedProductId === product.id ? 'product-card active' : 'product-card'}
            onClick={() => onSelectProduct(product.id)}
          >
            <ProductMiniature product={product} />
            <strong>{product.name}</strong>
            <span>{product.modelNo}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function EmptyResults({ onReset }) {
  return (
    <section className="empty-results">
      <Headset size={28} />
      <h2>未找到匹配产品</h2>
      <p>请调整搜索关键词、产品分类或材质筛选。</p>
      <button type="button" onClick={onReset}>重置筛选</button>
    </section>
  )
}

export function CapabilityBar() {
  return (
    <footer className="capability-bar">
      {capabilityItems.map(([title, note], index) => {
        const Icon = featureIcons[index] || Box
        return (
          <div key={title} className="capability-item">
            <span><Icon size={22} /></span>
            <div>
              <strong>{title}</strong>
              <small>{note}</small>
            </div>
          </div>
        )
      })}
    </footer>
  )
}
