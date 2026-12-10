/**
 * Members Page JavaScript
 * 成員介紹頁面的動態功能
 */

// 全域變數儲存成員資料
let membersData = null;

/**
 * 初始化成員頁面
 */
async function initMembersPage() {
  try {
    // 載入成員資料
    await loadMembersData();

    // 渲染所有成員
    renderAllMembers();

    // 初始化分類標籤
    initTabs();

    // 隱藏載入動畫
    document.getElementById('loadingSpinner').style.display = 'none';
  } catch (error) {
    console.error('載入成員資料失敗:', error);
    showError();
  }
}

/**
 * 載入成員 JSON 資料
 */
async function loadMembersData() {
  try {
    const response = await fetch('data/members.json');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    membersData = await response.json();
    console.log('成員資料載入成功:', membersData);
  } catch (error) {
    console.error('載入成員資料時發生錯誤:', error);
    throw error;
  }
}

/**
 * 渲染所有成員
 */
function renderAllMembers() {
  // 渲染指導教授
  renderFaculty('facultyList');
  renderFaculty('facultyListTab');

  // 渲染博士生
  renderPhDStudents('phdList');
  renderPhDStudents('phdListTab');

  // 渲染碩士生
  renderMasterStudents('masterList');
  renderMasterStudents('masterListTab');

  // 渲染研究助理
  renderResearchAssistants('raList');
  renderResearchAssistants('raListTab');

  // 渲染畢業生
  renderAlumni('alumniList');
}

/**
 * 渲染指導教授
 */
function renderFaculty(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !membersData.faculty) return;

  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';

  container.innerHTML = membersData.faculty.map(member => `
    <div class="card card-horizontal" style="max-width: 1000px; margin: 0 auto var(--spacing-8) auto;">
      <img src="${member.photo}"
           alt="${lf(member, 'name')}"
           class="card-image"
           onerror="this.src='images/members/default-avatar.jpg'">
      <div class="card-body">
        <h3 class="card-title" style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-2);">
          ${lf(member, 'name')}
        </h3>
        <p class="text-gray" style="font-size: var(--font-size-lg); margin-bottom: var(--spacing-4);">
          ${member.nameEn}
        </p>
        <p class="mb-4">
          <span class="badge badge-primary">${lf(member, 'title')}</span>
          <span class="tag">${member.department}</span>
        </p>

        ${member.education && member.education.length > 0 ? `
          <h4 style="font-size: var(--font-size-base); margin-bottom: var(--spacing-2);">
            <i class="fas fa-graduation-cap" style="color: var(--color-secondary);"></i> 學歷
          </h4>
          <ul style="font-size: var(--font-size-sm); margin-bottom: var(--spacing-4);">
            ${member.education.map(edu => `<li>${edu}</li>`).join('')}
          </ul>
        ` : ''}

        ${member.research && member.research.length > 0 ? `
          <h4 style="font-size: var(--font-size-base); margin-bottom: var(--spacing-2);">
            <i class="fas fa-flask" style="color: var(--color-secondary);"></i> 研究專長
          </h4>
          <div class="flex gap-2" style="flex-wrap: wrap; margin-bottom: var(--spacing-4);">
            ${member.research.map(topic => `<span class="badge badge-secondary">${topic}</span>`).join('')}
          </div>
        ` : ''}

        <div class="flex gap-2">
          <a href="professor.html" class="btn btn-sm btn-secondary">
            <i class="fas fa-user"></i> 詳細資料
          </a>
          ${member.email ? `
            <a href="mailto:${member.email}" class="btn btn-sm btn-primary">
              <i class="fas fa-envelope"></i> Email
            </a>
          ` : ''}
          ${member.googleScholar ? `
            <a href="${member.googleScholar}" target="_blank" class="btn btn-sm btn-outline">
              <i class="fas fa-graduation-cap"></i> Google Scholar
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * 渲染博士生
 */
function renderPhDStudents(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !membersData.phd_students) return;

  container.innerHTML = membersData.phd_students.map(member =>
    createMemberCard(member)
  ).join('');
}

/**
 * 渲染碩士生
 */
function renderMasterStudents(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !membersData.master_students) return;

  container.innerHTML = membersData.master_students.map(member =>
    createMemberCard(member)
  ).join('');
}

/**
 * 渲染研究助理
 */
function renderResearchAssistants(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !membersData.research_assistants) return;

  container.innerHTML = membersData.research_assistants.map(member =>
    createMemberCard(member)
  ).join('');
}

/**
 * 渲染畢業生
 */
function renderAlumni(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !membersData.alumni) return;

  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';
  const t = window.BENSi18n ? window.BENSi18n.t : (key) => key;

  container.innerHTML = membersData.alumni.map(member => `
    <div class="card member-card">
      <img src="${member.photo}"
           alt="${lf(member, 'name')}"
           class="card-image member-photo"
           onerror="this.src='images/members/default-avatar.jpg'">
      <div class="card-body">
        <div class="member-info">
          <h3 class="card-title">${lf(member, 'name')}</h3>
          <p class="text-gray" style="font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">
            ${member.nameEn}
          </p>
          <p class="mb-2">
            <span class="badge badge-success">${lf(member, 'title')}</span>
            ${member.graduationYear ? `<span class="tag">${member.graduationYear}</span>` : ''}
          </p>

          ${member.thesis ? `
            <p style="font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">
              <strong>論文：</strong>${member.thesis}
            </p>
          ` : ''}

          ${member.currentPosition ? `
            <p style="font-size: var(--font-size-sm); color: var(--text-secondary);">
              <i class="fas fa-briefcase"></i> ${member.currentPosition}
            </p>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * 建立成員卡片 HTML
 */
function createMemberCard(member) {
  const lf = window.BENSi18n ? window.BENSi18n.localizedField : (item, field) => item[field] || '';
  return `
    <div class="card member-card">
      <img src="${member.photo}"
           alt="${lf(member, 'name')}"
           class="card-image member-photo"
           onerror="this.src='images/members/default-avatar.jpg'">
      <div class="card-body">
        <div class="member-info">
          <h3 class="card-title">${lf(member, 'name')}</h3>
          <p class="text-gray" style="font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">
            ${member.nameEn || ''}
          </p>
          <p class="mb-4">
            <span class="badge badge-primary">${lf(member, 'title')}</span>
            ${member.year ? `<span class="tag">${member.year}</span>` : ''}
          </p>

          ${member.education && member.education.length > 0 ? `
            <p style="font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">
              <i class="fas fa-graduation-cap" style="color: var(--color-secondary);"></i>
              ${member.education[0]}
            </p>
          ` : ''}

          ${member.research && member.research.length > 0 ? `
            <div class="member-tags">
              ${member.research.slice(0, 3).map(topic =>
                `<span class="badge badge-secondary" style="font-size: var(--font-size-xs); margin: 2px;">${topic}</span>`
              ).join('')}
            </div>
          ` : ''}
        </div>

        ${member.email ? `
          <div class="card-footer" style="text-align: center;">
            <a href="mailto:${member.email}" class="btn btn-sm btn-ghost">
              <i class="fas fa-envelope"></i> Email
            </a>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * 初始化分類標籤
 */
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.dataset.tab;

      // 移除所有 active 類別
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));

      // 加入 active 類別到被點擊的按鈕
      button.classList.add('active');

      // 顯示對應的分頁內容
      const targetContent = document.getElementById(`tab-${targetTab}`);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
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
  console.log('成員頁面初始化...');
  initMembersPage();
});

// 語言切換時重新渲染
window.addEventListener('langchange', () => {
  if (membersData) {
    renderAllMembers();
  }
});
