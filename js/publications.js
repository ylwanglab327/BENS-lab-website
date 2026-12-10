/**
 * Publications Page JavaScript
 * 論文發表頁面的動態功能
 */

let pubData = null;
let currentType = 'journals';
let currentYear = 'all';
let searchQuery = '';

/**
 * 初始化論文頁面
 */
async function initPublicationsPage() {
  try {
    await loadPublications();
    updateStats();
    initTabs();
    initSearch();
    renderYearFilter();
    renderPublicationList();
    document.getElementById('loadingSpinner').style.display = 'none';
  } catch (error) {
    console.error('載入論文資料失敗:', error);
    document.getElementById('loadingSpinner').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'block';
  }
}

/**
 * 載入論文 JSON 資料
 */
async function loadPublications() {
  const response = await fetch('data/publications.json');
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  pubData = await response.json();
}

/**
 * 更新統計數字
 */
function updateStats() {
  const journalCount = pubData.journals.length;
  const conferenceCount = pubData.conferences.length;
  const bookCount = pubData.books.length;
  const patentCount = pubData.patents.length;

  document.getElementById('journalCount').textContent = journalCount;
  document.getElementById('conferenceCount').textContent = conferenceCount;
  document.getElementById('bookCount').textContent = bookCount;
  document.getElementById('patentCount').textContent = patentCount;

  document.getElementById('journalTabCount').textContent = journalCount;
  document.getElementById('conferenceTabCount').textContent = conferenceCount;
  document.getElementById('bookTabCount').textContent = bookCount;
  document.getElementById('patentTabCount').textContent = patentCount;
}

/**
 * 初始化 Tab 切換
 */
function initTabs() {
  const container = document.getElementById('tabButtons');
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentType = this.dataset.type;
      currentYear = 'all';
      renderYearFilter();
      renderPublicationList();
    });
  });
}

/**
 * 初始化搜尋功能
 */
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  let timeout;
  searchInput.addEventListener('input', function() {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      searchQuery = this.value;
      renderPublicationList();
    }, 300);
  });
}

/**
 * 渲染年份篩選按鈕
 */
function renderYearFilter() {
  const container = document.getElementById('yearFilter');
  const items = pubData[currentType] || [];

  // 取得該類別的所有年份
  const years = [...new Set(items.map(item => item.year).filter(Boolean))].sort((a, b) => b - a);

  if (years.length <= 1) {
    container.innerHTML = '';
    return;
  }

  const allLabel = window.BENSi18n ? window.BENSi18n.t('publications.all') : '全部';
  container.innerHTML = `<button class="year-btn active" data-year="all">${allLabel}</button>` +
    years.map(year => `<button class="year-btn" data-year="${year}">${year}</button>`).join('');

  container.querySelectorAll('.year-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      container.querySelectorAll('.year-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentYear = this.dataset.year;
      renderPublicationList();
    });
  });
}

/**
 * 篩選論文
 */
function filterItems() {
  let items = pubData[currentType] || [];

  // 年份篩選
  if (currentYear !== 'all') {
    items = items.filter(item => String(item.year) === currentYear);
  }

  // 搜尋篩選
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    items = items.filter(item => {
      const searchFields = [
        item.authors || item.inventors || '',
        item.title || '',
        item.titleEn || '',
        item.journal || item.venue || item.book || '',
      ].join(' ').toLowerCase();
      return searchFields.includes(q);
    });
  }

  return items;
}

/**
 * 渲染論文列表
 */
