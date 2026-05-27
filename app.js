/* ═══════════════════════════════════════════════════════════════
   DS⚡Prep — Application Logic
   Powers: routing, sidebar, topic rendering, search, test engine
═══════════════════════════════════════════════════════════════ */

/* ─── App State ─────────────────────────────────────────────── */
const state = {
  currentTopicId: null,
  theme: localStorage.getItem('ds_theme') || 'light',
  visitedTopics: new Set(JSON.parse(localStorage.getItem('ds_visited') || '[]')),
  searchQuery: '',
  test: {
    selectedModules: [],
    difficulty: 'easy',
    count: 5,
    questions: [],
    currentIndex: 0,
    answers: [],       // { questionIndex, chosen, correct }
    startTime: null,
    active: false,
    reviewing: false
  }
};

/* ─── Module metadata ───────────────────────────────────────── */
const MODULE_META = {
  1: { name: 'Python & Pandas',              icon: '🐍', color: '#3776ab' },
  2: { name: 'Statistics & Machine Learning', icon: '📊', color: '#e94560' },
  3: { name: 'Data Visualization',            icon: '📈', color: '#9b59b6' },
  4: { name: 'SQL & Databases',               icon: '🗄️', color: '#27ae60' },
  5: { name: 'ETL & Big Data Tools',          icon: '⚙️', color: '#e67e22' }
};

/* ─── Utility ───────────────────────────────────────────────── */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTime(ms) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return m > 0 ? m + 'm ' + sec + 's' : sec + 's';
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* QUIZ-FIX-START */
// Shuffles answer options so the correct answer is never always option B.
// Called once per question at test-start time so renderQuestion and
// selectAnswer always see the same (already-shuffled) object.
function shuffleOptions(q) {
  const opts = [...q.options];
  const correctText = opts[q.correct]; // remember correct answer text
  // Fisher-Yates on options
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return Object.assign({}, q, {
    options: opts,
    correct: opts.indexOf(correctText) // update index to match shuffled position
  });
}
/* QUIZ-FIX-END */

/* ─── Read-time estimator ────────────────────────────────────── */
/* BUG1-FIX */
function estimateReadTime(topic) {
  const words = (topic.explanation || '').split(' ').length;
  let mins = Math.max(1, Math.round(words / 200));
  if (topic.code) mins += 1;
  if (topic.interviewQA && topic.interviewQA.length >= 5) mins += 1;
  return Math.min(15, mins);
}

/* ─── Streak counter ─────────────────────────────────────────── */
function updateStreak() {
  const today = new Date().toDateString();
  const stored = JSON.parse(localStorage.getItem('ds_streak') || '{"date":"","count":0}');
  if (stored.date === today) { stored.count++; } else { stored.count = 1; }
  stored.date = today;
  localStorage.setItem('ds_streak', JSON.stringify(stored));
  renderStreakBadge(stored);
}
function renderStreakBadge(stored) {
  const today = new Date().toDateString();
  const el = document.getElementById('streak-display');
  if (!el) return;
  const count = stored && stored.date === today ? stored.count : 0;
  el.style.display = count > 0 ? 'flex' : 'none';
  el.textContent = '\uD83D\uDD25 ' + count + ' topic' + (count !== 1 ? 's' : '') + ' today';
}

function getTopicById(id) {
  return TOPICS.find(function(t) { return t.id === id; }) || null;
}

function getSortedTopics() {
  return TOPICS.slice().sort(function(a, b) { return a.id - b.id; });
}

/* ─── Theme ─────────────────────────────────────────────────── */
function applyTheme() {
  // Set on both html and body to prevent flash and ensure cascade
  document.documentElement.setAttribute('data-theme', state.theme);
  document.body.setAttribute('data-theme', state.theme);
  const icon = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  if (icon) icon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  if (label) label.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('ds_theme', state.theme);
  applyTheme();
}

/* ─── Progress tracking ─────────────────────────────────────── */
function markVisited(topicId) {
  state.visitedTopics.add(topicId);
  localStorage.setItem('ds_visited', JSON.stringify(Array.from(state.visitedTopics)));
  updateSidebarVisited(topicId);
  updateProgressBar();
  updateStreak(); // increment daily streak
}

function getProgress() {
  return { total: TOPICS.length, visited: state.visitedTopics.size };
}

function updateProgressBar() {
  const p = getProgress();
  const pct = p.total > 0 ? Math.round((p.visited / p.total) * 100) : 0;
  const fill = document.getElementById('sidebar-progress-fill');
  const text = document.getElementById('progress-text');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = p.visited + ' / ' + p.total;
}

