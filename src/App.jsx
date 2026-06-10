import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { DetailPanel } from './components/DetailPanel.jsx'
import { CapabilityBar, EmptyResults, ProductRail } from './components/ProductLists.jsx'
import { ProductStage } from './components/ProductStage.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { TopNav } from './components/TopNav.jsx'
import { filterProducts, getRecommendedProducts, products } from './domain/hardwareData.js'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeMaterial, setActiveMaterial] = useState('all')
  const [selectedProductId, setSelectedProductId] = useState('hx-2023-ss')
  const [favorites, setFavorites] = useState([])
  const [toast, setToast] = useState('五金 3D 展示平台已就绪')

  const filteredProducts = useMemo(() => filterProducts({
    searchTerm,
    categoryId: activeCategory,
    materialId: activeMaterial,
  }), [activeCategory, activeMaterial, searchTerm])

  const storedSelectedProduct = products.find((product) => product.id === selectedProductId) || products[0]
  const selectedProduct = filteredProducts.length > 0
    ? filteredProducts.find((product) => product.id === selectedProductId) || filteredProducts[0]
    : storedSelectedProduct
  const railProducts = filteredProducts.length > 0
    ? filteredProducts.filter((product) => product.id !== selectedProduct.id).slice(0, 6)
    : getRecommendedProducts(selectedProduct.id)
  const favorite = favorites.includes(selectedProduct.id)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  function notify(message) {
    setToast(message)
  }

  function resetFilters() {
    setSearchTerm('')
    setActiveCategory('all')
    setActiveMaterial('all')
    setSelectedProductId('hx-2023-ss')
    notify('筛选已重置')
  }

  function toggleFavorite() {
    setFavorites((current) => {
      const exists = current.includes(selectedProduct.id)
      notify(exists ? '已取消收藏' : '已加入收藏')
      return exists ? current.filter((id) => id !== selectedProduct.id) : [...current, selectedProduct.id]
    })
  }

  return (
    <main className="app-shell">
      <TopNav
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        favoriteCount={favorites.length}
      />

      <div className="workspace-grid">
        <Sidebar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeMaterial={activeMaterial}
          onMaterialChange={setActiveMaterial}
        />

        <section className="center-column">
          {filteredProducts.length === 0 ? (
            <EmptyResults onReset={resetFilters} />
          ) : (
            <ProductStage product={selectedProduct} onNotify={notify} />
          )}
          <ProductRail
            products={railProducts}
            selectedProductId={selectedProduct.id}
            onSelectProduct={(id) => {
              setSelectedProductId(id)
              notify('产品已切换')
            }}
          />
        </section>

        <DetailPanel
          product={selectedProduct}
          favorite={favorite}
          onToggleFavorite={toggleFavorite}
          onNotify={notify}
        />
      </div>

      <CapabilityBar />

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </main>
  )
}

export default App
