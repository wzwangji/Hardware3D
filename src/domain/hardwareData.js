export const categories = [
  { id: 'hinge', name: '铰链合页', count: 24 },
  { id: 'slide', name: '滑轨导轨', count: 18 },
  { id: 'handle', name: '拉手把手', count: 32 },
  { id: 'connector', name: '连接件', count: 27 },
  { id: 'fastener', name: '螺丝螺母', count: 128 },
  { id: 'door-window', name: '门窗五金', count: 36 },
  { id: 'furniture', name: '家具五金', count: 42 },
  { id: 'tooling', name: '工具配件', count: 53 },
  { id: 'mechanical', name: '机械零件', count: 67 },
]

export const materials = [
  { id: 'stainless', name: '不锈钢', swatch: 'linear-gradient(135deg, #f6f7f8, #9fa6ad 48%, #ffffff 56%, #747b83)' },
  { id: 'black', name: '黑色氧化', swatch: 'linear-gradient(135deg, #333, #050607 48%, #777)' },
  { id: 'zinc', name: '镀锌', swatch: 'linear-gradient(135deg, #eef2f5, #aeb7bf 48%, #d9dee3)' },
  { id: 'brass', name: '黄铜', swatch: 'linear-gradient(135deg, #f4d36b, #b98621 48%, #fff1a3)' },
  { id: 'nickel', name: '哑光银', swatch: 'linear-gradient(135deg, #f2f4f6, #b8bec4 48%, #7f8790)' },
]

export const products = [
  {
    id: 'hx-2023-ss',
    name: '缓冲阻尼铰链',
    modelNo: 'HX-2023-SS',
    categoryId: 'hinge',
    materialId: 'stainless',
    material: '不锈钢 304',
    finish: '拉丝',
    modelType: 'hinge',
    drawingUrl: '/drawings/hardware-drawing-placeholder.txt',
    description: '适用于柜门、展示柜和高频开合家具，带缓冲阻尼结构，开合顺滑稳定。',
    specs: [
      ['展开角度', '110°'],
      ['杯孔直径', '35mm'],
      ['杯孔深度', '11.5mm'],
      ['面板厚度', '14-21mm'],
      ['主要材质', 'SUS304'],
      ['承重范围', '2-5kg/对'],
      ['缓冲类型', '液压缓冲'],
    ],
  },
  {
    id: 'sg-4520',
    name: '三节滑轨',
    modelNo: 'SG-4520',
    categoryId: 'slide',
    materialId: 'zinc',
    material: '冷轧钢',
    finish: '镀锌',
    modelType: 'slide',
    drawingUrl: '/drawings/hardware-drawing-placeholder.txt',
    description: '三节全拉出结构，适合抽屉、工具柜和工业设备滑动组件。',
    specs: [
      ['长度', '450mm'],
      ['宽度', '45mm'],
      ['承重', '35kg/副'],
      ['行程', '全拉出'],
      ['安装方式', '侧装'],
      ['静音结构', '滚珠导向'],
    ],
  },
  {
    id: 'ls-128-ss',
    name: '不锈钢拉手',
    modelNo: 'LS-128-SS',
    categoryId: 'handle',
    materialId: 'stainless',
    material: '不锈钢 304',
    finish: '拉丝',
    modelType: 'handle',
    drawingUrl: '/drawings/hardware-drawing-placeholder.txt',
    description: '圆角弧形拉手，握持舒适，适用于柜门、抽屉和设备面板。',
    specs: [
      ['孔距', '128mm'],
      ['总长', '168mm'],
      ['高度', '38mm'],
      ['管径', '12mm'],
      ['安装螺丝', 'M4'],
      ['边角处理', '圆角抛光'],
    ],
  },
  {
    id: 'lj-2020',
    name: '直角连接件',
    modelNo: 'LJ-2020',
    categoryId: 'connector',
    materialId: 'zinc',
    material: '碳钢',
    finish: '镀锌',
    modelType: 'connector',
    drawingUrl: '/drawings/hardware-drawing-placeholder.txt',
    description: 'L 型加固连接件，适合框架、柜体和型材结构的直角固定。',
    specs: [
      ['规格', '60 x 60mm'],
      ['厚度', '3mm'],
      ['孔径', '6.5mm'],
      ['孔数', '6'],
      ['折弯角度', '90°'],
      ['表面处理', '蓝白锌'],
    ],
  },
  {
    id: 'm6-20',
    name: '内六角螺栓',
    modelNo: 'M6 x 20',
    categoryId: 'fastener',
    materialId: 'black',
    material: '合金钢 12.9级',
    finish: '黑色氧化',
    modelType: 'bolt',
    drawingUrl: '/drawings/hardware-drawing-placeholder.txt',
    description: '高强度内六角圆柱头螺栓，适用于机械装配和设备紧固。',
    specs: [
      ['螺纹规格', 'M6'],
      ['长度', '20mm'],
      ['头部直径', '10mm'],
      ['强度等级', '12.9'],
      ['牙型', '公制粗牙'],
      ['驱动方式', '内六角'],
    ],
  },
  {
    id: 'an-2019',
    name: '暗藏式合页',
    modelNo: 'AN-2019',
    categoryId: 'hinge',
    materialId: 'nickel',
    material: '锌合金',
    finish: '哑光银',
    modelType: 'concealedHinge',
    drawingUrl: '/drawings/hardware-drawing-placeholder.txt',
    description: '隐藏安装结构，适用于高端柜门、暗门和需要简洁外观的开合场景。',
    specs: [
      ['开启角度', '180°'],
      ['单只承重', '8kg'],
      ['安装深度', '21mm'],
      ['调节范围', '三维可调'],
      ['适配门厚', '18-28mm'],
      ['开合寿命', '50000次'],
    ],
  },
]

export const capabilityItems = [
  ['高精度 3D 模型', '毫米级精度还原产品细节'],
  ['多种材质与表面', '真实材质渲染效果'],
  ['在线交互体验', '360° 旋转查看产品'],
  ['参数化配置', '支持尺寸参数自定义'],
  ['多格式导出', '支持 GLB/OBJ/STL'],
  ['专业技术支持', '7 x 24 小时服务'],
]

export function getCategoryName(categoryId) {
  return categories.find((category) => category.id === categoryId)?.name || '五金产品'
}

export function getMaterial(materialId) {
  return materials.find((material) => material.id === materialId) || materials[0]
}

export function getRecommendedProducts(productId) {
  return products.filter((product) => product.id !== productId).slice(0, 6)
}

export function filterProducts({ searchTerm, categoryId, materialId }) {
  const keyword = searchTerm.trim().toLowerCase()
  return products.filter((product) => {
    const matchesSearch = !keyword || [product.name, product.modelNo, product.material, product.finish]
      .join(' ')
      .toLowerCase()
      .includes(keyword)
    const matchesCategory = categoryId === 'all' || product.categoryId === categoryId
    const matchesMaterial = materialId === 'all' || product.materialId === materialId
    return matchesSearch && matchesCategory && matchesMaterial
  })
}
