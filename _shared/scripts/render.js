/**
 * 渲染引擎 —— 设计提示词仓库
 * 负责：数据加载 / 卡片渲染 / 搜索筛选 / Prompt复制 / 详情弹窗
 */
(function () {
  // 方案B：内联数据（适合模板数 < 50）
  const TEMPLATES = window.__TEMPLATES__ || [];

  const state = {
    query: '',
    category: '全部',
    detailId: null,
  };

  const grid = document.getElementById('grid');
  const searchInput = document.getElementById('search');
  const chips = document.getElementById('chips');
  const modal = document.getElementById('modal');
  const toast = document.getElementById('toast');

  // 渲染分类筛选条
  function renderChips() {
    const cats = ['全部', ...new Set(TEMPLATES.map(t => t.category))];
    chips.innerHTML = cats.map(c => `
      <button class="chip ${c === state.category ? 'active' : ''}" data-cat="${c}">${c}</button>
    `).join('');
    chips.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.cat;
        renderChips();
        renderCards();
      });
    });
  }

  // 过滤
  function filterTemplates() {
    const q = state.query.trim().toLowerCase();
    return TEMPLATES.filter(t => {
      const inCat = state.category === '全部' || t.category === state.category;
      const inQ = !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.tags || []).some(tag => tag.toLowerCase().includes(q));
      return inCat && inQ;
    });
  }

  // 渲染卡片
  function renderCards() {
    const list = filterTemplates();
    if (!list.length) {
      grid.innerHTML = `
        <div class="empty">
          <i class="fa-regular fa-folder-open"></i>
          <div>没有匹配的风格模板</div>
        </div>`;
      return;
    }
    grid.innerHTML = list.map(t => `
      <article class="card" data-id="${t.id}">
        <div class="card-preview">
          <img loading="lazy" src="${t.screenshot}" alt="${t.name}" />
          <div class="card-badge">${t.category} · ${t.complexity}</div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${t.name}</h3>
          <p class="card-desc">${t.description}</p>
          <div class="card-tags">
            ${(t.tags || []).map(tag => `<span class="card-tag">#${tag}</span>`).join('')}
          </div>
          <div class="card-actions">
            <button class="btn primary" data-action="open" data-id="${t.id}">
              <i class="fa-solid fa-eye"></i> 查看 Demo
            </button>
            <button class="btn" data-action="detail" data-id="${t.id}">
              <i class="fa-regular fa-copy"></i> Prompt
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // 事件委托：卡片点击
  // - 点 "查看 Demo" 按钮 → 打开 demo
  // - 点 "Prompt" 按钮 → 打开 prompt 弹窗
  // - 点卡片其他区域 → 同 "查看 Demo"，打开 demo
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (btn) {
      e.stopPropagation();
      const id = btn.dataset.id;
      if (btn.dataset.action === 'open') {
        const t = TEMPLATES.find(x => x.id === id);
        if (t) window.open(t.demoUrl, '_blank');
      } else if (btn.dataset.action === 'detail') {
        openDetail(id);
      }
      return;
    }
    // 点击卡片非按钮区域 → 打开 demo
    const card = e.target.closest('.card');
    if (card) {
      const t = TEMPLATES.find(x => x.id === card.dataset.id);
      if (t) window.open(t.demoUrl, '_blank');
    }
  });

  // 搜索
  searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCards();
  });

  // 详情弹窗：拉取 prompt.md
  async function openDetail(id) {
    const t = TEMPLATES.find(x => x.id === id);
    if (!t) return;
    state.detailId = id;
    document.getElementById('modal-title').textContent = t.name + ' · Prompt';
    const body = document.getElementById('modal-body');
    body.innerHTML = '<div style="text-align:center;padding:40px;"><i class="fa-solid fa-circle-notch fa-spin"></i> 加载中...</div>';
    modal.classList.add('show');
    try {
      const res = await fetch(t.promptUrl);
      let md = await res.text();
      body.innerHTML = `<pre>${escapeHtml(md)}</pre>`;
    } catch (err) {
      body.innerHTML = `<div style="padding:20px;color:#ef4444;">加载失败：${err.message}<br/>请通过本地服务器（python3 -m http.server）访问，直接打开 file:// 会受 CORS 限制。</div>`;
    }
  }

  document.getElementById('modal-close').addEventListener('click', () => modal.classList.remove('show'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });

  // 复制 Prompt
  document.getElementById('copy-prompt').addEventListener('click', async () => {
    const t = TEMPLATES.find(x => x.id === state.detailId);
    if (!t) return;
    try {
      const res = await fetch(t.promptUrl);
      const text = await res.text();
      await navigator.clipboard.writeText(text);
      showToast('Prompt 已复制到剪贴板');
    } catch (err) {
      showToast('复制失败：' + err.message, true);
    }
  });

  // 在新窗口打开 Demo
  document.getElementById('open-demo').addEventListener('click', () => {
    const t = TEMPLATES.find(x => x.id === state.detailId);
    if (t) window.open(t.demoUrl, '_blank');
  });

  function escapeHtml(s) {
    return s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  }

  let toastTimer;
  function showToast(msg, isError) {
    toast.textContent = msg;
    toast.style.background = isError ? '#EF4444' : '#10B981';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // 初始化
  renderChips();
  renderCards();
})();
