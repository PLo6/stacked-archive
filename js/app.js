/**
 * Stacked Stack — Interactive Portfolio Application
 * Zero external runtime dependencies, pure ES module.
 * Features:
 *   - Category filtering (ALL / PRODUCT / FURNITURE / SYSTEM)
 *   - Bidirectional hover link between Ref 6 miniature slivers & 3-column grid
 *   - Live tabular counter (e.g., 01 / 06)
 *   - Project Dossier modal with Ref 3 spec ticket, barcode, keyboard nav, hash deep links
 *   - Paper / Blueprint full-cobalt theme toggle (persisted in localStorage)
 *   - Subtle pointer parallax on Hero scattered layers (respects reduced motion)
 *   - Built-in "+ ADD WORK" live entry composer with drag-drop upload & snippet copy
 */

import { CATEGORIES, DEFAULT_PROJECTS } from './projects.js';
import {
  createBacksideBleedSVG,
  createBarcodeSVG,
  createHeroIsometricSVG,
  createHeroScatteredGraphicsSVG,
  createInterludeMotifSVG,
  createRegistrationTargetSVG,
  createWireframeGlobeSVG,
} from './graphics.js';

const STORAGE_DRAFTS_KEY = 'stackedstack_draft_entries_v1';
const STORAGE_THEME_KEY = 'stackedstack_theme_v1';

const state = {
  category: 'ALL',
  hoveredId: null,
  activeDossierId: null,
  drafts: loadDrafts(),
  uploadedDataUrl: '',
};

/* --------------------------------------------------------------------------
 * Storage Helpers
 * -------------------------------------------------------------------------- */
