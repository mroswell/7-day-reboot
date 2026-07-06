// =============================================
// 7-DAY REBOOT TRACKER - APPLICATION LOGIC
// (parallel app; adapted from the Jumpstart Tracker)
// =============================================

const LS_KEY = 'plantemus-tracker';

// Program day range: 0 = Prep day, 1..7 = program days.
const PREP_DAY = 0;
const LAST_DAY = 7;

// State
let state = loadState();
let currentDay = getTodayDay();
let currentView = 'day-view';
let activeTrip = 'all';
let recipeSource = null; // tracks if recipe was opened from day view

// No day-range sub-filter for this program's (derived) shopping lists.
const TRIP_LABELS = {};

// --- LOCAL STORAGE ---
function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveState() {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

function getDayState(day) {
  const key = `day-${day}`;
  if (!state[key]) state[key] = { essentials: {}, prep: {}, journal: {}, notes: '', meals: {}, weight: null };
  if (!('weight' in state[key])) state[key].weight = null;
  return state[key];
}

// --- SETTINGS / CUSTOM HABITS ---
function getSettings() {
  if (!state.settings) state.settings = { weightUnit: 'lbs' };
  if (!state.settings.weightUnit) state.settings.weightUnit = 'lbs';
  return state.settings;
}

function getCustomHabits() {
  if (!state.customHabits) state.customHabits = [];
  return state.customHabits;
}

function getAllEssentials() {
  // Returns combined list: built-in DAILY_ESSENTIALS + user's custom habits
  const custom = getCustomHabits().map(h => ({
    id: h.id,
    text: h.text,
    custom: true
  }));
  return [...DAILY_ESSENTIALS, ...custom];
}

function getShopState(listKey) {
  const key = `shop-${listKey}`;
  if (!state[key]) state[key] = {};
  return state[key];
}

// --- DATE HELPERS ---
function getDateForDay(dayNum) {
  const start = new Date(START_DATE + 'T00:00:00');
  const d = new Date(start);
  d.setDate(d.getDate() + dayNum - 1);
  return d;
}

function formatDate(d) {
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

function getTodayDay() {
  const start = new Date(START_DATE + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(PREP_DAY, Math.min(LAST_DAY, diff));
}

function dayLabelFor(day) {
  return day === PREP_DAY ? 'Prep Day' : `Day ${day}`;
}

// --- NAVIGATION ---
function initDayNav() {
  const nav = document.getElementById('day-nav');
  nav.innerHTML = '';
  for (let d = PREP_DAY; d <= LAST_DAY; d++) {
    const pip = document.createElement('button');
    pip.className = 'day-pip';
    pip.textContent = d === PREP_DAY ? 'P' : d;
    pip.title = dayLabelFor(d);
    pip.dataset.day = d;

    const ds = getDayState(d);
    const hasData = ds.notes || Object.keys(ds.journal).some(k => ds.journal[k]) || Object.keys(ds.essentials).length > 0 || ds.weight != null;
    if (hasData) pip.classList.add('has-data');
    if (d === currentDay) pip.classList.add('current');

    pip.addEventListener('click', () => navigateToDay(d));
    nav.appendChild(pip);
  }
  // Append the date label after pips
  const dateSpan = document.createElement('span');
  dateSpan.id = 'header-date';
  dateSpan.className = 'header-date';
  const dateObj = getDateForDay(currentDay);
  const longDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  dateSpan.textContent = `${dayLabelFor(currentDay)} is ${longDate}`;
  nav.appendChild(dateSpan);

  // Scroll current into view
  const currentPip = nav.querySelector('.current');
  if (currentPip) currentPip.scrollIntoView({ inline: 'center', behavior: 'smooth' });
}

function navigateToDay(day) {
  currentDay = day;
  initDayNav();
  renderDayView();
  switchView('day-view');
}

function switchView(viewId) {
  currentView = viewId;
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  document.getElementById(viewId).classList.remove('hidden');
  document.querySelectorAll('.tnav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === viewId);
  });
}

// --- DAY VIEW ---
function renderDayView() {
  const ds = getDayState(currentDay);
  const dateObj = getDateForDay(currentDay);

  document.getElementById('day-title').textContent = dayLabelFor(currentDay);
  document.getElementById('day-date').textContent = formatDate(dateObj);

  // Progress bar
  const allEss = getAllEssentials();
  const essentialsDone = allEss.filter(e => ds.essentials[e.id]).length;
  const pct = allEss.length > 0 ? Math.round((essentialsDone / allEss.length) * 100) : 0;
  document.querySelector('#day-progress-bar .progress-fill').style.width = pct + '%';

  // Nav buttons
  document.getElementById('prev-day').onclick = () => { if (currentDay > PREP_DAY) navigateToDay(currentDay - 1); };
  document.getElementById('next-day').onclick = () => { if (currentDay < LAST_DAY) navigateToDay(currentDay + 1); };
  document.getElementById('prev-day').disabled = currentDay <= PREP_DAY;
  document.getElementById('next-day').disabled = currentDay >= LAST_DAY;

  // Zoom alert
  renderZoomAlert();

  // Prep tasks
  renderPrepTasks();

  // Daily essentials
  renderEssentials();

  document.getElementById('mark-all-essentials').onclick = () => {
    const ds = getDayState(currentDay);
    const allEss = getAllEssentials();
    const allChecked = allEss.length > 0 && allEss.every(e => ds.essentials[e.id]);
    allEss.forEach(e => { ds.essentials[e.id] = !allChecked; });
    saveState();
    renderEssentials();
    const done = allEss.filter(e => ds.essentials[e.id]).length;
    document.querySelector('#day-progress-bar .progress-fill').style.width =
      (allEss.length > 0 ? Math.round((done / allEss.length) * 100) : 0) + '%';
    initDayNav();
  };

  // Meals
  renderMeals();

  // Weight
  renderWeight();

  // Journal
  renderJournal();

  // Notes
  const notesEl = document.getElementById('daily-notes');
  notesEl.value = ds.notes || '';
  notesEl.oninput = () => {
    getDayState(currentDay).notes = notesEl.value;
    saveState();
  };
}

function zoomJoinHtml() {
  const url = PROGRAM_MEETINGS.joinUrl;
  if (!url) return '';
  return `<p><a href="${url}" target="_blank" rel="noopener" class="zoom-join-btn">Join Zoom →</a></p>`;
}

function renderZoomAlert() {
  const alert = document.getElementById('zoom-alert');
  const m = PROGRAM_MEETINGS;
  // Prep day: orientation info (the live orientation is Sat Jul 5; no session on prep day itself).
  if (currentDay === PREP_DAY && m.orientation) {
    alert.classList.remove('hidden');
    document.getElementById('zoom-alert-text').innerHTML =
      `<strong>${m.orientation.title}</strong><p>${m.orientation.desc}</p>` + zoomJoinHtml();
    return;
  }
  // Days 1–7: two live sessions daily.
  if (currentDay >= 1 && currentDay <= LAST_DAY) {
    alert.classList.remove('hidden');
    document.getElementById('zoom-alert-text').innerHTML =
      `<strong>Live Zoom — two sessions today</strong>` +
      `<p>☀️ ${m.am}<br>🌙 ${m.pm}</p>` + zoomJoinHtml();
    return;
  }
  alert.classList.add('hidden');
}

// Meeting ID / passcode are kept out of the UI — logged here for anyone who
// needs to join manually from the Zoom app (open DevTools → Console to copy).
function logZoomAccess() {
  if (!ZOOM_MEETING_ID) return; // absent on the public build (no zoom-config.js)
  console.log('%c📹 Zoom access (manual join)', 'font-weight:bold;color:#1565c0');
  console.log('Meeting ID: ' + ZOOM_MEETING_ID);
  console.log('Passcode:   ' + ZOOM_PASSCODE);
}

function renderPrepTasks() {
  const section = document.getElementById('prep-section');
  const container = document.getElementById('prep-tasks');
  const tasks = PREP_TASKS[currentDay];

  if (!tasks || tasks.length === 0) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  container.innerHTML = '';
  const ds = getDayState(currentDay);

  tasks.forEach((task, i) => {
    const id = `prep-${currentDay}-${i}`;
    const checked = ds.prep[id] || false;
    const item = document.createElement('div');
    item.className = 'checklist-item' + (checked ? ' done' : '');
    item.innerHTML = `
      <input type="checkbox" id="${id}" ${checked ? 'checked' : ''}>
      <label for="${id}">${escapeHtml(task)}</label>
    `;
    item.querySelector('input').addEventListener('change', (e) => {
      ds.prep[id] = e.target.checked;
      item.classList.toggle('done', e.target.checked);
      saveState();
    });
    container.appendChild(item);
  });
}

function renderEssentials() {
  const container = document.getElementById('daily-essentials');
  container.innerHTML = '';
  const ds = getDayState(currentDay);
  const allEss = getAllEssentials();

  allEss.forEach(ess => {
    const checked = ds.essentials[ess.id] || false;
    const item = document.createElement('div');
    item.className = 'checklist-item' + (checked ? ' done' : '') + (ess.custom ? ' custom-habit-item' : '');
    item.innerHTML = `
      <input type="checkbox" id="ess-${ess.id}" ${checked ? 'checked' : ''}>
      <label for="ess-${ess.id}">${escapeHtml(ess.text)}</label>
    `;
    item.querySelector('input').addEventListener('change', (e) => {
      ds.essentials[ess.id] = e.target.checked;
      item.classList.toggle('done', e.target.checked);
      saveState();
      // Update progress bar
      const list = getAllEssentials();
      const done = list.filter(e2 => ds.essentials[e2.id]).length;
      document.querySelector('#day-progress-bar .progress-fill').style.width =
        (list.length > 0 ? Math.round((done / list.length) * 100) : 0) + '%';
      initDayNav();
    });
    container.appendChild(item);
  });

  // Update "Mark all done" / "Unmark all" button
  const markAllBtn = document.getElementById('mark-all-essentials');
  if (markAllBtn) {
    const allChecked = allEss.length > 0 && allEss.every(e => ds.essentials[e.id]);
    markAllBtn.textContent = allChecked ? 'Unmark all' : 'Mark all done';
    markAllBtn.classList.toggle('mark-all-undo', allChecked);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// --- WEIGHT TRACKER ---
function renderWeight() {
  const ds = getDayState(currentDay);
  const settings = getSettings();
  const input = document.getElementById('weight-input');
  const unitLabel = document.getElementById('weight-unit-label');
  const deltaEl = document.getElementById('weight-delta');
  const clearBtn = document.getElementById('weight-clear');

  unitLabel.textContent = settings.weightUnit;
  input.value = ds.weight != null ? ds.weight : '';

  const updateDelta = () => {
    const entries = getWeightEntries();
    if (entries.length === 0 || ds.weight == null) {
      deltaEl.innerHTML = '';
      return;
    }
    // Find the starting weight (earliest entry) and previous entry
    const first = entries[0];
    const prior = entries.filter(e => e.day < currentDay).pop();
    let parts = [];
    if (first && first.day !== currentDay) {
      const d = (ds.weight - first.value).toFixed(1);
      const cls = d < 0 ? 'delta-down' : d > 0 ? 'delta-up' : 'delta-same';
      const sign = d > 0 ? '+' : '';
      parts.push(`<span class="${cls}">${sign}${d} ${settings.weightUnit}</span> since start (${dayLabelFor(first.day)})`);
    }
    if (prior) {
      const d = (ds.weight - prior.value).toFixed(1);
      const cls = d < 0 ? 'delta-down' : d > 0 ? 'delta-up' : 'delta-same';
      const sign = d > 0 ? '+' : '';
      parts.push(`<span class="${cls}">${sign}${d}</span> from ${dayLabelFor(prior.day)}`);
    }
    deltaEl.innerHTML = parts.join(' &middot; ');
  };

  input.oninput = () => {
    const v = input.value.trim();
    ds.weight = v === '' ? null : parseFloat(v);
    if (isNaN(ds.weight)) ds.weight = null;
    saveState();
    updateDelta();
    initDayNav();
  };

  clearBtn.onclick = () => {
    input.value = '';
    ds.weight = null;
    saveState();
    updateDelta();
    initDayNav();
  };

  updateDelta();
}

function getWeightEntries() {
  // Returns sorted array of {day, value} for all days with a weight logged
  const entries = [];
  for (let d = PREP_DAY; d <= LAST_DAY; d++) {
    const ds = getDayState(d);
    if (ds.weight != null && !isNaN(ds.weight)) {
      entries.push({ day: d, value: Number(ds.weight) });
    }
  }
  return entries.sort((a, b) => a.day - b.day);
}

// --- MEALS ---
function renderMeals() {
  const container = document.getElementById('meals-section');
  container.innerHTML = '';

  const dayMeals = MEAL_PLAN[currentDay];
  if (!dayMeals) {
    container.innerHTML = '<p style="color:var(--gray-600);font-size:0.9rem;">No meal plan for this day. Focus on prep tasks above!</p>';
    return;
  }

  // Day-level banner (special days)
  if (dayMeals.note) {
    const banner = document.createElement('div');
    banner.className = 'day-note-banner';
    banner.innerHTML = dayMeals.note;
    container.appendChild(banner);
  }

  const mealSlots = [
    { key: 'breakfast', label: 'Breakfast', type: 'meal' },
    { key: 'lunch', label: 'Lunch', type: 'meal' },
    { key: 'dinner', label: 'Dinner', type: 'meal' },
    { key: 'dessert', label: 'Optional Dessert', type: 'dessert' }
  ];

  mealSlots.forEach(slot => {
    const options = dayMeals[slot.key];
    if (!options || !options.length) return;

    const card = document.createElement('div');
    card.className = `meal-card ${slot.type}`;

    let html = `<div class="meal-label">${slot.label}</div>`;
    if (options.length > 1) html += `<div class="meal-choose">Choose one:</div>`;
    html += '<ul class="meal-options">';

    options.forEach(opt => {
      let nameHtml;
      if (opt.recipe && RECIPES[opt.recipe]) {
        nameHtml = `<a href="#" data-recipe="${opt.recipe}">${escapeHtml(opt.name)}</a>`;
      } else {
        nameHtml = escapeHtml(opt.name);
      }
      if (opt.videoUrl) {
        nameHtml += ` <a href="${encodeURI(opt.videoUrl)}" target="_blank" rel="noopener" class="meal-video">▶ video</a>`;
      }
      let meta = '';
      if (opt.ref) meta += `<span class="meal-ref">${escapeHtml(opt.ref)}</span>`;
      if (opt.note) meta += `<span class="meal-note">${escapeHtml(opt.note)}</span>`;
      html += `<li class="meal-option">${nameHtml}${meta}</li>`;
    });

    html += '</ul>';
    card.innerHTML = html;

    card.querySelectorAll('a[data-recipe]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        recipeSource = { view: 'day-view', day: currentDay };
        switchView('recipes-view');
        showRecipeDetail(link.dataset.recipe);
      });
    });

    container.appendChild(card);
  });
}

function renderJournal() {
  const ds = getDayState(currentDay);
  const fields = ['breakfast', 'lunch', 'dinner'];
  fields.forEach(f => {
    const el = document.getElementById(`journal-${f}`);
    if (el) {
      el.value = ds.journal[f] || '';
      el.oninput = () => {
        ds.journal[f] = el.value;
        saveState();
        initDayNav();
      };
    }
  });
}

// --- SHOPPING HELPERS ---
// Day annotations are not derived for this program's shopping lists.
function getPurposeDays() {
  return '';
}

// --- SHOPPING VIEW ---
function initShoppingView() {
  document.querySelectorAll('#shopping-view .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#shopping-view .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTrip = 'all';
      renderShoppingList(tab.dataset.shop);
    });
  });
  renderShoppingList('groceries');
}