/* ─── Sidebar ───────────────────────────────────────────────── */
function buildSidebar() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  // Group topics by module
  const modules = {};
  TOPICS.forEach(function(topic) {
    if (!modules[topic.moduleId]) {
      modules[topic.moduleId] = [];
    }
    modules[topic.moduleId].push(topic);
  });

  let html = '';
  Object.keys(modules).sort(function(a, b) { return a - b; }).forEach(function(modId) {
    const topics = modules[modId].sort(function(a, b) { return a.id - b.id; });
    const meta = MODULE_META[modId] || { name: 'Module ' + modId, icon: '📚' };
    const visitedCount = topics.filter(function(t) { return state.visitedTopics.has(t.id); }).length;

    html += '<div class="module-item" id="module-' + modId + '">';
    html += '<div class="module-header" id="module-header-' + modId + '" role="button" aria-expanded="false" onclick="toggleModule(' + modId + ')">';
    html += '<span class="mod-icon">' + meta.icon + '</span>';
    html += '<span class="mod-title">' + escapeHtml(meta.name) + '</span>';
    html += '<span class="mod-count">' + visitedCount + '/' + topics.length + '</span>';
    html += '<span class="chevron">›</span>';
    html += '</div>';
    html += '<ul class="topics-list" id="topics-list-' + modId + '" role="list">';
    topics.forEach(function(topic, topicIdx) {
      const isVisited = state.visitedTopics.has(topic.id);
      const mins = estimateReadTime(topic);
      html += '<li class="topic-item' + (isVisited ? ' visited' : '') + '" ';
      html += 'id="sidebar-topic-' + topic.id + '" ';
      html += 'onclick="navigateTo(' + topic.id + ')">';
      html += '<span class="topic-num">' + (topicIdx + 1) + '</span>';
      html += '<span class="topic-title">' + escapeHtml(topic.title) + '</span>';
      html += '<span class="time-badge">' + mins + 'm</span>';
      html += '<span class="check">✓</span>';
      html += '</li>';
    });
    html += '</ul></div>';
  });

  nav.innerHTML = html;

  // Populate module checkboxes in test modal
  populateModuleCheckboxes(modules);
  updateProgressBar();
}

function toggleModule(modId) {
  const item = document.getElementById('module-' + modId);
  if (!item) return;
  const isOpen = item.classList.toggle('open');
  const header = document.getElementById('module-header-' + modId);
  if (header) header.setAttribute('aria-expanded', String(isOpen));
}