function loadDrafts() {
  try {
    const raw = localStorage.getItem(STORAGE_DRAFTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDrafts(list) {
  state.drafts = list;
  try {
    localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function getAllProjects() {
  return [...DEFAULT_PROJECTS, ...state.drafts];
}

function getFilteredProjects() {
  const all = getAllProjects();
  if (state.category === 'ALL') return all;
  return all.filter((item) => item.category === state.category);
}

function padIndex(n) {
  return String(n).padStart(2, '0');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --------------------------------------------------------------------------
 * Initial Static Graphics Injection
 * -------------------------------------------------------------------------- */
function mountProceduralGraphics() {
  const brandMark = document.getElementById('mastheadBrandMark');
  if (brandMark) brandMark.innerHTML = createRegistrationTargetSVG(20);

  const mastheadBarcode = document.getElementById('mastheadBarcode');
  if (mastheadBarcode) {
    mastheadBarcode.innerHTML = createBarcodeSVG('STACKED-STACK-2026', { width: 88, height: 18, bars: 28 });
  }

  const heroGraphics = document.getElementById('heroGraphicsLayer');
  if (heroGraphics) heroGraphics.innerHTML = createHeroScatteredGraphicsSVG();

  const heroIso = document.getElementById('heroIsoLayer');
  if (heroIso) heroIso.innerHTML = createHeroIsometricSVG();

  const backsideLayer = document.getElementById('backsideBleedLayer');
  if (backsideLayer) backsideLayer.innerHTML = createBacksideBleedSVG();

  const interlude = document.getElementById('interludeSvgWrap');
  if (interlude) interlude.innerHTML = createInterludeMotifSVG();

  const catalogGlobe = document.getElementById('catalogGlobe');
  if (catalogGlobe) catalogGlobe.innerHTML = createWireframeGlobeSVG(26);

  const catalogTarget = document.getElementById('catalogTarget');
  if (catalogTarget) catalogTarget.innerHTML = createRegistrationTargetSVG(24);

  const catalogBarcode = document.getElementById('catalogBarcode');
  if (catalogBarcode) {
    catalogBarcode.innerHTML = createBarcodeSVG('CATALOG-STK-001-006', { width: 148, height: 26, bars: 44 });
  }

  const heroStripBarcode = document.getElementById('heroStripBarcode');
  if (heroStripBarcode) {
    heroStripBarcode.innerHTML = createBarcodeSVG('STK-INDEX-2026', { width: 112, height: 20, bars: 34 });
  }
}

/* --------------------------------------------------------------------------
 * Theme Toggle (PAPER / BLUEPRINT)
 * -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const isBlueprint = theme === 'blueprint';
  document.body.dataset.theme = isBlueprint ? 'blueprint' : 'paper';
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = isBlueprint ? 'PAPER MODE' : 'BLUEPRINT';
    btn.setAttribute('aria-pressed', String(isBlueprint));
  }
  try {
    localStorage.setItem(STORAGE_THEME_KEY, isBlueprint ? 'blueprint' : 'paper');
  } catch {
    /* ignore storage errors */
  }
}

function initTheme() {
  let saved = 'paper';
  try {
    saved = localStorage.getItem(STORAGE_THEME_KEY) || 'paper';
  } catch {
    saved = 'paper';
  }
  applyTheme(saved);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.body.dataset.theme === 'blueprint' ? 'paper' : 'blueprint';
      applyTheme(next);
    });
  }
}

/* --------------------------------------------------------------------------
 * Hero Subtle Pointer Parallax (Desktop + Reduced Motion Aware)
 * -------------------------------------------------------------------------- */
function initHeroParallax() {
  const hero = document.getElementById('heroSection');
  const scatter = document.getElementById('heroScatterLayer');
  const iso = document.getElementById('heroIsoLayer');
  if (!hero || !scatter || !iso) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  hero.addEventListener('pointermove', (e) => {
    if (window.innerWidth < 768) return;
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    scatter.style.transform = `translate3d(${(nx * -14).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0)`;
    iso.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
  });

  hero.addEventListener('pointerleave', () => {
    scatter.style.transform = '';
    iso.style.transform = '';
  });
}

/* --------------------------------------------------------------------------
 * Render Counter, Category Tabs, Miniature Slivers, and 3-Col Grid
 * -------------------------------------------------------------------------- */
function updateFilterCounter() {
  const filtered = getFilteredProjects();
  const counterEl = document.getElementById('filterCounter');
  if (!counterEl) return;

  if (filtered.length === 0) {
    counterEl.innerHTML = `<span class="filter-counter__accent">00</span> / 00`;
    return;
  }

  let activePos = 1;
  if (state.hoveredId) {
    const idx = filtered.findIndex((p) => p.id === state.hoveredId);
    if (idx >= 0) activePos = idx + 1;
  }

  counterEl.innerHTML = `<span class="filter-counter__accent">${padIndex(activePos)}</span> / ${padIndex(filtered.length)}`;
}

function renderCategoryTabs() {
  const wrap = document.getElementById('categoryTabs');
  if (!wrap) return;
  const all = getAllProjects();

  wrap.innerHTML = CATEGORIES.map((cat) => {
    const count = cat === 'ALL' ? all.length : all.filter((p) => p.category === cat).length;
    const isActive = state.category === cat;
    return `<button type="button" class="cat-tab${isActive ? ' is-active' : ''}" data-category="${escapeHtml(cat)}" aria-pressed="${isActive}">
      <span>${escapeHtml(cat)}</span>
      <span class="cat-tab__count">${padIndex(count)}</span>
    </button>`;
  }).join('');

  wrap.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category || 'ALL';
      state.hoveredId = null;
      renderCatalog();
    });
  });
}