function renderShoppingList(listKey) {
  const container = document.getElementById('shopping-list-content');
  container.innerHTML = '';
  const list = SHOPPING[listKey];
  if (!list) return;

  // Render sub-pills only if this list defines day-range trips (not used here).
  const tripLabels = TRIP_LABELS[listKey];
  if (tripLabels) {
    const filterBar = document.createElement('div');
    filterBar.className = 'sub-filter-bar';
    tripLabels.forEach(({ trip, label }) => {
      const btn = document.createElement('button');
      btn.className = 'sub-filter-btn' + (trip === activeTrip ? ' active' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        activeTrip = trip;
        renderShoppingList(listKey);
      });
      filterBar.appendChild(btn);
    });
    container.appendChild(filterBar);
  }

  const shopState = getShopState(listKey);

  Object.keys(list).forEach(category => {
    const section = document.createElement('div');
    section.className = 'shop-category';
    section.innerHTML = `<h4>${category}</h4>`;

    let visibleCount = 0;
    list[category].forEach((item, i) => {
      if (activeTrip !== 'all' && item.trip && String(item.trip) !== activeTrip) return;
      visibleCount++;
      const id = `${listKey}-${category}-${i}-${item.item}`;
      const bought = shopState[id] || false;
      const row = document.createElement('div');
      row.className = 'shop-item' + (bought ? ' bought' : '');
      const dayInfo = getPurposeDays(item.purpose, listKey);
      row.innerHTML = `
        <input type="checkbox" id="${id}" ${bought ? 'checked' : ''}>
        <label for="${id}">
          <strong>${item.amount}</strong> ${item.item}
          ${item.purpose ? `<span class="shop-purpose">For: ${item.purpose}${dayInfo ? ` (${dayInfo})` : ''}</span>` : ''}
        </label>
      `;
      row.querySelector('input').addEventListener('change', (e) => {
        shopState[id] = e.target.checked;
        row.classList.toggle('bought', e.target.checked);
        saveState();
      });
      section.appendChild(row);
    });

    if (visibleCount > 0) {
      container.appendChild(section);
    }
  });
}

