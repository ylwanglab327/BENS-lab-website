# CSS 樣式系統說明

這個資料夾包含整個網站的樣式系統。

## 📁 檔案說明

### 1. `variables.css` - CSS 變數
定義整個網站使用的設計系統變數：
- 顏色系統（主色、輔色、語意化顏色）
- 字體系統（字體家族、大小、粗細）
- 間距系統（統一的間距標準）
- 圓角、陰影、動畫等

**使用方式**：
```css
/* 使用顏色變數 */
color: var(--color-primary);
background: var(--color-secondary);

/* 使用間距變數 */
padding: var(--spacing-4);
margin-bottom: var(--spacing-8);

/* 使用字體變數 */
font-size: var(--font-size-xl);
font-weight: var(--font-weight-bold);
```

### 2. `reset.css` - CSS 重置
重置瀏覽器的預設樣式，確保在不同瀏覽器中顯示一致。
- 統一 box-sizing
- 移除預設 margin/padding
- 標準化表單元素
- 設定基礎的無障礙功能

### 3. `main.css` - 主要樣式
定義網站的全域樣式：
- 排版系統（標題、段落、列表）
- 佈局系統（container、grid、flexbox）
- 工具類別（文字對齊、顏色、間距）
- 基礎動畫

**常用工具類別**：
```html
<!-- 文字對齊 -->
<div class="text-center">置中文字</div>

<!-- 顏色 -->
<p class="text-primary">主色文字</p>
<div class="bg-secondary">輔色背景</div>

<!-- 間距 -->
<div class="mt-8 mb-4">上下間距</div>

<!-- Flexbox -->
<div class="flex items-center justify-between">
  <span>左側</span>
  <span>右側</span>
</div>

<!-- Grid -->
<div class="grid grid-cols-3 gap-6">
  <div>項目 1</div>
  <div>項目 2</div>
  <div>項目 3</div>
</div>
```

### 4. `components.css` - 組件樣式
可重複使用的 UI 組件：
- 按鈕（btn, btn-primary, btn-secondary）
- 卡片（card, card-body, card-footer）
- 徽章（badge）
- 導覽列（navbar）
- 頁腳（footer）
- Hero 區塊（hero）

**組件使用範例**：

**按鈕**：
```html
<button class="btn btn-primary">主要按鈕</button>
<button class="btn btn-secondary">次要按鈕</button>
<button class="btn btn-outline">外框按鈕</button>
<button class="btn btn-lg">大型按鈕</button>
```

**卡片**：
```html
<div class="card">
  <img src="image.jpg" class="card-image" alt="圖片">
  <div class="card-body">
    <h3 class="card-title">標題</h3>
    <p class="card-text">內容文字...</p>
    <button class="btn btn-primary">查看更多</button>
  </div>
</div>
```

**徽章**：
```html
<span class="badge badge-primary">新</span>
<span class="badge badge-success">成功</span>
```

### 5. `responsive.css` - 響應式樣式
針對不同裝置尺寸的樣式調整：
- 手機（< 768px）
- 平板（768px - 1023px）
- 桌面（≥ 1024px）

## 🎨 設計系統

### 顏色
- **主色（Primary）**：#182B49（深藍色）
- **輔色（Secondary）**：#2196F3（科技藍）
- **成功（Success）**：#10B981（綠色）
- **警告（Warning）**：#F59E0B（橙色）
- **錯誤（Error）**：#EF4444（紅色）

### 字體
- **中文**：Noto Sans TC
- **英文**：Poppins
- **程式碼**：Fira Code

### 間距系統
使用 4px 為基準單位：
- `--spacing-1`: 4px
- `--spacing-2`: 8px
- `--spacing-4`: 16px
- `--spacing-8`: 32px
- `--spacing-12`: 48px
- `--spacing-16`: 64px

### 斷點
- **手機**：< 768px
- **平板**：768px - 1023px
- **桌面**：≥ 1024px
- **大桌面**：≥ 1280px

## 📖 在 HTML 中使用

在 HTML 文件中按順序引入 CSS 檔案：

```html
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BENS 實驗室</title>

  <!-- CSS 樣式 - 按順序載入 -->
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <!-- 網頁內容 -->
</body>
</html>
```

## 🔧 自訂樣式

如果需要自訂樣式，建議：
1. 優先使用現有的工具類別組合
2. 使用 CSS 變數保持一致性
3. 新增的樣式放在獨立的 custom.css 中

範例：
```css
/* custom.css */
.my-custom-component {
  padding: var(--spacing-6);
  background: var(--color-primary);
  border-radius: var(--radius-lg);
  color: var(--text-on-primary);
}
```

## 📝 最佳實踐

1. **使用語意化類別名稱**
   - ✅ `.news-card`、`.member-profile`
   - ❌ `.box1`、`.blue-thing`

2. **優先使用工具類別**
   - ✅ `<div class="flex items-center gap-4">`
   - ❌ 為簡單的樣式寫新的 CSS

3. **保持一致性**
   - 使用 CSS 變數而非硬編碼值
   - 遵循既有的間距和顏色系統

4. **響應式優先**
   - 採用行動優先設計
   - 使用 flexbox 和 grid 而非 float

5. **效能考量**
   - 避免過度嵌套選擇器
   - 善用類別而非複雜的後代選擇器
   - 使用 CSS 變數減少重複程式碼

## 🎯 快速參考

### 常用組合

**置中容器**：
```html
<div class="container">
  <!-- 內容自動置中，最大寬度 1200px -->
</div>
```

**卡片網格**：
```html
<div class="grid grid-cols-3 gap-6">
  <div class="card">...</div>
  <div class="card">...</div>
  <div class="card">...</div>
</div>
```

**Hero 區塊**：
```html
<div class="hero">
  <div class="hero-content">
    <h1 class="hero-title">歡迎來到 BENS 實驗室</h1>
    <p class="hero-subtitle">生物電子與奈米系統實驗室</p>
    <button class="btn btn-primary btn-lg">了解更多</button>
  </div>
</div>
```

**Section 標題**：
```html
<div class="section-header">
  <h2 class="section-title">最新消息</h2>
  <p class="section-description">實驗室最新活動與研究成果</p>
</div>
```

---

**提示**：修改 `variables.css` 中的變數值可以快速調整整個網站的設計風格！
