# 上海骏魁五金 3D 展示平台

独立的 React + Vite + Three.js 五金产品 3D 展示平台，直接位于 `Hardware3D` 根目录。`3DCellForge-main` 仅作为参考项目保留，不参与当前应用构建。

## 功能

- 五金产品分类、材质筛选和名称/型号搜索
- 3D 产品展示，只保留 3D 模式
- 旋转、缩放提示、平移提示、重置视角、截图、测量入口
- 产品参数、材质、表面处理、报价入口、图纸下载占位
- 推荐产品列表和平台能力说明

## 运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

静态检查：

```bash
npm run lint
```

## 产品数据

首批产品数据位于 `src/domain/hardwareData.js`。后续接入真实 GLB 时，可以给产品增加模型资源字段，并在 `src/viewer/HardwareViewer.jsx` 中按需替换程序化模型渲染。