function renderSlivers() {
  const strip = document.getElementById('sliverStrip');
  if (!strip) return;
  const all = getAllProjects();

  strip.innerHTML = all.map((proj) => {
    const inFilter = state.category === 'ALL' || proj.category === state.category;
    const isLinked = state.hoveredId === proj.id;
    return `<button
      type="button"
      class="sliver-btn${isLinked ? ' is-active' : ''}"
      data-id="${escapeHtml(proj.id)}"
      aria-label="Open ${escapeHtml(proj.id)} ${escapeHtml(proj.title)}"
      title="${escapeHtml(proj.id)} ${escapeHtml(proj.title)} — ${escapeHtml(proj.category)}"
      style="${inFilter ? '' : 'opacity:0.35'}"
    >
      <img src="${escapeHtml(proj.image)}" alt="" loading="lazy" />
      <span class="sliver-btn__idx">${escapeHtml(proj.id)}</span>
    </button>`;
  }).join('');

  strip.querySelectorAll('.sliver-btn').forEach((btn) => {
    const id = btn.dataset.id;
    btn.addEventListener('pointerenter', () => setHoveredProject(id));
    btn.addEventListener('pointerleave', () => setHoveredProject(null));
    btn.addEventListener('focus', () => setHoveredProject(id));
    btn.addEventListener('blur', () => setHoveredProject(null));
    btn.addEventListener('click', () => openDossier(id));
  });
}

function renderGrid() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  const filtered = getFilteredProjects();

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="catalog-empty">NO ENTRIES IN ${escapeHtml(state.category)}. USE "+ ADD WORK" TO APPEND ONE.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((proj) => {
    const isDraft = Boolean(proj.isDraft);
    return `<article
      class="work-card"
      data-id="${escapeHtml(proj.id)}"
      role="button"
      tabindex="0"
      aria-label="Inspect ${escapeHtml(proj.id)} ${escapeHtml(proj.title)}, ${escapeHtml(proj.tagline)}"
    >
      <div class="work-card__media">
        <div class="work-card__overlay-top">
          <span>${escapeHtml(proj.refCode || `STK-${proj.id}`)}</span>
          ${isDraft ? '<span class="work-card__draft-badge">DRAFT</span>' : `<span>${escapeHtml(proj.year)}</span>`}
        </div>
        <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.alt || proj.title)}" loading="lazy" />
        <span class="work-card__tick work-card__tick--tl" aria-hidden="true"></span>
        <span class="work-card__tick work-card__tick--tr" aria-hidden="true"></span>
        <span class="work-card__tick work-card__tick--bl" aria-hidden="true"></span>
        <span class="work-card__tick work-card__tick--br" aria-hidden="true"></span>
        <span class="work-card__cta" aria-hidden="true">OPEN DOSSIER ↗</span>
      </div>
      <div class="work-card__meta">
        <div class="work-card__title-group">
          <h3 class="work-card__title">${escapeHtml(proj.title)}</h3>
          <p class="work-card__tagline">${escapeHtml(proj.tagline)}</p>
        </div>
        <div class="work-card__code-group">
          <div class="work-card__index">${escapeHtml(proj.id)}</div>
          <div class="work-card__cat">${escapeHtml(proj.category)}</div>
        </div>
      </div>
    </article>`;
  }).join('');

  grid.querySelectorAll('.work-card').forEach((card) => {
    const id = card.dataset.id;
    card.addEventListener('pointerenter', () => setHoveredProject(id));
    card.addEventListener('pointerleave', () => setHoveredProject(null));
    card.addEventListener('click', () => openDossier(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDossier(id);
      }
    });
  });
}

function setHoveredProject(id) {
  state.hoveredId = id;
  document.querySelectorAll('.sliver-btn').forEach((btn) => {
    btn.classList.toggle('is-active', Boolean(id && btn.dataset.id === id));
  });
  document.querySelectorAll('.work-card').forEach((card) => {
    const match = Boolean(id && card.dataset.id === id);
    card.classList.toggle('is-linked', match);
    card.classList.toggle('is-dimmed', Boolean(id && !match));
  });
  updateFilterCounter();
}

function renderCatalog() {
  renderCategoryTabs();
  renderSlivers();
  renderGrid();
  updateFilterCounter();
}

/* --------------------------------------------------------------------------
 * Project Dossier Modal (Ref 3 Spec Ticket + Ref 2 Editorial Essay)
 * -------------------------------------------------------------------------- */