// --- RECIPES VIEW ---
const RECIPE_CATEGORIES = ['breakfast', 'soup', 'salad', 'main', 'snack', 'basics'];

function initRecipesView() {
  const tabBar = document.querySelector('#recipes-view .tab-bar');
  const searchInput = document.getElementById('recipe-search');
  const searchClear = document.getElementById('recipe-search-clear');

  document.querySelectorAll('#recipes-view .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#recipes-view .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      searchInput.value = '';
      searchClear.classList.add('hidden');
      renderRecipeList(tab.dataset.cat);
      document.getElementById('recipe-detail').classList.add('hidden');
      document.getElementById('recipe-list').classList.remove('hidden');
    });
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim();
    searchClear.classList.toggle('hidden', q.length === 0);
    if (q.length > 0) {
      tabBar.classList.add('hidden');
      filterRecipes(q);
    } else {
      tabBar.classList.remove('hidden');
      const activeTab = document.querySelector('#recipes-view .tab.active');
      if (activeTab) renderRecipeList(activeTab.dataset.cat);
    }
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.add('hidden');
    tabBar.classList.remove('hidden');
    const activeTab = document.querySelector('#recipes-view .tab.active');
    if (activeTab) renderRecipeList(activeTab.dataset.cat);
    searchInput.focus();
  });

  renderRecipeList('breakfast');
}