function updateSidebarActiveState(topicId) {
  // Remove all active
  document.querySelectorAll('.topic-item.active').forEach(function(el) {
    el.classList.remove('active');
  });
  // Add active to current
  const el = document.getElementById('sidebar-topic-' + topicId);
  if (el) {
    el.classList.add('active');
    // Expand parent module
    const li = el.closest('.module-item');
    if (li && !li.classList.contains('open')) {
      li.classList.add('open');
      const modId = li.id.replace('module-', '');
      const header = document.getElementById('module-header-' + modId);
      if (header) header.setAttribute('aria-expanded', 'true');
    }
    // Scroll into view after transition
    setTimeout(function() {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, 400);
  }
}

function updateSidebarVisited(topicId) {
  const el = document.getElementById('sidebar-topic-' + topicId);
  if (el) {
    el.classList.add('visited');
    // Update module count
    const modId = (getTopicById(topicId) || {}).moduleId;
    if (modId) {
      const countEl = document.querySelector('#module-' + modId + ' .mod-count');
      if (countEl) {
        const topics = TOPICS.filter(function(t) { return t.moduleId === modId; });
        const visited = topics.filter(function(t) { return state.visitedTopics.has(t.id); }).length;
        countEl.textContent = visited + '/' + topics.length;
      }
    }
  }
}

/* ─── Router ────────────────────────────────────────────────── */
function handleRoute() {
  const hash = location.hash;
  if (!hash || hash === '#' || hash === '#home') {
    renderWelcome();
    updateBreadcrumb(null, null);
    updatePrevNext(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (hash.startsWith('#topic-')) {
    const id = parseInt(hash.replace('#topic-', ''), 10);
    const topic = getTopicById(id);
    if (topic) {
      renderTopic(topic);
      window.scrollTo({ top: 0, behavior: 'instant' });
      updateSidebarActiveState(id);
      markVisited(id);
      updateBreadcrumb(topic.moduleName, topic.title);
      updatePrevNext(id);
      state.currentTopicId = id;
    } else {
      renderWelcome();
    }
  } else if (hash === '#test') {
    openTestModal();
    history.replaceState(null, '', '#');
  }
}

function navigateTo(topicId) {
  location.hash = '#topic-' + topicId;
}

function navigateHome() {
  location.hash = '#home';
}

/* ─── Breadcrumb ─────────────────────────────────────────────── */
function updateBreadcrumb(moduleName, topicTitle) {
  const bc = document.getElementById('breadcrumb');
  if (!bc) return;
  if (!moduleName) {
    bc.innerHTML = '<span class="bc-home" style="cursor:pointer" onclick="navigateHome()">🏠 Home</span>';
  } else {
    bc.innerHTML =
      '<span class="bc-home" style="cursor:pointer" onclick="navigateHome()">🏠 Home</span>' +
      '<span class="bc-sep"> › </span>' +
      '<span>' + escapeHtml(moduleName) + '</span>' +
      (topicTitle ? '<span class="bc-sep"> › </span><span class="bc-current">' + escapeHtml(topicTitle) + '</span>' : '');
  }
}

/* ─── Welcome Page ──────────────────────────────────────────── */
function renderWelcome() {
  const area = document.getElementById('content-area');
  if (!area) return;
  state.currentTopicId = null;

  const totalTopics = TOPICS.length;
  const totalQ = QUESTIONS.length;
  const p = getProgress();

  let moduleCards = '';
  for (let mId = 1; mId <= 5; mId++) {
    const meta = MODULE_META[mId];
    const topics = TOPICS.filter(function(t) { return t.moduleId === mId; });
    const visited = topics.filter(function(t) { return state.visitedTopics.has(t.id); }).length;
    const pct = topics.length > 0 ? Math.round((visited / topics.length) * 100) : 0;
    const firstTopic = topics.sort(function(a,b){return a.id-b.id;})[0];
    moduleCards += '<div class="module-card" onclick="' + (firstTopic ? 'navigateTo(' + firstTopic.id + ')' : '') + '">';
    moduleCards += '<div class="module-card-icon">' + meta.icon + '</div>';
    moduleCards += '<div class="module-card-title">' + escapeHtml(meta.name) + '</div>';
    moduleCards += '<div class="module-card-count">' + topics.length + ' topics · ' + visited + ' done</div>';
    moduleCards += '<div class="module-card-progress"><div class="module-card-fill" style="width:' + pct + '%"></div></div>';
    moduleCards += '</div>';
  }

  area.innerHTML =
    '<div class="fade-in">' +
    '<div class="welcome-hero">' +
    '<h1>Data Science<br/>Interview Prep 🚀</h1>' +
    '<p>From complete beginner to interview-ready. 50 in-depth topics, interactive quizzes, real interview Q&As — everything you need.</p>' +
    '<div class="hero-stats">' +
    '<div><div class="hero-stat-num">' + totalTopics + '</div><div class="hero-stat-label">Topics</div></div>' +
    '<div><div class="hero-stat-num">5</div><div class="hero-stat-label">Modules</div></div>' +
    '<div><div class="hero-stat-num">' + (totalQ || '125') + '+</div><div class="hero-stat-label">Quiz Qs</div></div>' +
    '<div><div class="hero-stat-num">' + p.visited + '</div><div class="hero-stat-label">Completed</div></div>' +
    '</div></div>' +
    '<div class="section-title">📚 Choose a Module</div>' +
    '<div class="modules-grid">' + moduleCards + '</div>' +
    '<div class="section-title">🗺️ How to Use</div>' +
    '<div style="background:var(--card);border:1.5px solid var(--border);border-radius:var(--radius);padding:24px;margin-bottom:40px">' +
    '<ol style="padding-left:20px">' +
    '<li style="font-size:14.5px;line-height:2;color:var(--text)"><strong>Pick a module</strong> from the sidebar or cards above</li>' +
    '<li style="font-size:14.5px;line-height:2;color:var(--text)"><strong>Read each topic</strong> — summary, explanation, code, analogies & Q&As</li>' +
    '<li style="font-size:14.5px;line-height:2;color:var(--text)"><strong>Search</strong> any concept using the search bar above</li>' +
    '<li style="font-size:14.5px;line-height:2;color:var(--text)"><strong>Test yourself</strong> with the 🧪 Take a Test button in the sidebar</li>' +
    '<li style="font-size:14.5px;line-height:2;color:var(--text)"><strong>Track progress</strong> — completed topics show ✓ in sidebar</li>' +
    '</ol></div></div>';

  document.getElementById('prev-next-nav').innerHTML = '';
}

/* ─── Topic Renderer ─────────────────────────────────────────── */
function renderTopic(topic) {
  const area = document.getElementById('content-area');
  if (!area) return;

  // Build interview Q&A HTML (with optional difficulty tag)
  let qaHtml = '';
  (topic.interviewQA || []).forEach(function(qa, i) {
    const diffMap = { Easy: 'badge-easy', Medium: 'badge-medium', Hard: 'badge-hard' };
    const diffTag = qa.difficulty
      ? '<span class="difficulty-badge ' + (diffMap[qa.difficulty] || 'badge-easy') + ' qa-diff-tag">' + qa.difficulty + '</span>'
      : '';
    qaHtml +=
      '<div class="qa-item" id="qa-' + topic.id + '-' + i + '">' +
      '<div class="qa-question" onclick="toggleQA(' + topic.id + ',' + i + ')">' +
      '<span class="qa-q-icon">Q' + (i + 1) + '</span>' +
      '<span class="qa-q-text">' + escapeHtml(qa.q) + '</span>' +
      diffTag +
      '<span class="qa-chevron">▼</span>' +
      '</div>' +
      '<div class="qa-answer">' +
      '<div class="qa-answer-inner">' + (qa.a || '') + '</div>' +
      '</div></div>';
  });

  // Common mistake box (optional per-topic data field)
  const mistakeHtml = topic.commonMistake
    ? '<div class="mistake-box"><div class="insight-title">⚠️ Common Mistake</div>' + escapeHtml(topic.commonMistake) + '</div>'
    : '';

  // Pro tip box (optional per-topic data field)
  const proTipHtml = topic.proTip
    ? '<div class="pro-tip-box"><div class="insight-title">💡 Pro Tip</div>' + escapeHtml(topic.proTip) + '</div>'
    : '';

  // Build recap bullets
  let recapHtml = '';
  (topic.recap || []).forEach(function(item) {
    recapHtml += '<li>' + escapeHtml(item) + '</li>';
  });

  // Build related chips
  let chipsHtml = '';
  (topic.related || []).forEach(function(relId) {
    const rel = getTopicById(relId);
    if (rel) {
      chipsHtml += '<span class="chip" onclick="navigateTo(' + relId + ')">🔗 ' + escapeHtml(rel.title) + '</span>';
    }
  });

  // Escape code safely
  const safeCode = escapeHtml(topic.code || '# No code example available');

  area.innerHTML =
    '<article class="topic-page fade-in">' +
    '<header class="topic-header">' +
    '<span class="module-tag">MODULE ' + topic.moduleId + ' — ' + escapeHtml(topic.moduleName) + '</span>' +
    '<h1>' + escapeHtml(topic.title) + '</h1>' +
    '<p class="summary-line">🎯 ' + escapeHtml(topic.summary) + '</p>' +
    '</header>' +

    '<section class="section" data-type="why">' +
    '<h2>🤔 Why It Matters</h2>' +
    (topic.whyMatters || '<p>Essential concept for data science interviews.</p>') +
    '</section>' +

    '<section class="section">' +
    '<h2>📖 Deep Explanation</h2>' +
    (topic.explanation || '<p>Detailed explanation coming soon.</p>') +
    '</section>' +

    '<section class="section">' +
    '<h2>🖼️ Visual Aid</h2>' +
    '<div class="visual-container">' + (topic.visual || '<pre>No visual available</pre>') + '</div>' +
    '</section>' +

    '<section class="section" data-type="code">' +
    '<h2>💻 Code Example</h2>' +
    '<div style="position:relative; margin: 1rem 0;">' +
    '<div class="code-wrapper">' +
    '<span class="lang-badge">' + (topic.codeLanguage || 'python').toUpperCase() + '</span>' +
    '<button class="copy-btn" onclick="copyCode(this)">📋 Copy</button>' +
    '<pre><code class="language-' + (topic.codeLanguage || 'python') + '">' + safeCode + '</code></pre>' +
    '</div></div></section>' +

    '<section class="section">' +
    '<h2>🔄 Real-World Analogy</h2>' +
    '<div class="analogy-box">' + (topic.analogy || '<p>Think of it as a helpful everyday comparison.</p>') + '</div>' +
    '</section>' +

    '<section class="section" data-type="qa">' +
    '<h2>❓ Interview Q&amp;A</h2>' +
    qaHtml +
    '</section>' +

    // Insight boxes after Q&A (if data exists)
    (mistakeHtml ? '<section class="section">' + mistakeHtml + '</section>' : '') +
    (proTipHtml  ? '<section class="section">' + proTipHtml  + '</section>' : '') +

    '<section class="section" data-type="recap">' +
    '<h2>⚡ Quick Recap</h2>' +
    '<div class="recap-box"><ul>' + recapHtml + '</ul></div>' +
    '</section>' +

    '<section class="section">' +
    '<h2>🔗 Related Topics</h2>' +
    '<div class="chips-container">' + (chipsHtml || '<span style="color:var(--text-muted);font-size:13px">No related topics linked yet.</span>') + '</div>' +
    '</section>' +
    '</article>';

  // Syntax highlighting + line numbers
  if (typeof hljs !== 'undefined') {
    try {
      hljs.highlightAll();
      addLineNumbers();
    } catch(e) {}
  }
}

/* ─── Line numbers post-highlight ───────────────────────────── */
function addLineNumbers() {
  document.querySelectorAll('.code-wrapper pre code').forEach(function(block) {
    if (block.dataset.linesDone) return; // idempotent
    block.dataset.linesDone = '1';
    const lines = block.innerHTML.split('\n');
    // Remove trailing empty line artifact
    if (lines[lines.length - 1].trim() === '') lines.pop();
    block.innerHTML = lines.map(function(line, i) {
      return '<span class="code-line"><span class="line-num">' + (i + 1) + '</span>' + line + '</span>';
    }).join('\n');
  });
}

function toggleQA(topicId, index) {
  const item = document.getElementById('qa-' + topicId + '-' + index);
  if (item) item.classList.toggle('open');
}

function copyCode(btn) {
  const code = btn.nextElementSibling && btn.nextElementSibling.querySelector('code');
  if (!code) return;
  const text = code.innerText || code.textContent;
  const orig = btn.textContent;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function() {
      btn.textContent = '✅ Copied!';
      btn.classList.add('copied');
      setTimeout(function() { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    setTimeout(function() { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
  }
}

/* ─── Prev / Next navigation ─────────────────────────────────── */
function updatePrevNext(topicId) {
  const nav = document.getElementById('prev-next-nav');
  if (!nav) return;
  if (!topicId) { nav.innerHTML = ''; return; }

  const sorted = getSortedTopics();
  const idx = sorted.findIndex(function(t) { return t.id === topicId; });
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  let html = '';
  if (prev) {
    html += '<button class="nav-btn prev" onclick="navigateTo(' + prev.id + ')">' +
      '<span class="nav-btn-icon">←</span>' +
      '<div><div class="nav-btn-label">Previous</div><div class="nav-btn-title">' + escapeHtml(prev.title) + '</div></div>' +
      '</button>';
  } else {
    html += '<div></div>';
  }
  if (next) {
    html += '<button class="nav-btn next" onclick="navigateTo(' + next.id + ')">' +
      '<span class="nav-btn-icon">→</span>' +
      '<div><div class="nav-btn-label">Next</div><div class="nav-btn-title">' + escapeHtml(next.title) + '</div></div>' +
      '</button>';
  }

  nav.innerHTML = html;
}

/* ─── Search ─────────────────────────────────────────────────── */
function setupSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  input.addEventListener('input', function() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove('visible'); results.innerHTML = ''; return; }

    const matches = TOPICS.filter(function(t) {
      return t.title.toLowerCase().includes(q) ||
             (t.summary || '').toLowerCase().includes(q) ||
             (t.moduleName || '').toLowerCase().includes(q);
    }).slice(0, 8);

    if (matches.length === 0) {
      results.innerHTML = '<div class="search-empty">No topics found for "' + escapeHtml(q) + '"</div>';
    } else {
      results.innerHTML = matches.map(function(t) {
        const title = t.title.replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'),
          '<span class="sri-highlight">$1</span>');
        return '<div class="search-result-item" onclick="selectSearchResult(' + t.id + ')">' +
          '<div class="sri-title">' + title + '</div>' +
          '<div class="sri-module">' + escapeHtml(t.moduleName) + '</div>' +
          '</div>';
      }).join('');
    }
    results.classList.add('visible');
  });

  document.addEventListener('click', function(e) {
    if (!input.contains(e.target) && !results.contains(e.target)) {
      results.classList.remove('visible');
      results.innerHTML = '';
    }
  });
}

function selectSearchResult(id) {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (input) input.value = '';
  if (results) { results.classList.remove('visible'); results.innerHTML = ''; }
  navigateTo(id);
}

/* ─── Sidebar toggle (mobile + desktop) ─────────────────────── */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const main = document.getElementById('main-content');
  if (!sidebar) return;
  if (window.innerWidth <= 768) {
    // Mobile: slide in from left with overlay
    const isOpen = sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('visible', isOpen);
  } else {
    // Desktop: collapse sidebar, expand content
    const isCollapsed = sidebar.classList.toggle('collapsed');
    if (main) main.classList.toggle('full-width', isCollapsed);
  }
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const main = document.getElementById('main-content');
  if (sidebar) { sidebar.classList.remove('open'); sidebar.classList.remove('collapsed'); }
  if (overlay) overlay.classList.remove('visible');
  if (main) main.classList.remove('full-width');
}

/* ─── TEST ENGINE ─────────────────────────────────────────────── */

function populateModuleCheckboxes(modulesMap) {
  const container = document.getElementById('module-checkboxes');
  if (!container) return;
  container.innerHTML = '';
  Object.keys(modulesMap).sort(function(a,b){return a-b;}).forEach(function(mId) {
    const meta = MODULE_META[mId] || { name: 'Module ' + mId, icon: '📚' };
    const label = document.createElement('label');
    label.className = 'check-label';
    label.innerHTML =
      '<input type="checkbox" value="' + mId + '" onchange="syncAllModulesCheck()"> ' +
      meta.icon + ' ' + meta.name;
    label.querySelector('input').addEventListener('change', function() {
      label.classList.toggle('checked', this.checked);
    });
    container.appendChild(label);
  });
}

function toggleAllModules(cb) {
  const checks = document.querySelectorAll('#module-checkboxes input[type=checkbox]');
  checks.forEach(function(c) {
    c.checked = cb.checked;
    c.closest('.check-label').classList.toggle('checked', cb.checked);
  });
}

function syncAllModulesCheck() {
  const checks = Array.from(document.querySelectorAll('#module-checkboxes input[type=checkbox]'));
  const allCb = document.getElementById('all-modules-check');
  if (allCb) allCb.checked = checks.every(function(c) { return c.checked; });
}

function openTestModal() {
  const modal = document.getElementById('test-modal');
  if (!modal) return;
  modal.classList.add('open');
  document.getElementById('modal-title').textContent = '🧪 Configure Your Test';
  // Reset to setup view
  showSetupView();
  goToStep(1);
  // Make sure difficulty/count radio options register clicks
  setupRadioOptions();
}

function closeTestModal() {
  const modal = document.getElementById('test-modal');
  if (modal) modal.classList.remove('open');
  state.test.active = false;
  state.test.reviewing = false;
}

function showSetupView() {
  document.getElementById('setup-container').style.display = 'block';
  document.getElementById('quiz-container').style.display = 'none';
  document.getElementById('results-container').style.display = 'none';
  document.getElementById('quiz-container').classList.remove('active');
  document.getElementById('results-container').classList.remove('active');
}

function goToStep(n) {
  for (let i = 1; i <= 3; i++) {
    const step = document.getElementById('step-' + i);
    const dot = document.getElementById('dot-' + i);
    if (step) step.classList.toggle('active', i === n);
    if (dot) dot.classList.toggle('active', i <= n);
  }
}

function setupRadioOptions() {
  // Difficulty
  document.querySelectorAll('#difficulty-options .radio-option').forEach(function(el) {
    el.onclick = function() {
      document.querySelectorAll('#difficulty-options .radio-option').forEach(function(x) { x.classList.remove('selected'); });
      el.classList.add('selected');
      state.test.difficulty = el.getAttribute('data-val');
    };
  });
  // Count
  document.querySelectorAll('#count-options .radio-option').forEach(function(el) {
    el.onclick = function() {
      document.querySelectorAll('#count-options .radio-option').forEach(function(x) { x.classList.remove('selected'); });
      el.classList.add('selected');
      state.test.count = parseInt(el.getAttribute('data-val'), 10);
    };
  });
}

function startTest() {
  // Read selected modules
  const checked = Array.from(document.querySelectorAll('#module-checkboxes input:checked')).map(function(c) { return parseInt(c.value, 10); });
  if (checked.length === 0) {
    alert('Please select at least one module.');
    return;
  }
  state.test.selectedModules = checked;

  // Filter questions
  let pool = QUESTIONS.filter(function(q) { return checked.includes(q.moduleId); });
  if (state.test.difficulty !== 'mixed') {
    pool = pool.filter(function(q) { return q.difficulty === state.test.difficulty; });
  }
  if (pool.length === 0) {
    alert('No questions available for these filters. Try Mixed difficulty or more modules.');
    return;
  }

  // Apply shuffleOptions so correct answer position varies each test run
  state.test.questions = shuffle(pool).slice(0, state.test.count).map(shuffleOptions);
  state.test.currentIndex = 0;
  state.test.answers = [];
  state.test.startTime = Date.now();
  state.test.active = true;
  state.test.reviewing = false;

  document.getElementById('setup-container').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('quiz-container').classList.add('active');
  document.getElementById('results-container').style.display = 'none';
  document.getElementById('modal-title').textContent = '🧪 Test in Progress';

  renderQuestion(0);
}

function renderQuestion(index) {
  const q = state.test.questions[index];
  if (!q) return;
  const total = state.test.questions.length;

  // Slide-in animation: briefly add class then remove to retrigger
  const qc = document.getElementById('quiz-container');
  qc.classList.remove('q-slide-in');
  void qc.offsetWidth; // force reflow
  qc.classList.add('q-slide-in');

  // Progress
  const pct = Math.round(((index) / total) * 100);
  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-progress-label').textContent = 'Question ' + (index + 1) + ' of ' + total;

  // Difficulty badge
  const badge = document.getElementById('quiz-difficulty-badge');
  const diff = q.difficulty || 'easy';
  badge.innerHTML = '<span class="difficulty-badge badge-' + diff + '">' + diff.charAt(0).toUpperCase() + diff.slice(1) + '</span>';

  // Question
  document.getElementById('quiz-question-text').textContent = q.question;

  // Options
  const optContainer = document.getElementById('quiz-options');
  const letters = ['A', 'B', 'C', 'D'];
  optContainer.innerHTML = q.options.map(function(opt, i) {
    return '<button class="quiz-option" onclick="selectAnswer(' + i + ')">' +
      '<span class="opt-letter">' + letters[i] + '</span>' +
      '<span>' + escapeHtml(opt) + '</span>' +
      '</button>';
  }).join('');

  // Reset feedback
  const fb = document.getElementById('quiz-feedback');
  fb.className = 'quiz-feedback';
  fb.style.display = 'none';
  document.getElementById('quiz-next-btn').className = 'quiz-next-btn';
  document.getElementById('quiz-next-btn').textContent =
    index === total - 1 ? 'Finish Test 🏁' : 'Next Question →';
}

function selectAnswer(chosen) {
  const q = state.test.questions[state.test.currentIndex];
  if (!q) return;
  const isCorrect = chosen === q.correct;

  // Record answer
  state.test.answers.push({
    questionIndex: state.test.currentIndex,
    chosen: chosen,
    correct: q.correct,
    isCorrect: isCorrect,
    difficulty: q.difficulty
  });

  // Disable all options & highlight correct/wrong with animation
  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach(function(btn, i) {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    else if (i === chosen) {
      btn.classList.add('wrong');
      btn.classList.add('shake');
      setTimeout(function() { btn.classList.remove('shake'); }, 600);
    }
  });

  // Feedback
  const fb = document.getElementById('quiz-feedback');
  const fbTitle = document.getElementById('fb-title');
  const fbExp = document.getElementById('fb-explanation');
  fbTitle.textContent = isCorrect ? '✅ Correct!' : '❌ Wrong!';
  fbExp.textContent = q.explanation;
  fb.className = 'quiz-feedback ' + (isCorrect ? 'correct-fb' : 'wrong-fb') + ' visible';
  fb.style.display = 'block';

  // Show next button
  document.getElementById('quiz-next-btn').classList.add('visible');
}

function nextQuestion() {
  const total = state.test.questions.length;
  if (state.test.currentIndex < total - 1) {
    state.test.currentIndex++;
    renderQuestion(state.test.currentIndex);
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById('quiz-container').style.display = 'none';
  document.getElementById('results-container').style.display = 'block';
  document.getElementById('results-container').classList.add('active');
  document.getElementById('modal-title').textContent = '🏁 Test Results';

  const answers = state.test.answers;
  const total = state.test.questions.length;
  const correct = answers.filter(function(a) { return a.isCorrect; }).length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const elapsed = formatTime(Date.now() - state.test.startTime);

  // Score ring
  const ring = document.getElementById('score-ring');
  ring.style.setProperty('--score-pct', accuracy + '%');
  document.getElementById('score-text').textContent = correct + '/' + total;

  // Headline
  document.getElementById('results-headline').textContent =
    accuracy >= 80 ? '🌟 Excellent!' : accuracy >= 60 ? '👍 Good Job!' : '📖 Keep Studying!';
  document.getElementById('results-sub').textContent =
    'You answered ' + correct + ' out of ' + total + ' questions correctly.';

  // Stats
  document.getElementById('res-accuracy').textContent = accuracy + '%';
  document.getElementById('res-time').textContent = elapsed;

  // Best streak
  let streak = 0, maxStreak = 0;
  answers.forEach(function(a) {
    if (a.isCorrect) { streak++; maxStreak = Math.max(maxStreak, streak); }
    else streak = 0;
  });
  document.getElementById('res-streak').textContent = maxStreak + '🔥';

  // Difficulty breakdown
  const breakdown = { easy: {c:0,t:0}, medium: {c:0,t:0}, hard: {c:0,t:0} };
  answers.forEach(function(a) {
    const d = a.difficulty;
    if (breakdown[d]) { breakdown[d].t++; if (a.isCorrect) breakdown[d].c++; }
  });
  const tbody = document.getElementById('breakdown-body');
  tbody.innerHTML = Object.keys(breakdown).map(function(d) {
    const b = breakdown[d];
    if (b.t === 0) return '';
    const rate = Math.round((b.c / b.t) * 100);
    return '<tr><td><span class="difficulty-badge badge-' + d + '">' + d + '</span></td>' +
      '<td>' + b.c + '</td><td>' + b.t + '</td><td>' + rate + '%</td></tr>';
  }).join('');

  // Confetti burst on excellent score
  if (accuracy >= 80) launchConfetti();
}

/* ─── Confetti ───────────────────────────────────────────────── */
function launchConfetti() {
  const colors = ['#e94560','#0f3460','#10b981','#f59e0b','#3b82f6','#8b5cf6'];
  const container = document.getElementById('test-modal');
  if (!container) return;
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = [
      'left:' + Math.random() * 100 + '%',
      'background:' + colors[Math.floor(Math.random() * colors.length)],
      'animation-delay:' + (Math.random() * 0.8) + 's',
      'animation-duration:' + (0.8 + Math.random() * 1.2) + 's',
      'width:' + (6 + Math.random() * 6) + 'px',
      'height:' + (6 + Math.random() * 6) + 'px',
      'border-radius:' + (Math.random() > 0.5 ? '50%' : '2px')
    ].join(';');
    container.appendChild(p);
    setTimeout(function(el) { return function() { el.remove(); }; }(p), 2500);
  }
}

function reviewWrongAnswers() {
  const wrong = state.test.answers.filter(function(a) { return !a.isCorrect; });
  if (wrong.length === 0) {
    alert('🎉 No wrong answers to review!');
    return;
  }
  // Show review mode
  document.getElementById('results-container').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('modal-title').textContent = '📋 Review Wrong Answers';
  state.test.reviewing = true;

  let html = '';
  wrong.forEach(function(ans) {
    const q = state.test.questions[ans.questionIndex];
    const letters = ['A', 'B', 'C', 'D'];
    html += '<div style="margin-bottom:24px;padding:16px;background:var(--bg2);border-radius:var(--radius-sm);border:1px solid var(--border)">';
    html += '<div style="font-size:11px;color:var(--text-muted);margin-bottom:6px"><span class="difficulty-badge badge-' + q.difficulty + '">' + q.difficulty + '</span></div>';
    html += '<div style="font-weight:600;font-size:14px;margin-bottom:12px;color:var(--text)">' + escapeHtml(q.question) + '</div>';
    q.options.forEach(function(opt, i) {
      const isCorrect = i === q.correct;
      const wasChosen = i === ans.chosen;
      let style = 'padding:10px 14px;border-radius:6px;font-size:13px;margin-bottom:6px;display:flex;gap:10px;align-items:center;';
      if (isCorrect) style += 'background:rgba(16,185,129,0.1);border:1.5px solid #10b981;color:var(--text);';
      else if (wasChosen) style += 'background:rgba(239,68,68,0.1);border:1.5px solid #ef4444;color:var(--text);';
      else style += 'background:var(--card);border:1.5px solid var(--border);color:var(--text-muted);';
      html += '<div style="' + style + '"><span style="font-weight:700">' + letters[i] + '.</span>' + escapeHtml(opt) + (isCorrect ? ' ✅' : wasChosen ? ' ❌' : '') + '</div>';
    });
    html += '<div style="margin-top:12px;padding:12px;background:var(--card);border-radius:6px;font-size:13px;color:var(--text);border-left:3px solid var(--highlight)">💡 ' + escapeHtml(q.explanation) + '</div>';
    html += '</div>';
  });

  document.getElementById('quiz-options').innerHTML = '';
  document.getElementById('quiz-question-text').innerHTML = '';
  document.getElementById('quiz-feedback').style.display = 'none';
  document.getElementById('quiz-next-btn').style.display = 'none';
  document.getElementById('quiz-progress-label').textContent = wrong.length + ' wrong answer(s) to review';
  document.getElementById('quiz-progress-fill').style.width = '0%';
  document.getElementById('quiz-difficulty-badge').innerHTML = '';

  // Inject review content into quiz container
  const extra = document.createElement('div');
  extra.id = 'review-content';
  extra.innerHTML = html;
  const qc = document.getElementById('quiz-container');
  const existing = document.getElementById('review-content');
  if (existing) existing.remove();
  qc.appendChild(extra);

  // Back button
  const backBtn = document.createElement('button');
  backBtn.className = 'quiz-next-btn visible';
  backBtn.textContent = '← Back to Results';
  backBtn.onclick = function() { showResults(); if (extra) extra.remove(); backBtn.remove(); document.getElementById('quiz-next-btn').style.display = ''; };
  qc.appendChild(backBtn);
}

function retakeTest() {
  state.test.currentIndex = 0;
  state.test.answers = [];
  state.test.startTime = Date.now();
  state.test.questions = shuffle(state.test.questions);
  document.getElementById('results-container').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('modal-title').textContent = '🧪 Test in Progress';
  renderQuestion(0);
}

/* ─── Event listeners ─────────────────────────────────────────── */
function setupEventListeners() {
  // Hash routing
  window.addEventListener('hashchange', handleRoute);

  // Keyboard: Escape closes modal
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeTestModal();
  });

  // Click outside modal closes it
  document.getElementById('test-modal').addEventListener('click', function(e) {
    if (e.target === this) closeTestModal();
  });

  // Sidebar overlay click
  const overlay = document.getElementById('sidebar-overlay');
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Search
  setupSearch();
}

/* ─── Init ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  applyTheme();
  buildSidebar();
  handleRoute();
  setupEventListeners();
  // Show streak badge on load
  renderStreakBadge(JSON.parse(localStorage.getItem('ds_streak') || '{"date":"","count":0}'));
});