function openDossier(id, syncHash = true) {
  const all = getAllProjects();
  const proj = all.find((p) => p.id === id);
  if (!proj) return;

  state.activeDossierId = id;
  const modal = document.getElementById('dossierModal');
  const body = document.getElementById('dossierBody');
  const refLabel = document.getElementById('dossierHeadRef');
  const catLabel = document.getElementById('dossierHeadCat');
  if (!modal || !body) return;

  if (refLabel) refLabel.textContent = `REF ${proj.refCode || `STK-${proj.id}`}`;
  if (catLabel) catLabel.textContent = proj.category;

  const paragraphs = (Array.isArray(proj.essay) && proj.essay.length > 0 ? proj.essay : [proj.summary || ''])
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  body.innerHTML = `
    <div class="dossier-grid">
      <div>
        <div class="dossier-media">
          <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.alt || proj.title)}" />
        </div>
        <div class="dossier-media__caption">
          <span>FIG. ${escapeHtml(proj.id)} — ${escapeHtml(proj.title)}</span>
          <span>${escapeHtml(proj.year)} / ${escapeHtml(proj.status || 'ARCHIVED')}</span>
        </div>
      </div>

      <div class="dossier-info">
        <div class="dossier-title-block">
          <div class="dossier-index-line">
            <span class="spec-stamp spec-stamp--cobalt">${escapeHtml(proj.id)}</span>
            <span class="spec-stamp">${escapeHtml(proj.category)}</span>
            ${proj.isDraft ? '<span class="spec-stamp spec-stamp--outline-cobalt">LOCAL DRAFT</span>' : ''}
          </div>
          <h2 class="dossier-title" id="dossierTitle">${escapeHtml(proj.title)}</h2>
          <p class="dossier-tagline">${escapeHtml(proj.tagline)}</p>
        </div>

        <div class="spec-ticket" aria-label="Technical specifications">
          <div class="spec-ticket__head">
            <span>SPECIFICATION // ${escapeHtml(proj.refCode || `STK-${proj.id}`)}</span>
            <span>LOT ${escapeHtml(proj.lot || '96099')}</span>
          </div>
          <div class="spec-ticket__body">
            <div class="spec-ticket__rows">
              <div class="spec-row">
                <span class="spec-row__key">Category</span>
                <span class="spec-row__val">${escapeHtml(proj.category)}</span>
              </div>
              <div class="spec-row">
                <span class="spec-row__key">Materials</span>
                <span class="spec-row__val">${escapeHtml(proj.materials || 'To be specified')}</span>
              </div>
              <div class="spec-row">
                <span class="spec-row__key">Dimensions</span>
                <span class="spec-row__val">${escapeHtml(proj.dimensions || 'Variable / Prototype')}</span>
              </div>
              <div class="spec-row">
                <span class="spec-row__key">Role</span>
                <span class="spec-row__val">${escapeHtml(proj.role || 'Design & Direction')}</span>
              </div>
              <div class="spec-row">
                <span class="spec-row__key">Status</span>
                <span class="spec-row__val">[${escapeHtml(proj.status || 'ARCHIVED')}]</span>
              </div>
            </div>
            <div class="spec-ticket__rail" aria-hidden="true">
              <span class="spec-vertical-year">${escapeHtml(proj.year)}</span>
              ${createRegistrationTargetSVG(18)}
            </div>
          </div>
          <div class="spec-ticket__foot">
            <span class="spec-barcode">${createBarcodeSVG(`${proj.id}-${proj.title}`, { width: 144, height: 22, bars: 40 })}</span>
            <span class="spec-hatch spec-hatch--sm spec-hatch--cobalt" aria-hidden="true"></span>
          </div>
        </div>

        <div class="dossier-essay">${paragraphs}</div>

        ${proj.isDraft ? `
          <div class="dossier-draft-actions">
            <button type="button" class="btn-danger-ghost" id="deleteDraftBtn" data-id="${escapeHtml(proj.id)}">
              REMOVE DRAFT
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  const delBtn = document.getElementById('deleteDraftBtn');
  if (delBtn) {
    delBtn.addEventListener('click', () => {
      const next = state.drafts.filter((d) => d.id !== proj.id);
      saveDrafts(next);
      closeDossier();
      renderCatalog();
    });
  }

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  if (syncHash) {
    history.replaceState(null, '', `#work/${encodeURIComponent(proj.id)}`);
  }
}