function renderPublicationList() {
  const container = document.getElementById('pubList');
  const noResults = document.getElementById('noResults');
  const items = filterItems();

  if (items.length === 0) {
    container.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  // 按年份分組
  const grouped = {};
  items.forEach(item => {
    const year = item.year || 'N/A';
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push(item);
  });

  const years = Object.keys(grouped).sort((a, b) => b - a);
  let html = '';

  years.forEach(year => {
    html += `<h3 class="year-group-title">${year}</h3>`;
    html += '<ul class="pub-list">';
    grouped[year].forEach(item => {
      html += renderItem(item);
    });
    html += '</ul>';
  });

  container.innerHTML = html;
}

/**
 * 渲染單筆論文
 */
function renderItem(item) {
  const highlighted = item.highlight ? ' highlighted' : '';

  if (currentType === 'journals') {
    return renderJournal(item, highlighted);
  } else if (currentType === 'conferences') {
    return renderConference(item, highlighted);
  } else if (currentType === 'books') {
    return renderBook(item, highlighted);
  } else if (currentType === 'patents') {
    return renderPatent(item, highlighted);
  }
  return '';
}

function renderJournal(item, highlighted) {
  const doiLink = item.doi
    ? `<span class="pub-doi"><a href="https://doi.org/${item.doi}" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> DOI</a></span>`
    : '';

  const volumePages = [item.volume, item.pages].filter(Boolean).join(', ');
  const journalInfo = [item.journal, volumePages].filter(Boolean).join(', ');

  return `
    <li class="pub-item${highlighted}">
      <span class="pub-number">${item.id}.</span>
      <div class="pub-content">
        <div class="pub-authors">${escapeHtml(item.authors)}</div>
        <div class="pub-title">"${escapeHtml(item.title)}"</div>
        <div class="pub-meta">
          <span class="pub-journal">${escapeHtml(journalInfo)}</span>
          <span class="pub-year">(${item.year})</span>
          ${doiLink}
        </div>
      </div>
    </li>`;
}

function renderConference(item, highlighted) {
  const volumePages = [item.volume, item.pages].filter(Boolean).join(', ');
  const venueInfo = [item.venue, volumePages].filter(Boolean).join(', ');

  return `
    <li class="pub-item${highlighted}">
      <span class="pub-number">${item.id}.</span>
      <div class="pub-content">
        <div class="pub-authors">${escapeHtml(item.authors)}</div>
        <div class="pub-title">"${escapeHtml(item.title)}"</div>
        <div class="pub-meta">
          <span class="pub-journal">${escapeHtml(venueInfo)}</span>
          <span class="pub-year">(${item.year})</span>
        </div>
      </div>
    </li>`;
}

function renderBook(item, highlighted) {
  return `
    <li class="pub-item${highlighted}">
      <span class="pub-number">${item.id}.</span>
      <div class="pub-content">
        <div class="pub-authors">${escapeHtml(item.authors)}</div>
        <div class="pub-title">"${escapeHtml(item.title)}"</div>
        <div class="pub-meta">
          <span class="pub-journal">${escapeHtml(item.book || '')}${item.publisher ? ', ' + escapeHtml(item.publisher) : ''}</span>
          ${item.year ? `<span class="pub-year">(${item.year})</span>` : ''}
        </div>
      </div>
    </li>`;
}

function renderPatent(item, highlighted) {
  return `
    <li class="pub-item${highlighted}">
      <span class="pub-number">${item.id}.</span>
      <div class="pub-content">
        <div class="pub-authors">${escapeHtml(item.inventors)}</div>
        <div class="pub-title">"${escapeHtml(item.title)}"</div>
        ${item.titleEn ? `<div class="pub-title" style="font-weight: normal; font-size: var(--font-size-sm);">${escapeHtml(item.titleEn)}</div>` : ''}
        ${item.patentNumbers ? `<div class="pub-patent-numbers"><i class="fas fa-id-badge"></i> ${escapeHtml(item.patentNumbers)}</div>` : ''}
      </div>
    </li>`;
}

/**
 * HTML 跳脫
 */
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * DOM 載入完成後初始化
 */
document.addEventListener('DOMContentLoaded', () => {
  initPublicationsPage();
});

// 語言切換時重新渲染
window.addEventListener('langchange', () => {
  if (pubData) {
    renderYearFilter();
    renderPublicationList();
  }
});
