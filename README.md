# BENS 實驗室新網站

這是國立清華大學生物電子與奈米系統實驗室（BENS）的全新網站專案。

## 📁 專案結構

```
new-website/
├── css/                    # CSS 樣式檔案
│   ├── reset.css          # CSS 重置
│   ├── variables.css      # CSS 變數（顏色、字體）
│   ├── main.css           # 主要樣式
│   ├── components.css     # 組件樣式
│   └── responsive.css     # 響應式樣式
│
├── js/                     # JavaScript 檔案
│   ├── main.js            # 主要邏輯
│   ├── data-loader.js     # 載入 JSON 資料
│   ├── carousel.js        # 輪播功能
│   └── utils.js           # 工具函式
│
├── images/                 # 圖片資源
│   ├── hero/              # 首頁 Hero 背景圖
│   ├── news/              # 最新消息照片
│   ├── members/           # 成員照片
│   ├── research/          # 研究照片
│   ├── gallery/           # 相簿照片
│   └── icons/             # 圖示
│
├── data/                   # JSON 資料檔案
│   ├── news.json          # 最新消息
│   ├── members.json       # 成員資料
│   ├── publications.json  # 論文資料
│   ├── awards.json        # 獲獎記錄
│   └── gallery.json       # 相簿分類
│
├── assets/                 # 其他資源
│   ├── fonts/             # 自訂字體
│   └── documents/         # PDF 文件
│
├── index.html             # 首頁
├── about.html             # 關於我們
├── members.html           # 成員介紹
├── research.html          # 研究成果
├── news.html              # 最新消息
├── gallery.html           # 相簿
├── contact.html           # 聯絡我們
└── README.md              # 本檔案
```

## 🚀 本地測試

### 方法 1：使用 PHP 內建伺服器
```bash
cd "D:\清華大學\王玉麟實驗室\WWW\new-website"
php -S localhost:8000
```

### 方法 2：使用 Python
```bash
cd "D:\清華大學\王玉麟實驗室\WWW\new-website"
python -m http.server 8000
```

### 方法 3：使用 VS Code Live Server
1. 安裝 Live Server 擴充功能
2. 在 VS Code 中開啟 index.html
3. 右鍵選擇 "Open with Live Server"

然後在瀏覽器開啟：`http://localhost:8000`

## 📝 內容更新方式

### 更新最新消息
編輯 `data/news.json` 檔案，按照以下格式新增：

```json
{
  "id": 1,
  "date": "2025-01-20",
  "title": "消息標題",
  "category": "活動",
  "summary": "簡短摘要...",
  "image": "images/news/photo.jpg",
  "content": "詳細內容..."
}
```

### 新增照片
1. 將照片放入對應的 `images/` 子資料夾
2. 檔名使用英文，例如：`annual-dinner-2025.jpg`
3. 建議壓縮圖片至 < 500KB

## ⚠️ 重要提醒

### 路徑規則
- ✅ 所有路徑都使用相對路徑
- ❌ 不要使用絕對路徑（例如：D:\...）

### 檔案命名
- ✅ 只使用英文、數字、連字號（-）、底線（_）
- ✅ 檔案名稱全部小寫
- ❌ 不要使用中文檔名或空格

### 圖片處理
- 壓縮圖片至適當大小（< 500KB）
- 建議使用 TinyPNG 線上壓縮
- 建議寬度：500-800px

## 📚 參考文件

- 完整計劃：`../WEBSITE_REDESIGN_PLAN.md`
- 參考網站：https://sites.google.com/view/biomagnes/home

## 🔄 版本記錄

- 2025-01-XX - 專案初始化，建立基本結構