function closeDossier() {
  const modal = document.getElementById('dossierModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  state.activeDossierId = null;
  if (window.location.hash.startsWith('#work/')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

function navigateDossier(delta) {
  const all = getAllProjects();
  if (!all.length || !state.activeDossierId) return;
  const idx = all.findIndex((p) => p.id === state.activeDossierId);
  const nextIdx = (idx + delta + all.length) % all.length;
  openDossier(all[nextIdx].id);
}

function initDossierEvents() {
  const modal = document.getElementById('dossierModal');
  const closeBtn = document.getElementById('dossierCloseBtn');
  const prevBtn = document.getElementById('dossierPrevBtn');
  const nextBtn = document.getElementById('dossierNextBtn');

  closeBtn?.addEventListener('click', closeDossier);
  prevBtn?.addEventListener('click', () => navigateDossier(-1));
  nextBtn?.addEventListener('click', () => navigateDossier(1));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeDossier();
  });
}

/* --------------------------------------------------------------------------
 * + ADD WORK Live Entry Composer Modal
 * -------------------------------------------------------------------------- */
function getNextIndexCode() {
  const all = getAllProjects();
  const maxNum = all.reduce((acc, p) => {
    const n = parseInt(p.id, 10);
    return Number.isFinite(n) && n > acc ? n : acc;
  }, 0);
  return String(maxNum + 1).padStart(3, '0');
}

function resizeImageToDataUrl(file, maxSize = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#EFEFEF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Read failed'));
    reader.readAsDataURL(file);
  });
}

function buildEntryFromForm() {
  const id = (document.getElementById('compId')?.value || getNextIndexCode()).trim();
  const title = (document.getElementById('compTitle')?.value || '').trim();
  const category = (document.getElementById('compCategory')?.value || 'PRODUCT').trim().toUpperCase();
  const tagline = (document.getElementById('compTagline')?.value || '').trim();
  const year = (document.getElementById('compYear')?.value || '2026').trim();
  const materials = (document.getElementById('compMaterials')?.value || '').trim();
  const dimensions = (document.getElementById('compDimensions')?.value || '').trim();
  const descRaw = (document.getElementById('compDescription')?.value || '').trim();
  const essay = descRaw ? descRaw.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean) : [];
  const slug = (title || 'new-work').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'new-work';

  return {
    id,
    refCode: `STK-${id}`,
    lot: String(96080 + state.drafts.length),
    title,
    category,
    tagline,
    year,
    status: 'DRAFT',
    materials: materials || 'Specified on final sheet',
    dimensions: dimensions || 'TBD',
    role: 'Independent Design',
    image: state.uploadedDataUrl || './assets/projects/gridspec.png',
    slug,
    alt: `${id} ${title} ${tagline}`.trim(),
    summary: essay[0] || tagline,
    essay: essay.length ? essay : [tagline || 'New archived work.'],
    isDraft: true,
  };
}

