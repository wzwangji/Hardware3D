import { Camera, Maximize2, Move3D, RefreshCw, Ruler, ScanSearch, ZoomIn } from 'lucide-react'
import { useRef, useState } from 'react'
import { HardwareViewer } from '../viewer/HardwareViewer.jsx'

export function ProductStage({ product, onNotify }) {
  const canvasRef = useRef(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [resetNonce, setResetNonce] = useState(0)
  const [activeThumb, setActiveThumb] = useState(0)

  function handleScreenshot() {
    const canvas = canvasRef.current
    if (!canvas) {
      onNotify('当前浏览器暂不支持截图')
      return
    }
    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `${product.modelNo.replace(/\s+/g, '-')}-3d.png`
    link.click()
    onNotify('截图已保存')
  }

  function handleMeasure() {
    onNotify('测量工具入口已打开，真实尺寸标注将在后续版本接入')
  }

  const thumbs = [0, 1, 2, 3, 4]

  return (
    <section className="stage-card">
      <div className="viewer-mode-pill">
        <span>3D</span>
      </div>

      <div className="stage-tools" aria-label="3D 查看工具">
        <button type="button" className={autoRotate ? 'active' : ''} onClick={() => {
          setAutoRotate((current) => !current)
          onNotify(autoRotate ? '已暂停自动旋转' : '已开启自动旋转')
        }}>
          <Move3D size={19} />
          <span>旋转</span>
        </button>
        <button type="button" onClick={() => onNotify('可使用鼠标滚轮或触控板缩放模型')}>
          <ZoomIn size={19} />
          <span>缩放</span>
        </button>
        <button type="button" onClick={() => onNotify('拖拽模型区域可调整观察角度')}>
          <Maximize2 size={19} />
          <span>平移</span>
        </button>
        <button type="button" onClick={() => setResetNonce((value) => value + 1)}>
          <RefreshCw size={19} />
          <span>重置</span>
        </button>
        <button type="button" onClick={handleScreenshot}>
          <Camera size={19} />
          <span>截图</span>
        </button>
        <button type="button" onClick={handleMeasure}>
          <Ruler size={19} />
          <span>测量</span>
        </button>
      </div>

      <div className="viewer-wrap">
        <HardwareViewer
          product={product}
          autoRotate={autoRotate}
          resetNonce={resetNonce}
          onCanvasReady={(canvas) => {
            canvasRef.current = canvas
          }}
        />
      </div>

      <button type="button" className="stage-arrow left" aria-label="上一个视角" onClick={() => setResetNonce((value) => value + 1)}>
        ‹
      </button>
      <button type="button" className="stage-arrow right" aria-label="下一个视角" onClick={() => setResetNonce((value) => value + 1)}>
        ›
      </button>

      <div className="thumbnail-strip">
        {thumbs.map((thumb) => (
          <button
            key={thumb}
            type="button"
            className={activeThumb === thumb ? 'active' : ''}
            onClick={() => {
              setActiveThumb(thumb)
              setResetNonce((value) => value + 1)
            }}
            aria-label={`切换视角 ${thumb + 1}`}
          >
            <ScanSearch size={16} />
            <span>{product.modelType}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