function renderRecipeList(category) {
  const container = document.getElementById('recipe-list');
  container.innerHTML = '';
  container.classList.remove('hidden');
  document.getElementById('recipe-detail').classList.add('hidden');

  Object.entries(RECIPES).forEach(([id, recipe]) => {
    if (recipe.category !== category) return;
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <h4>${recipe.name}</h4>
      <span class="recipe-meta">Serves ${recipe.serves}</span>
    `;
    card.addEventListener('click', () => showRecipeDetail(id));
    container.appendChild(card);
  });

  if (!container.children.length) {
    container.innerHTML = '<p style="color:var(--gray-600);padding:20px;">No recipes in this category yet.</p>';
  }
}

const CAT_LABELS = { breakfast: 'Breakfast', soup: 'Soups', salad: 'Salads', main: 'Mains', snack: 'Snacks', basics: 'Basics' };

function filterRecipes(query) {
  const q = query.toLowerCase().trim();
  const container = document.getElementById('recipe-list');
  container.innerHTML = '';
  container.classList.remove('hidden');
  document.getElementById('recipe-detail').classList.add('hidden');

  const matches = [];
  Object.entries(RECIPES).forEach(([id, recipe]) => {
    const nameMatch = recipe.name.toLowerCase().includes(q);
    const ingredientMatch = recipe.ingredients.some(ing => ing.toLowerCase().includes(q));
    if (nameMatch || ingredientMatch) {
      matches.push({ id, recipe, nameMatch });
    }
  });

  // Sort: name matches first, then ingredient-only matches
  matches.sort((a, b) => (b.nameMatch ? 1 : 0) - (a.nameMatch ? 1 : 0));

  matches.forEach(({ id, recipe }) => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    const catLabel = CAT_LABELS[recipe.category] || recipe.category;
    card.innerHTML = `
      <h4>${recipe.name}</h4>
      <span class="recipe-meta">Serves ${recipe.serves} &middot; <span class="recipe-cat-badge">${catLabel}</span></span>
    `;
    card.addEventListener('click', () => showRecipeDetail(id));
    container.appendChild(card);
  });

  if (matches.length === 0) {
    container.innerHTML = '<p style="color:var(--gray-600);padding:20px;">No recipes match your search.</p>';
  }
}

function showRecipeDetail(recipeId) {
  const recipe = RECIPES[recipeId];
  if (!recipe) return;

  document.getElementById('recipe-list').classList.add('hidden');
  const detail = document.getElementById('recipe-detail');
  detail.classList.remove('hidden');

  const backLabel = recipeSource ? `← Back to ${dayLabelFor(recipeSource.day)}` : '← Back to list';
  let html = `<span class="back-link" id="recipe-back">${backLabel}</span>`;
  html += `<h3>${recipe.name}</h3>`;
  html += `<p><em>Serves ${recipe.serves}</em></p>`;

  html += `<h4>Ingredients</h4><ul>`;
  recipe.ingredients.forEach(ing => {
    html += `<li>${ing}</li>`;
  });
  html += `</ul>`;

  html += `<h4>Directions</h4>`;
  const steps = recipe.directions.split('\n');
  if (steps.length > 1) {
    html += '<ol>';
    steps.forEach(s => {
      const clean = s.replace(/^\d+\.\s*/, '').trim();
      if (clean) html += `<li>${clean}</li>`;
    });
    html += '</ol>';
  } else {
    html += `<p>${recipe.directions}</p>`;
  }

  if (recipe.sauce) {
    html += `<h4>Dressing / Sauce</h4><p>${recipe.sauce}</p>`;
  }
  if (recipe.tip) {
    html += `<p><strong>Tip:</strong> ${recipe.tip}</p>`;
  }

  detail.innerHTML = html;

  document.getElementById('recipe-back').addEventListener('click', () => {
    if (recipeSource) {
      const day = recipeSource.day;
      recipeSource = null;
      detail.classList.add('hidden');
      document.getElementById('recipe-list').classList.remove('hidden');
      navigateToDay(day);
    } else {
      detail.classList.add('hidden');
      document.getElementById('recipe-list').classList.remove('hidden');
      const searchVal = document.getElementById('recipe-search').value.trim();
      if (searchVal) {
        filterRecipes(searchVal);
      } else {
        const cat = recipe.category;
        document.querySelectorAll('#recipes-view .tab').forEach(t => {
          t.classList.toggle('active', t.dataset.cat === cat);
        });
        renderRecipeList(cat);
      }
    }
  });
}

// --- FOOD GUIDE VIEW ---
function initFoodGuide() {
  const container = document.getElementById('food-guide-content');
  container.innerHTML = '';

  FOOD_GUIDE.forEach(section => {
    const div = document.createElement('div');
    div.className = 'guide-section';
    div.innerHTML = `<h3>${section.title}</h3>`;

    section.items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'guide-row';
      row.innerHTML = `
        <span class="guide-icon ${item.ok ? 'guide-yes' : 'guide-no'}">${item.ok ? '&#10004;' : '&#10008;'}</span>
        <span>${item.text}</span>
      `;
      div.appendChild(row);
    });

    container.appendChild(div);
  });
}

// --- PROGRESS VIEW ---
function renderProgress() {
  const container = document.getElementById('progress-content');
  container.innerHTML = '';

  // Stats
  let totalEssentialsDone = 0;
  let totalEssentialsPossible = 0;
  let daysWithJournal = 0;
  const allEss = getAllEssentials();

  for (let d = 1; d <= LAST_DAY; d++) {
    const ds = getDayState(d);
    const done = allEss.filter(e => ds.essentials[e.id]).length;
    totalEssentialsDone += done;
    totalEssentialsPossible += allEss.length;
    const hasJournal = Object.keys(ds.journal).some(k => ds.journal[k]);
    if (hasJournal) daysWithJournal++;
  }

  const statsHtml = `
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-num">${daysWithJournal}</div>
        <div class="stat-label">Days Logged</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${totalEssentialsDone}</div>
        <div class="stat-label">Essentials Checked</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${totalEssentialsPossible > 0 ? Math.round((totalEssentialsDone / totalEssentialsPossible) * 100) : 0}%</div>
        <div class="stat-label">Essentials Rate</div>
      </div>
    </div>
  `;

  // Day grid
  let gridHtml = '<div class="progress-grid">';
  for (let d = 1; d <= LAST_DAY; d++) {
    const ds = getDayState(d);
    const done = allEss.filter(e => ds.essentials[e.id]).length;
    const pct = allEss.length > 0 ? Math.round((done / allEss.length) * 100) : 0;
    const hasEntries = done > 0 || Object.keys(ds.journal).some(k => ds.journal[k]) || ds.notes || ds.weight != null;
    gridHtml += `
      <div class="progress-day ${hasEntries ? 'has-entries' : ''}" style="cursor:pointer" data-goto="${d}">
        <div class="p-day-num">Day ${d}</div>
        <div class="p-day-pct">${pct}%</div>
      </div>
    `;
  }
  gridHtml += '</div>';

  container.innerHTML = statsHtml + gridHtml + renderWeightChartHtml();

  // Click to navigate
  container.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => navigateToDay(parseInt(el.dataset.goto)));
  });
}

function renderWeightChartHtml() {
  const entries = getWeightEntries();
  const settings = getSettings();
  const unit = settings.weightUnit;

  let body;
  let summary = '';

  if (entries.length === 0) {
    body = `<div class="weight-chart-empty">No weight entries yet. Log your morning weigh-in on the Today view to see a chart here.</div>`;
  } else if (entries.length === 1) {
    body = `<div class="weight-chart-empty">One entry so far: <strong>${entries[0].value} ${unit}</strong> on ${dayLabelFor(entries[0].day)}. Log another day to see your trend.</div>`;
  } else {
    // Build SVG
    const W = 600, H = 220, padL = 44, padR = 16, padT = 12, padB = 32;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const dayMin = PREP_DAY, dayMax = LAST_DAY;
    const xForDay = d => padL + ((d - dayMin) / (dayMax - dayMin)) * innerW;

    const values = entries.map(e => e.value);
    let vMin = Math.min(...values);
    let vMax = Math.max(...values);
    if (vMin === vMax) { vMin -= 1; vMax += 1; }
    const pad = (vMax - vMin) * 0.15;
    vMin -= pad; vMax += pad;
    const yForVal = v => padT + innerH - ((v - vMin) / (vMax - vMin)) * innerH;

    // Gridlines + Y-axis labels (5 steps)
    let grid = '';
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const v = vMin + (vMax - vMin) * (i / steps);
      const y = yForVal(v);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#eee" stroke-width="1"/>`;
      grid += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#666">${v.toFixed(1)}</text>`;
    }

    // X-axis day labels
    let xLabels = '';
    for (let d = PREP_DAY; d <= LAST_DAY; d++) {
      const x = xForDay(d);
      const lbl = d === PREP_DAY ? 'P' : String(d);
      xLabels += `<text x="${x}" y="${H - padB + 16}" text-anchor="middle" font-size="10" fill="#666">${lbl}</text>`;
    }

    // Vertical highlight line at Day 1 (program start)
    const startX = xForDay(1);
    grid += `<line x1="${startX}" y1="${padT}" x2="${startX}" y2="${H - padB}" stroke="#2e7d32" stroke-width="1" stroke-dasharray="3,3" opacity="0.4"/>`;

    // Path + points
    const path = entries.map((e, i) => `${i === 0 ? 'M' : 'L'}${xForDay(e.day)},${yForVal(e.value)}`).join(' ');
    const points = entries.map(e =>
      `<circle cx="${xForDay(e.day)}" cy="${yForVal(e.value)}" r="4" fill="#2e7d32" stroke="white" stroke-width="2">
        <title>${dayLabelFor(e.day)}: ${e.value} ${unit}</title>
      </circle>`
    ).join('');

    const svg = `
      <svg class="weight-chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        ${grid}
        ${xLabels}
        <path d="${path}" fill="none" stroke="#2e7d32" stroke-width="2.5" stroke-linejoin="round"/>
        ${points}
      </svg>
    `;

    const first = entries[0];
    const last = entries[entries.length - 1];
    const delta = (last.value - first.value).toFixed(1);
    const deltaSign = delta > 0 ? '+' : '';
    summary = `
      <div class="weight-chart-summary">
        <span class="chip">Start: ${first.value} ${unit} (${dayLabelFor(first.day)})</span>
        <span class="chip">Latest: ${last.value} ${unit} (${dayLabelFor(last.day)})</span>
        <span class="chip">Change: ${deltaSign}${delta} ${unit}</span>
      </div>
    `;

    body = svg + summary;
  }

  return `
    <div class="weight-chart-card">
      <h3>Weight Trend</h3>
      ${body}
    </div>
  `;
}