function openComposer() {
  const modal = document.getElementById('composerModal');
  if (!modal) return;
  const idInput = document.getElementById('compId');
  if (idInput) idInput.value = getNextIndexCode();
  const status = document.getElementById('composerStatus');
  if (status) status.textContent = '';

  const resetBtn = document.getElementById('resetDraftsBtn');
  if (resetBtn) {
    resetBtn.style.display = state.drafts.length > 0 ? 'inline-flex' : 'none';
  }

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeComposer() {
  const modal = document.getElementById('composerModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function initComposerEvents() {
  const openBtn = document.getElementById('openComposerBtn');
  const openBtnHero = document.getElementById('openComposerHeroBtn');
  const closeBtn = document.getElementById('composerCloseBtn');
  const modal = document.getElementById('composerModal');
  const form = document.getElementById('composerForm');
  const dropzone = document.getElementById('composerDropzone');
  const fileInput = document.getElementById('compFileInput');
  const previewWrap = document.getElementById('composerPreviewWrap');
  const previewImg = document.getElementById('composerPreviewImg');
  const copyBtn = document.getElementById('copySnippetBtn');
  const resetBtn = document.getElementById('resetDraftsBtn');
  const statusEl = document.getElementById('composerStatus');

  openBtn?.addEventListener('click', openComposer);
  openBtnHero?.addEventListener('click', openComposer);
  closeBtn?.addEventListener('click', closeComposer);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeComposer();
  });

  const handleImageFile = async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      if (statusEl) statusEl.textContent = 'Please select an image file (PNG, JPG, WebP).';
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      state.uploadedDataUrl = dataUrl;
      if (previewImg) previewImg.src = dataUrl;
      previewWrap?.classList.add('has-image');
      if (statusEl) statusEl.textContent = `Loaded: ${file.name}`;
    } catch {
      if (statusEl) statusEl.textContent = 'Could not process image file.';
    }
  };

  fileInput?.addEventListener('change', () => {
    if (fileInput.files?.[0]) handleImageFile(fileInput.files[0]);
  });

  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    const file = e.dataTransfer?.files?.[0];
    if (file) handleImageFile(file);
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = buildEntryFromForm();
    if (!entry.title) {
      if (statusEl) statusEl.textContent = 'Project title is required.';
      return;
    }
    const nextList = [...state.drafts, { ...entry, slug: undefined }];
    const ok = saveDrafts(nextList);
    if (!ok) {
      if (statusEl) statusEl.textContent = 'Storage quota full — try a smaller image or remove old drafts.';
      return;
    }
    state.uploadedDataUrl = '';
    form.reset();
    previewWrap?.classList.remove('has-image');
    state.category = 'ALL';
    renderCatalog();
    closeComposer();
    document.getElementById('catalogSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  copyBtn?.addEventListener('click', async () => {
    const entry = buildEntryFromForm();
    const snippetObj = {
      id: entry.id,
      refCode: entry.refCode,
      lot: entry.lot,
      title: entry.title || 'New Project',
      category: entry.category,
      tagline: entry.tagline || 'Short tagline',
      year: entry.year,
      status: 'PROTOTYPE',
      materials: entry.materials,
      dimensions: entry.dimensions,
      role: entry.role,
      image: `./assets/projects/${entry.slug}.png`,
      alt: entry.alt || entry.title || 'New project image',
      summary: entry.summary,
      essay: entry.essay,
    };
    const snippet = `${JSON.stringify(snippetObj, null, 2)},`;
    try {
      await navigator.clipboard.writeText(snippet);
      if (statusEl) statusEl.textContent = 'Copied projects.js entry snippet to clipboard.';
    } catch {
      if (statusEl) statusEl.textContent = 'Clipboard blocked — open console to copy.';
      console.info('Stacked Stack projects.js snippet:\n', snippet);
    }
  });

  resetBtn?.addEventListener('click', () => {
    saveDrafts([]);
    renderCatalog();
    resetBtn.style.display = 'none';
    if (statusEl) statusEl.textContent = 'All local drafts cleared.';
  });
}

/* --------------------------------------------------------------------------
 * Global Keyboard Shortcuts & Hash Deep-Link Routing
 * -------------------------------------------------------------------------- */
function initKeyboardAndHash() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.activeDossierId) closeDossier();
      else closeComposer();
    } else if (state.activeDossierId && e.key === 'ArrowRight') {
      navigateDossier(1);
    } else if (state.activeDossierId && e.key === 'ArrowLeft') {
      navigateDossier(-1);
    }
  });

  const handleHash = () => {
    const h = window.location.hash;
    if (h.startsWith('#work/')) {
      const id = decodeURIComponent(h.replace('#work/', ''));
      if (id) openDossier(id, false);
    }
  };
  handleHash();
  window.addEventListener('hashchange', handleHash);
}

/* --------------------------------------------------------------------------
 * Boot
 * -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  mountProceduralGraphics();
  initTheme();
  initHeroParallax();
  renderCatalog();
  initDossierEvents();
  initComposerEvents();
  initKeyboardAndHash();
});
