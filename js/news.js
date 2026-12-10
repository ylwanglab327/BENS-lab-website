/**
 * News Page JavaScript
 * 最新消息頁面的動態功能
 */

// 全域變數
let newsData = null;
let currentCategory = 'all';
let searchQuery = '';

/**
 * 初始化最新消息頁面
 */
async function initNewsPage() {
  try {
    // 載入最新消息資料
    await loadNewsData();

    // 渲染分類按鈕
    renderFilterButtons();

    // 渲染新聞列表
    renderNewsList();

    // 初始化搜尋功能
    initSearch();

    // 隱藏載入動畫
    document.getElementById('loadingSpinner').style.display = 'none';
  } catch (error) {
    console.error('載入最新消息失敗:', error);
    showError();
  }
}

/**
 * 載入最新消息 JSON 資料
 */
async function loadNewsData() {
  try {
    const response = await fetch('data/news.json');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    newsData = await response.json();
    console.log('最新消息資料載入成功:', newsData);
  } catch (error) {
    console.error('載入最新消息時發生錯誤:', error);
    throw error;
  }
}

/**
 * 渲染分類篩選按鈕
 */
function renderFilterButtons() {
  const container = document.getElementById('filterButtons');
  if (!container || !newsData.categories) return;

  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';

  container.innerHTML = newsData.categories.map(category => `
    <button class="filter-btn ${category.id === 'all' ? 'active' : ''}"
            data-category="${category.id}">
      <i class="${category.icon}"></i>
      ${lf(category, 'name')}
    </button>
  `).join('');

  // 加入事件監聽器
  container.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function() {
      // 移除所有按鈕的 active 類別
      container.querySelectorAll('.filter-btn').forEach(btn =>
        btn.classList.remove('active')
      );

      // 加入 active 類別到被點擊的按鈕
      this.classList.add('active');

      // 更新當前分類
      currentCategory = this.dataset.category;

      // 重新渲染新聞列表
      renderNewsList();
    });
  });
}

/**
 * 渲染新聞列表
 */
function renderNewsList() {
  const container = document.getElementById('newsList');
  const noResults = document.getElementById('noResults');

  if (!container || !newsData.news) return;

  // 篩選新聞
  let filteredNews = filterNews();

  // 按日期排序（最新的在前）
  filteredNews.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filteredNews.length === 0) {
    container.style.display = 'none';
    noResults.style.display = 'block';
    return;
  }

  container.style.display = 'grid';
  noResults.style.display = 'none';

  container.innerHTML = filteredNews.map(news => createNewsCard(news)).join('');
}

/**
 * 篩選新聞
 */
function filterNews() {
  let filtered = newsData.news.filter(news => news.status === 'published');

  // 依分類篩選
  if (currentCategory !== 'all') {
    filtered = filtered.filter(news => news.category === currentCategory);
  }

  // 依搜尋關鍵字篩選
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(news =>
      news.title.toLowerCase().includes(query) ||
      news.summary.toLowerCase().includes(query) ||
      news.content.toLowerCase().includes(query) ||
      news.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }

  return filtered;
}

/**
 * 建立新聞卡片 HTML
 */
function createNewsCard(news) {
  const date = new Date(news.date);
  const formattedDate = formatDate(date);
  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';
  const t = window.BENSi18n ? window.BENSi18n.t : (key) => key;
  const featuredLabel = window.BENSi18n ? t('news.featured') : '精選';
  const readMoreLabel = window.BENSi18n ? t('btn.readMore') : '閱讀更多';

  return `
    <article class="card news-card">
      <img src="${news.image}"
           alt="${lf(news, 'title')}"
           class="card-image news-image"
           onerror="this.src='images/gallery/activities/Wang_Group2025.jpg'">
      <div class="card-body">
        <div class="news-meta">
          <span>
            <i class="fas fa-calendar-alt"></i>
            ${formattedDate}
          </span>
          <span>
            <i class="fas fa-folder"></i>
            ${lf(news, 'categoryName')}
          </span>
        </div>

        <div style="margin-bottom: var(--spacing-2);">
          ${news.featured ? `<span class="badge badge-secondary">${featuredLabel}</span>` : ''}
          ${news.tags.slice(0, 2).map(tag =>
            `<span class="tag">${tag}</span>`
          ).join('')}
        </div>

        <h3 class="card-title">${lf(news, 'title')}</h3>
        <p class="card-text">${lf(news, 'summary')}</p>
      </div>

      <div class="card-footer">
        <button class="btn btn-sm btn-ghost" onclick="viewNewsDetail('${news.id}')">
          ${readMoreLabel} <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </article>
  `;
}

/**
 * 初始化搜尋功能
 */
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  // 使用 debounce 優化搜尋
  let searchTimeout;
  searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = this.value;
      renderNewsList();
    }, 300);
  });
}

