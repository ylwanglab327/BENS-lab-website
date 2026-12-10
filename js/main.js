/**
 * Main JavaScript - 主要互動功能
 * BENS Laboratory Website
 */

// ========== 導覽列功能 ==========

/**
 * 行動版選單切換
 */
function initMobileMenu() {
  const navbarToggle = document.getElementById('navbarToggle');
  const navbarMenu = document.getElementById('navbarMenu');

  if (!navbarToggle || !navbarMenu) return;

  // 切換選單開關
  navbarToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    this.classList.toggle('active');
    navbarMenu.classList.toggle('active');

    // 防止背景滾動
    document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
  });

  // 點擊選單項目後關閉選單
  const navbarLinks = navbarMenu.querySelectorAll('.navbar-link');
  navbarLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // 點擊選單外部關閉選單
  document.addEventListener('click', (e) => {
    if (!navbarMenu.contains(e.target) && !navbarToggle.contains(e.target)) {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ESC 鍵關閉選單
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navbarMenu.classList.contains('active')) {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/**
 * 導覽列滾動效果
 * 滾動時改變導覽列背景透明度
 */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScrollTop = 0;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // 向下滾動超過 100px 時增加陰影
    if (scrollTop > 100) {
      navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
      navbar.style.boxShadow = '';
    }

    lastScrollTop = scrollTop;
  });
}

/**
 * 高亮當前頁面的導覽連結
 */
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-link');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ========== 平滑滾動 ==========

/**
 * 錨點平滑滾動
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // 忽略 # 和 #! 這類特殊錨點
      if (href === '#' || href === '#!') {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        // 計算導覽列高度作為偏移
        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 0;

        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========== 滾動動畫 ==========

/**
 * 元素進入視窗時觸發動畫
 */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slideUp');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 觀察所有卡片和區塊標題
  const animatedElements = document.querySelectorAll('.card, .section-header, .hero-content');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ========== 回到頂部按鈕 ==========

/**
 * 顯示/隱藏回到頂部按鈕
 */
function initBackToTop() {
  // 創建回到頂部按鈕（如果不存在）
  let backToTopBtn = document.getElementById('backToTop');

  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.setAttribute('aria-label', '回到頂部');
    document.body.appendChild(backToTopBtn);
  }

  // 滾動時顯示/隱藏按鈕
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // 點擊按鈕回到頂部
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ========== 圖片延遲載入 ==========

/**
 * 圖片延遲載入（Lazy Loading）
 */
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback：直接載入所有圖片
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

// ========== 表單驗證 ==========

/**
 * 簡單的表單驗證
 */
function initFormValidation() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');

          // 顯示錯誤訊息
          let errorMsg = field.nextElementSibling;
          if (!errorMsg || !errorMsg.classList.contains('error-message')) {
            errorMsg = document.createElement('span');
            errorMsg.className = 'error-message';
            errorMsg.textContent = '此欄位為必填';
            errorMsg.style.color = 'var(--color-error)';
            errorMsg.style.fontSize = 'var(--font-size-sm)';
            errorMsg.style.marginTop = 'var(--spacing-1)';
            field.parentNode.insertBefore(errorMsg, field.nextSibling);
          }
        } else {
          field.classList.remove('error');
          const errorMsg = field.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('error-message')) {
            errorMsg.remove();
          }
        }
      });

      // Email 驗證
      const emailFields = form.querySelectorAll('input[type="email"]');
      emailFields.forEach(field => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (field.value && !emailPattern.test(field.value)) {
          isValid = false;
          field.classList.add('error');
        }
      });

      if (!isValid) {
        e.preventDefault();
      }
    });

    // 輸入時移除錯誤狀態
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        this.classList.remove('error');
        const errorMsg = this.nextElementSibling;
        if (errorMsg && errorMsg.classList.contains('error-message')) {
          errorMsg.remove();
        }
      });
    });
  });
}

// ========== 工具函數 ==========

/**
 * Debounce 函數
 * 用於優化滾動和調整視窗大小事件
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle 函數
 * 用於限制函數執行頻率
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ========== 初始化 ==========

/**
 * DOM 載入完成後初始化所有功能
 */
document.addEventListener('DOMContentLoaded', async () => {
  // 初始化 i18n（在其他功能之前）
  if (window.BENSi18n) await window.BENSi18n.init();

  console.log('🔬 BENS Laboratory Website initialized');

  // 初始化導覽列功能
  initMobileMenu();
  initNavbarScroll();
  highlightActiveNavLink();

  // 初始化滾動功能
  initSmoothScroll();
  initBackToTop();

  // 初始化動畫（可選）
  // initScrollAnimations();

  // 初始化延遲載入（如果有使用 data-src）
  initLazyLoading();

  // 初始化表單驗證（如果有表單）
  initFormValidation();

  // 平滑滾動行為
  document.documentElement.style.scrollBehavior = 'smooth';
});

// ========== 視窗調整大小處理 ==========

/**
 * 視窗大小改變時的處理
 */
window.addEventListener('resize', debounce(() => {
  // 關閉行動版選單（如果視窗變大）
  if (window.innerWidth > 768) {
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');

    if (navbarToggle && navbarMenu) {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}, 250));

// ========== 匯出函數（供其他腳本使用）==========

window.BENSLab = {
  debounce,
  throttle,
  initMobileMenu,
  initNavbarScroll,
  initSmoothScroll,
  initBackToTop
};
