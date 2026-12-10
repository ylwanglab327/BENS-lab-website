# 照片資源索引

本檔案記錄所有從舊網站複製過來的照片資源位置和說明。

## 📁 照片分類與位置

### 1. 成員照片（Members）
- **位置**：`images/members/`
- **來源**：`../member/`
- **數量**：43 張
- **說明**：實驗室成員的個人照片
- **檔案範例**：
  - Abiral.jpg
  - Anil.jpg
  - INDU.jpg
  - Dennis.jpg
  - 等

**使用建議**：
- 用於成員介紹頁面
- 顯示在團隊卡片中
- 建議尺寸：200x200px 或 300x300px（正方形）

---

### 2. 會議照片（Conferences）
- **位置**：`images/gallery/conferences/`
- **來源**：`../conference/`
- **數量**：14 張
- **說明**：實驗室參加各種會議的照片
- **檔案範例**：
  - ECS-223-01.jpg
  - E-MRS-2013_Fall.jpg
  - NAMIS.jpg
  - toronto_web_banner.jpg
  - 等

**使用建議**：
- 用於研究成果頁面
- 會議活動展示
- 相簿中的「會議」分類

---

### 3. 實驗室活動照片（Activities）
- **位置**：`images/gallery/activities/`
- **來源**：`../images/`
- **數量**：111 張（包含子資料夾）
- **說明**：實驗室各種活動、新聞、獲獎等照片
- **主要類型**：
  - 聖誕派對（Christmas Party）
  - 感恩節活動（Thanksgiving）
  - 尾牙活動
  - 獲獎照片
  - 會議參與
  - 實驗室日常

**檔案範例**：
- 2021-12-23-1.jpg（2021 Christmas Party）
- 2021-11-24-1.jpg（2021 Thanksgiving）
- 2021-09-24-1.jpg（109年產學合作績優教師）
- 2020-12-09-1.jpg（2020 Christmas Party）
- 等

**使用建議**：
- 用於首頁最新消息
- 新聞詳細頁面
- 相簿展示
- 可依年份或活動類型進一步分類

---

## 📝 照片命名規則

### 現有檔名類型
1. **年份-日期格式**：`2021-12-23-1.jpg`
2. **數字格式**：`131967465-1.jpg`
3. **描述性名稱**：`2018Christmas Party.jpg`
4. **人名格式**：`Abiral.jpg`

### 建議的新命名規則
為了更好的管理，建議未來新增照片時使用：
- 格式：`年份-月份-日期-描述.jpg`
- 範例：`2025-01-20-annual-dinner.jpg`
- 或：`活動類型-年份-編號.jpg`
- 範例：`christmas-party-2025-01.jpg`

---

## 🔍 如何使用這些照片

### 在 HTML 中引用
```html
<!-- 成員照片 -->
<img src="images/members/INDU.jpg" alt="INDU">

<!-- 會議照片 -->
<img src="images/gallery/conferences/ECS-223-01.jpg" alt="ECS 223 Meeting">

<!-- 活動照片 -->
<img src="images/gallery/activities/2021-12-23-1.jpg" alt="2021 Christmas Party">
```

### 在 JSON 資料中引用
```json
{
  "image": "images/gallery/activities/2021-12-23-1.jpg"
}
```

---

## 📊 照片統計

| 分類 | 位置 | 數量 | 用途 |
|------|------|------|------|
| 成員照片 | `images/members/` | 43 | 成員介紹頁面 |
| 會議照片 | `images/gallery/conferences/` | 14 | 研究成果、會議活動 |
| 實驗室活動 | `images/gallery/activities/` | 111 | 最新消息、相簿 |
| **總計** | - | **168** | - |

---

## ⚠️ 注意事項

### 圖片優化建議
1. **壓縮大小**：建議每張照片 < 500KB
2. **建議尺寸**：
   - 成員照片：300x300px（正方形）
   - 新聞照片：800x600px 或 600x400px
   - Hero 背景：1920x1080px
3. **壓縮工具**：
   - TinyPNG (https://tinypng.com/)
   - ImageOptim (Mac)
   - FileOptimizer (Windows)

### 檔案管理
- 定期清理不使用的照片
- 保持原始檔案備份
- 新增照片時使用英文檔名
- 避免空格和特殊字元

---

## 🗂️ 未來分類建議

建議將 `images/gallery/activities/` 中的照片進一步分類：

```
images/gallery/activities/
├── 2021/
│   ├── christmas-party/
│   ├── thanksgiving/
│   └── awards/
├── 2020/
│   ├── christmas-party/
│   └── thanksgiving/
└── 2019/
    └── conferences/
```

或依活動類型分類：

```
images/gallery/
├── activities/
│   ├── christmas-parties/
│   ├── thanksgiving/
│   ├── annual-dinners/
│   └── daily-life/
├── awards/
├── conferences/
└── research/
```

---

## 📅 更新記錄

- 2025-01-XX - 初始建立，從舊網站複製所有照片
  - 成員照片：43 張
  - 會議照片：14 張
  - 活動照片：111 張

---

**說明**：本索引檔案用於記錄和管理網站所有圖片資源，方便未來維護和更新。