// --- EXPORT / RESET ---
function initExportReset() {
  document.getElementById('export-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reboot-tracker-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to delete ALL your data? This cannot be undone.')) {
      localStorage.removeItem(LS_KEY);
      state = {};
      currentDay = getTodayDay();
      initDayNav();
      renderDayView();
      renderProgress();
      alert('All data has been reset.');
    }
  });
}

// --- SETTINGS MODAL ---
function initSettings() {
  const modal = document.getElementById('settings-modal');
  const openBtn = document.getElementById('settings-btn');
  const closeBtn = document.getElementById('settings-close');
  const backdrop = modal.querySelector('.modal-backdrop');
  const form = document.getElementById('add-habit-form');
  const input = document.getElementById('new-habit-input');

  const open = () => {
    renderCustomHabits();
    syncUnitRadios();
    modal.classList.remove('hidden');
    setTimeout(() => input.focus(), 50);
  };
  const close = () => {
    modal.classList.add('hidden');
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const habits = getCustomHabits();
    habits.push({
      id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      text
    });
    saveState();
    input.value = '';
    renderCustomHabits();
    if (currentView === 'day-view') renderEssentials();
    renderDayView();
  });

  // Weight unit radios
  document.querySelectorAll('input[name="weight-unit"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (e.target.checked) {
        getSettings().weightUnit = e.target.value;
        saveState();
        renderWeight();
        if (currentView === 'progress-view') renderProgress();
      }
    });
  });
}

