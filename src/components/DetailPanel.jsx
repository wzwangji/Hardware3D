import { Download, Heart, Send } from 'lucide-react'
import { getMaterial } from '../domain/hardwareData.js'

export function DetailPanel({ product, favorite, onToggleFavorite, onNotify }) {
  const material = getMaterial(product.materialId)

  function handleQuote() {
    onNotify(`已记录 ${product.name} 报价需求`)
  }

  function handleDownload() {
    const link = document.createElement('a')
    link.href = product.drawingUrl
    link.download = `${product.modelNo.replace(/\s+/g, '-')}-drawing.txt`
    link.click()
    onNotify('图纸占位文件已下载')
  }

  return (
    <aside className="detail-card">
      <header>
        <div>
          <h1>{product.name}</h1>
          <p>{product.modelNo}</p>
        </div>
        <button type="button" className={favorite ? 'favorite active' : 'favorite'} onClick={onToggleFavorite} aria-pressed={favorite}>
          <Heart size={23} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </header>

      <div className="detail-section">
        <span>材质</span>
        <strong>{product.material}</strong>
        <i style={{ background: material.swatch }} />
      </div>

      <div className="detail-section">
        <span>表面处理</span>
        <strong>{product.finish}</strong>
        <i style={{ background: material.swatch }} />
      </div>

      <section className="spec-section">
        <h2>产品规格</h2>
        <dl>
          {product.specs.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="product-desc">{product.description}</p>

      <div className="detail-actions">
        <button type="button" className="primary" onClick={handleQuote}>
          <Send size={18} />
          获取报价
        </button>
        <button type="button" onClick={handleDownload}>
          <Download size={18} />
          下载图纸
        </button>
      </div>
    </aside>
  )
}
