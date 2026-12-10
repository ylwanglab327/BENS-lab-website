/**
 * Gallery Page JavaScript
 * 照片集頁面的動態功能
 */

// 全域變數
let galleryData = null;
let currentCategory = 'all';
let currentPhotoIndex = 0;
let filteredPhotos = [];

/**
 * 初始化照片集頁面
 */
async function initGalleryPage() {
  try {
    // 載入照片資料
    await loadGalleryData();

    // 渲染分類按鈕
    renderFilterButtons();

    // 渲染照片網格
    renderPhotoGrid();

    // 初始化 Lightbox 事件
    initLightboxEvents();

    // 隱藏載入動畫
    document.getElementById('loadingSpinner').style.display = 'none';
  } catch (error) {
    console.error('載入照片集失敗:', error);
    showError();
  }
}

/**
 * 載入照片集 JSON 資料
 */
async function loadGalleryData() {
  try {
    const response = await fetch('data/gallery.json');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    galleryData = await response.json();
    console.log('照片集資料載入成功:', galleryData);
  } catch (error) {
    console.error('載入照片集時發生錯誤:', error);
    throw error;
  }
}

/**
 * 渲染分類篩選按鈕
 */
function renderFilterButtons() {
  const container = document.getElementById('filterButtons');
  if (!container || !galleryData.categories) return;

  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';

  container.innerHTML = galleryData.categories.map(category => `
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

      // 重新渲染照片網格
      renderPhotoGrid();
    });
  });
}

/**
 * 渲染照片網格
 */
function renderPhotoGrid() {
  const grid = document.getElementById('photoGrid');
  const noPhotos = document.getElementById('noPhotos');

  if (!grid || !galleryData.photos) return;

  // 篩選照片
  filteredPhotos = filterPhotos();

  // 按日期排序（最新的在前）
  filteredPhotos.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filteredPhotos.length === 0) {
    grid.style.display = 'none';
    noPhotos.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  noPhotos.style.display = 'none';

  grid.innerHTML = filteredPhotos.map((photo, index) =>
    createPhotoCard(photo, index)
  ).join('');
}

/**
 * 篩選照片
 */
function filterPhotos() {
  if (currentCategory === 'all') {
    return galleryData.photos;
  }

  return galleryData.photos.filter(photo => photo.category === currentCategory);
}

/**
 * 建立照片卡片 HTML
 */
function createPhotoCard(photo, index) {
  const date = new Date(photo.date);
  const formattedDate = formatDate(date);
  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';

  return `
    <div class="photo-card" onclick="openLightbox(${index})">
      <img src="${photo.image}"
           alt="${lf(photo, 'title')}"
           onerror="this.src='images/gallery/activities/Wang_Group2025.jpg'">
      <div class="photo-overlay">
        <div class="photo-title">${lf(photo, 'title')}</div>
        <div class="photo-date">
          <i class="fas fa-calendar-alt"></i> ${formattedDate}
        </div>
      </div>
    </div>
  `;
}

/**
 * 開啟 Lightbox
 */
function openLightbox(index) {
  currentPhotoIndex = index;
  const photo = filteredPhotos[index];

  if (!photo) return;

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDescription = document.getElementById('lightboxDescription');
  const lightboxDate = document.getElementById('lightboxDate');

  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';
  lightboxImage.src = photo.image;
  lightboxTitle.textContent = lf(photo, 'title');
  lightboxDescription.textContent = lf(photo, 'description');
  lightboxDate.textContent = formatDate(new Date(photo.date));

  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/**
 * 關閉 Lightbox
 */
function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

/**
 * 照片導覽（上一張/下一張）
 */
function navigatePhoto(direction) {
  currentPhotoIndex += direction;

  // 循環處理
  if (currentPhotoIndex < 0) {
    currentPhotoIndex = filteredPhotos.length - 1;
  } else if (currentPhotoIndex >= filteredPhotos.length) {
    currentPhotoIndex = 0;
  }

  openLightbox(currentPhotoIndex);
}

/**
 * 初始化 Lightbox 事件
 */
function initLightboxEvents() {
  const lightbox = document.getElementById('lightbox');

  // 點擊背景關閉
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // ESC 鍵關閉
  document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      navigatePhoto(-1);
    } else if (e.key === 'ArrowRight') {
      navigatePhoto(1);
    }
  });

  // 滑鼠滾輪導覽（可選）
  lightbox.addEventListener('wheel', function(e) {
    if (!lightbox.classList.contains('active')) return;

    e.preventDefault();

    if (e.deltaY > 0) {
      // 向下滾動 - 下一張
      navigatePhoto(1);
    } else {
      // 向上滾動 - 上一張
      navigatePhoto(-1);
    }
  }, { passive: false });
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
  console.log('照片集頁面初始化...');
  initGalleryPage();
});

// 語言切換時重新渲染
window.addEventListener('langchange', () => {
  if (galleryData) {
    renderFilterButtons();
    renderPhotoGrid();
  }
});