function syncUnitRadios() {
  const unit = getSettings().weightUnit;
  document.querySelectorAll('input[name="weight-unit"]').forEach(r => {
    r.checked = (r.value === unit);
  });
}

function renderCustomHabits() {
  const container = document.getElementById('custom-habits-list');
  const habits = getCustomHabits();
  container.innerHTML = '';

  if (habits.length === 0) {
    container.innerHTML = '<div class="custom-habits-empty">No custom habits yet. Add one below.</div>';
    return;
  }

  habits.forEach((habit, i) => {
    const row = document.createElement('div');
    row.className = 'custom-habit-row';
    row.innerHTML = `
      <span class="habit-text">${escapeHtml(habit.text)}</span>
      <button class="habit-delete" data-idx="${i}" title="Delete" aria-label="Delete habit">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;
    row.querySelector('.habit-delete').addEventListener('click', () => {
      if (confirm(`Remove "${habit.text}" from your daily habits? (Existing check-ins will remain in your history.)`)) {
        habits.splice(i, 1);
        saveState();
        renderCustomHabits();
        if (currentView === 'day-view') renderEssentials();
        renderDayView();
      }
    });
    container.appendChild(row);
  });
}

// --- TOP NAV ---
function initTopNav() {
  document.querySelectorAll('.tnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view === 'day-view') {
        navigateToDay(getTodayDay());
      } else {
        switchView(view);
        if (view === 'progress-view') renderProgress();
      }
    });
  });
}

// --- INIT ---
function init() {
  logZoomAccess();
  initDayNav();
  renderDayView();
  initShoppingView();
  initRecipesView();
  initFoodGuide();
  renderProgress();
  initExportReset();
  initTopNav();
  initSettings();
}

document.addEventListener('DOMContentLoaded', init);
