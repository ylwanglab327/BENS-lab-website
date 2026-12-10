/**
 * i18n Module - 中英文切換功能
 * BENS Laboratory Website
 */

(function() {
  let translations = null;
  let currentLang = 'zh';
  let initialized = false;

  /**
   * 取得翻譯值（點分路徑）
   */
  function t(key) {
    if (!translations || !translations[currentLang]) return key;
    const keys = key.split('.');
    let value = translations[currentLang];
    for (const k of keys) {
      if (value == null) return key;
      value = value[k];
    }
    return value != null ? value : key;
  }

  /**
   * 取得目前語言
   */
  function getLang() {
    return currentLang;
  }

  /**
   * 套用翻譯到所有 [data-i18n] 元素
   */
  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (value !== key) {
        el.textContent = value;
      }
    });

    // 處理屬性翻譯 (placeholder, aria-label 等)
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = t(key);
      if (value !== key) {
        el.setAttribute('placeholder', value);
      }
    });

    // 更新語言切換按鈕狀態
    updateToggleState();
  }

  /**
   * 更新語言切換按鈕狀態
   */
  function updateToggleState() {
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === currentLang);
    });
  }

  /**
   * 設定語言
   */
  function setLang(lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    currentLang = lang;
    localStorage.setItem('bens-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en';
    applyTranslations();
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  /**
   * 初始化語言切換按鈕事件
   */
  function initToggle() {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      if (btn.dataset.i18nBound) return;
      btn.dataset.i18nBound = '1';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setLang(currentLang === 'zh' ? 'en' : 'zh');
      });
    });
  }

  /**
   * 初始化 i18n
   */
  async function init() {
    if (initialized) return;
    initialized = true;

    // 還原語言偏好
    const saved = localStorage.getItem('bens-lang');
    if (saved === 'zh' || saved === 'en') {
      currentLang = saved;
    }

    // 載入翻譯檔
    try {
      const response = await fetch('data/translations.json');
      if (response.ok) {
        translations = await response.json();
      }
    } catch (e) {
      console.warn('i18n: Failed to load translations', e);
    }

    // 初始化切換按鈕
    initToggle();

    // 套用翻譯
    applyTranslations();

    // 更新 html lang
    document.documentElement.lang = currentLang === 'zh' ? 'zh-TW' : 'en';
  }

  /**
   * 從 JSON 資料取得本地化欄位
   * 英文模式回傳 item[field+'En']，若無則 fallback 回 item[field]
   */
  function localizedField(item, field) {
    if (currentLang === 'en') {
      return item[field + 'En'] || item[field] || '';
    }
    return item[field] || '';
  }

  // 暴露為全域物件
  window.BENSi18n = {
    init,
    t,
    getLang,
    setLang,
    applyTranslations,
    localizedField
  };

  // 自行初始化（不依賴 main.js）
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
