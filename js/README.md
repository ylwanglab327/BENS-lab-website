# JavaScript 功能說明

這個資料夾包含網站的所有 JavaScript 互動功能。

## 📁 檔案說明

### `main.js` - 主要互動功能

整個網站的核心 JavaScript 功能，包含：

#### 1. 導覽列功能

**行動版選單切換**
- 漢堡選單按鈕點擊開關
- 點擊選單項目後自動關閉
- 點擊選單外部關閉
- ESC 鍵關閉選單
- 選單開啟時防止背景滾動

**導覽列滾動效果**
- 向下滾動超過 100px 時增加陰影
- 提升導覽列的視覺層次

**當前頁面連結高亮**
- 自動偵測當前頁面
- 在導覽列中標記為 active 狀態

#### 2. 平滑滾動

**錨點平滑滾動**
- 點擊 `#` 開頭的連結時平滑滾動至目標位置
- 自動計算導覽列高度作為偏移
- 改善使用者體驗

#### 3. 回到頂部按鈕

**自動顯示/隱藏**
- 向下滾動超過 300px 時顯示
- 點擊按鈕平滑滾動回頂部
- 帶有淡入淡出動畫效果

#### 4. 滾動動畫（可選）

**元素進入視窗時觸發動畫**
- 使用 Intersection Observer API
- 監控卡片和區塊進入視窗
- 觸發 slideUp 動畫效果
- 預設為註解狀態，需要時可啟用

#### 5. 圖片延遲載入

**Lazy Loading**
- 使用 Intersection Observer API
- 只載入進入視窗的圖片
- 提升頁面載入效能
- 降低初始頻寬使用

使用方式：
```html
<!-- 使用 data-src 取代 src -->
<img data-src="images/photo.jpg" alt="照片描述">
```

#### 6. 表單驗證

**簡單的客戶端驗證**
- 必填欄位檢查
- Email 格式驗證
- 即時錯誤提示
- 輸入時自動移除錯誤狀態

使用方式：
```html
<form data-validate>
  <input type="text" required placeholder="姓名">
  <input type="email" required placeholder="Email">
  <button type="submit">送出</button>
</form>
```

#### 7. 工具函數

**Debounce**
- 延遲執行函數
- 用於優化滾動、調整視窗大小等高頻事件

**Throttle**
- 限制函數執行頻率
- 確保函數在指定時間內最多執行一次

## 🚀 使用方式

### 在 HTML 中引入

在 HTML 文件的 `</body>` 標籤之前引入：

```html
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <!-- ... -->
</head>
<body>
  <!-- 網頁內容 -->

  <!-- JavaScript -->
  <script src="js/main.js"></script>
</body>
</html>
```

### 自動初始化

所有功能會在 DOM 載入完成後自動初始化，無需額外設定。

## 📖 功能範例

### 行動版選單

HTML 結構：
```html
<nav class="navbar">
  <div class="navbar-container">
    <a href="index.html" class="navbar-logo">BENS Lab</a>

    <!-- 選單項目 -->
    <ul class="navbar-menu" id="navbarMenu">
      <li><a href="index.html" class="navbar-link">首頁</a></li>
      <li><a href="about.html" class="navbar-link">關於我們</a></li>
      <!-- 更多項目... -->
    </ul>

    <!-- 漢堡選單按鈕 -->
    <button class="navbar-toggle" id="navbarToggle">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</nav>
```

JavaScript 會自動：
1. 監聽 `navbarToggle` 按鈕的點擊事件
2. 切換 `navbarMenu` 的 `active` 類別
3. 處理選單開關的所有互動邏輯

### 回到頂部按鈕

按鈕會自動創建，無需在 HTML 中手動添加。

如果想自訂按鈕，可以在 HTML 中加入：
```html
<button id="backToTop" class="back-to-top">
  <i class="fas fa-arrow-up"></i>
</button>
```

### 平滑滾動

自動處理所有 `#` 開頭的錨點連結：
```html
<a href="#research">研究領域</a>

<!-- 頁面中的目標區塊 -->
<section id="research">
  <h2>研究領域</h2>
  <!-- 內容... -->
</section>
```

### 圖片延遲載入

將 `src` 改為 `data-src`：
```html
<!-- 一般圖片 -->
<img src="images/photo.jpg" alt="立即載入">

<!-- 延遲載入 -->
<img data-src="images/photo.jpg" alt="延遲載入">
```

## ⚙️ 配置選項

### 啟用滾動動畫

在 `main.js` 的初始化區塊中，取消這行的註解：
```javascript
document.addEventListener('DOMContentLoaded', () => {
  // ...

  // 初始化動畫（可選）
  initScrollAnimations(); // ← 取消註解這行

  // ...
});
```