/**
 * 查看新聞詳情
 */
function viewNewsDetail(newsId) {
  // 這裡可以導向詳細頁面或顯示 Modal
  // 暫時使用 alert 示範
  const news = newsData.news.find(n => n.id === newsId);

  if (news) {
    // 方案 1: 使用 Modal 顯示詳情
    showNewsModal(news);

    // 方案 2: 導向詳細頁面（需要建立 news-detail.html）
    // window.location.href = `news-detail.html?id=${newsId}`;
  }
}

/**
 * 顯示新聞詳情 Modal
 */
function showNewsModal(news) {
  const date = new Date(news.date);
  const formattedDate = formatDate(date);
  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';
  const t = window.BENSi18n ? window.BENSi18n.t : (key) => key;
  const featuredLabel = window.BENSi18n ? t('news.featured') : '精選';
  const isEn = window.BENSi18n && window.BENSi18n.getLang() === 'en';

  // 建立 Modal HTML
  const modalHTML = `
    <div class="modal-overlay" onclick="closeNewsModal(event)">
      <div class="modal-content" onclick="event.stopPropagation()">
        <button class="modal-close" onclick="closeNewsModal()">&times;</button>

        <img src="${news.image}"
             alt="${lf(news, 'title')}"
             style="width: 100%; max-height: 400px; object-fit: cover; border-radius: var(--radius-lg); margin-bottom: var(--spacing-6);"
             onerror="this.src='images/gallery/activities/Wang_Group2025.jpg'">

        <div class="news-meta" style="margin-bottom: var(--spacing-4);">
          <span>
            <i class="fas fa-calendar-alt"></i>
            ${formattedDate}
          </span>
          <span>
            <i class="fas fa-folder"></i>
            ${lf(news, 'categoryName')}
          </span>
          <span>
            <i class="fas fa-user"></i>
            ${news.author}
          </span>
        </div>

        <div style="margin-bottom: var(--spacing-4);">
          ${news.featured ? `<span class="badge badge-secondary">${featuredLabel}</span>` : ''}
          ${news.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>

        <h2 style="color: var(--color-primary); margin-bottom: var(--spacing-4);">
          ${lf(news, 'title')}
        </h2>

        ${!isEn && news.titleEn ? `
        <p style="color: var(--text-secondary); font-style: italic; margin-bottom: var(--spacing-6);">
          ${news.titleEn}
        </p>` : ''}

        <div style="line-height: var(--line-height-relaxed); color: var(--text-primary);">
          ${lf(news, 'content').split('\n').map(paragraph =>
            `<p style="margin-bottom: var(--spacing-4);">${paragraph}</p>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  // 將 Modal 加入 body
  const modalDiv = document.createElement('div');
  modalDiv.id = 'newsModal';
  modalDiv.innerHTML = modalHTML;
  document.body.appendChild(modalDiv);

  // 防止背景滾動
  document.body.style.overflow = 'hidden';
}

/**
 * 關閉新聞詳情 Modal
 */
function closeNewsModal(event) {
  // 如果有傳入 event，檢查是否點擊在 overlay 上
  if (event && event.target.className !== 'modal-overlay') {
    return;
  }

  const modal = document.getElementById('newsModal');
  if (modal) {
    modal.remove();
    document.body.style.overflow = '';
  }
}

/**
 * 格式化日期
 */
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

/**
 * 顯示錯誤訊息
 */
function showError() {
  document.getElementById('loadingSpinner').style.display = 'none';
  document.getElementById('errorMessage').style.display = 'block';
}

/**
 * DOM 載入完成後初始化
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('最新消息頁面初始化...');
  initNewsPage();
});

// 語言切換時重新渲染
window.addEventListener('langchange', () => {
  if (newsData) {
    renderFilterButtons();
    renderNewsList();
  }
});

// Modal 樣式（加入到 head）
const modalStyles = document.createElement('style');
modalStyles.textContent = `
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.8);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-4);
    animation: fadeIn 0.3s ease-out;
  }

  .modal-content {
    background-color: var(--bg-primary);
    border-radius: var(--radius-lg);
    max-width: 900px;
    max-height: 90vh;
    overflow-y: auto;
    padding: var(--spacing-8);
    position: relative;
    animation: slideUp 0.3s ease-out;
  }

  .modal-close {
    position: absolute;
    top: var(--spacing-4);
    right: var(--spacing-4);
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: var(--text-secondary);
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-full);
    transition: var(--transition-all);
  }

  .modal-close:hover {
    background-color: var(--color-gray-100);
    color: var(--color-primary);
  }

  @media (max-width: 768px) {
    .modal-content {
      padding: var(--spacing-6);
      max-height: 95vh;
    }
  }
`;
document.head.appendChild(modalStyles);