### 調整回到頂部按鈕出現時機

修改 `initBackToTop()` 函數中的數值：
```javascript
// 滾動超過 300px 時顯示（預設）
if (window.pageYOffset > 300) {
  backToTopBtn.classList.add('show');
}

// 改為 500px
if (window.pageYOffset > 500) {
  backToTopBtn.classList.add('show');
}
```

### 調整導覽列陰影出現時機

修改 `initNavbarScroll()` 函數：
```javascript
// 滾動超過 100px 時增加陰影（預設）
if (scrollTop > 100) {
  navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
}
```

## 🔧 進階使用

### 使用全域 API

所有主要函數都匯出到 `window.BENSLab` 物件：

```javascript
// 在其他腳本中使用
window.BENSLab.debounce(myFunction, 300);
window.BENSLab.throttle(myFunction, 1000);

// 手動重新初始化某個功能
window.BENSLab.initMobileMenu();
window.BENSLab.initSmoothScroll();
```

### 自訂事件監聽

```javascript
document.addEventListener('DOMContentLoaded', () => {
  // 在初始化後執行自訂程式碼
  const myCustomFunction = () => {
    console.log('自訂功能');
  };

  myCustomFunction();
});
```

## 🎯 效能考量

### 1. 使用 Debounce/Throttle

對於高頻事件（如滾動、調整視窗大小），使用 debounce 或 throttle：

```javascript
// 未優化
window.addEventListener('scroll', () => {
  // 每次滾動都執行（可能每秒數十次）
  doSomething();
});

// 已優化
window.addEventListener('scroll', window.BENSLab.throttle(() => {
  // 最多每 250ms 執行一次
  doSomething();
}, 250));
```

### 2. 使用 Intersection Observer

取代傳統的 scroll 事件監聽：

```javascript
// ❌ 不建議：scroll 事件
window.addEventListener('scroll', () => {
  elements.forEach(el => {
    if (isInViewport(el)) {
      // 做某事
    }
  });
});

// ✅ 建議：Intersection Observer
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 做某事
    }
  });
});
elements.forEach(el => observer.observe(el));
```

### 3. 圖片延遲載入

使用 `data-src` 屬性延遲載入圖片，減少初始載入時間。

## 📱 瀏覽器兼容性

### 現代瀏覽器支援
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### Intersection Observer API
- Chrome 51+
- Firefox 55+
- Safari 12.1+
- 提供 Fallback 機制（直接載入）

### 如需支援舊版瀏覽器

可加入 Polyfill：
```html
<script src="https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver"></script>
<script src="js/main.js"></script>
```

## 🐛 除錯技巧

### 開啟 Console 訊息

網站初始化時會在 Console 中顯示：
```
🔬 BENS Laboratory Website initialized
```

### 檢查功能是否正常運作

在瀏覽器 Console 中執行：
```javascript
// 檢查全域物件是否存在
console.log(window.BENSLab);

// 測試功能
window.BENSLab.initMobileMenu();
```

### 常見問題

**問題：行動版選單無法開啟**
- 檢查 HTML 中是否有 `id="navbarToggle"` 和 `id="navbarMenu"`
- 檢查 CSS 是否正確載入
- 確認沒有 JavaScript 錯誤（開啟 Console 查看）

**問題：回到頂部按鈕沒有顯示**
- 向下滾動超過 300px
- 檢查 CSS 中是否有 `.back-to-top` 樣式
- 確認 `z-index` 沒有被其他元素覆蓋

**問題：平滑滾動不生效**
- 檢查錨點連結格式是否正確（`href="#sectionId"`）
- 確認目標元素存在（`id="sectionId"`）
- 檢查是否有其他 JavaScript 阻止預設行為

## 📝 最佳實踐

1. **保持簡潔**
   - 不要添加不必要的功能
   - 只啟用需要的互動效果

2. **效能優先**
   - 使用 debounce/throttle 優化事件
   - 善用 Intersection Observer
   - 延遲載入非關鍵資源

3. **無障礙設計**
   - 確保鍵盤導航可用（Tab、Enter、ESC）
   - 添加適當的 ARIA 屬性
   - 保持語意化的 HTML

4. **漸進增強**
   - JavaScript 失效時網站仍可用
   - 提供 Fallback 機制
   - 不依賴 JavaScript 做基礎功能

5. **測試**
   - 在不同瀏覽器測試
   - 測試行動版和桌面版
   - 檢查 Console 是否有錯誤

## 🔗 相關資源

- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [Debouncing and Throttling](https://css-tricks.com/debouncing-throttling-explained-examples/)
- [Smooth Scrolling](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior)
- [Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)

---

**提示**：所有功能都設計為即插即用，修改 HTML 結構時記得保持相應的 ID 和 class 名稱！
