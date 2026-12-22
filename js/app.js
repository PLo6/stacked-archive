/**
 * Stacked Stack — Interactive Portfolio Application
 * Zero external runtime dependencies, pure ES module.
 * Includes silky damped scroll-following parallax across full-viewport
 * geometric layers (Ref 1 + Ref 5).
 */

import { CATEGORIES, DEFAULT_PROJECTS } from './projects.js';
import {
  createBacksideBleedSVG,
  createBarcodeSVG,
  createFullCanvasIsometricSVG,
  createFullViewportMotifsBackSVG,
  createFullViewportMotifsFrontSVG,
  createRegistrationTargetSVG,
  createWireframeGlobeSVG,
} from './graphics.js';

const STORAGE_DRAFTS_KEY = 'stackedstack_draft_entries_v1';
const STORAGE_THEME_KEY = 'stackedstack_theme_v2';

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
 * Procedural Graphics Mounting
 * -------------------------------------------------------------------------- */
function mountProceduralGraphics() {
  const brandMark = document.getElementById('mastheadBrandMark');
  if (brandMark) brandMark.innerHTML = createRegistrationTargetSVG(19);

  const mastheadBarcode = document.getElementById('mastheadBarcode');
  if (mastheadBarcode) {
    mastheadBarcode.innerHTML = createBarcodeSVG('STACKED-STACK-2026', { width: 84, height: 16, bars: 26 });
  }

  const isoLayer = document.getElementById('floatingIsoLayer');
  if (isoLayer) isoLayer.innerHTML = createFullCanvasIsometricSVG();

  const geoBack = document.getElementById('floatingGeoBack');
  if (geoBack) geoBack.innerHTML = createFullViewportMotifsBackSVG();

  const geoFront = document.getElementById('floatingGeoFront');
  if (geoFront) geoFront.innerHTML = createFullViewportMotifsFrontSVG();

  const backsideLayer = document.getElementById('backsideBleedLayer');
  if (backsideLayer) backsideLayer.innerHTML = createBacksideBleedSVG();

  const catalogGlobe = document.getElementById('catalogGlobe');
  if (catalogGlobe) catalogGlobe.innerHTML = createWireframeGlobeSVG(24);

  const catalogTarget = document.getElementById('catalogTarget');
  if (catalogTarget) catalogTarget.innerHTML = createRegistrationTargetSVG(22);

  const catalogBarcode = document.getElementById('catalogBarcode');
  if (catalogBarcode) {
    catalogBarcode.innerHTML = createBarcodeSVG('CATALOG-STK-001-006', { width: 144, height: 24, bars: 42 });
  }
}

/* --------------------------------------------------------------------------
 * Theme Toggle (Default: COBALT continuous sheet / Alternate: PAPER sheet)
 * -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const isPaper = theme === 'paper';
  document.body.dataset.theme = isPaper ? 'paper' : 'cobalt';
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = isPaper ? 'COBALT' : 'PAPER';
    btn.setAttribute('aria-pressed', String(isPaper));
  }
  try {
    localStorage.setItem(STORAGE_THEME_KEY, isPaper ? 'paper' : 'cobalt');
  } catch {
    /* ignore storage errors */
  }
}

function initTheme() {
  let saved = 'cobalt';
  try {
    saved = localStorage.getItem(STORAGE_THEME_KEY) || 'cobalt';
  } catch {
    saved = 'cobalt';
  }
  applyTheme(saved);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.body.dataset.theme === 'paper' ? 'cobalt' : 'paper';
      applyTheme(next);
    });
  }
}

/* --------------------------------------------------------------------------
 * Silky Scroll-Following Multi-Plane Parallax (with velocity lag & settle)
 * -------------------------------------------------------------------------- */
function initScrollFollowMotifs() {
  const isoLayer = document.getElementById('floatingIsoLayer');
  const geoBack = document.getElementById('floatingGeoBack');
  const geoFront = document.getElementById('floatingGeoFront');
  if (!isoLayer || !geoBack || !geoFront) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let smoothY = window.scrollY || 0;
  let smoothVel = 0;
  let lastRawY = smoothY;
  let targetPx = 0;
  let targetPy = 0;
  let smoothPx = 0;
  let smoothPy = 0;
  let rafId = null;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function applyTransforms() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = clamp(smoothY / maxScroll, 0, 1);
    const wave = Math.sin(p * Math.PI);
    const velLag = clamp(smoothVel, -48, 48);

    const isoY = -p * 36 + velLag * 0.14;
    const isoX = wave * 8 + smoothPx * 3;
    isoLayer.style.transform = `translate3d(${isoX.toFixed(2)}px, ${isoY.toFixed(2)}px, 0)`;

    const backY = -p * 52 + velLag * 0.24;
    const backX = wave * 16 + smoothPx * 6;
    geoBack.style.transform = `translate3d(${backX.toFixed(2)}px, ${backY.toFixed(2)}px, 0)`;

    const frontY = -p * 74 + velLag * 0.34;
    const frontX = -wave * 18 + smoothPx * 10;
    geoFront.style.transform = `translate3d(${frontX.toFixed(2)}px, ${(frontY + smoothPy * 7).toFixed(2)}px, 0)`;
  }

  function step() {
    const rawY = window.scrollY || 0;
    const instVel = rawY - lastRawY;
    lastRawY = rawY;

    smoothY += (rawY - smoothY) * 0.075;
    smoothVel += (instVel - smoothVel) * 0.14;
    smoothPx += (targetPx - smoothPx) * 0.08;
    smoothPy += (targetPy - smoothPy) * 0.08;

    applyTransforms();

    const unsettled =
      Math.abs(rawY - smoothY) > 0.08 ||
      Math.abs(smoothVel) > 0.08 ||
      Math.abs(targetPx - smoothPx) > 0.01 ||
      Math.abs(targetPy - smoothPy) > 0.01;

    if (unsettled) {
      rafId = requestAnimationFrame(step);
    } else {
      smoothY = rawY;
      smoothVel = 0;
      applyTransforms();
      rafId = null;
    }
  }

  function wake() {
    if (rafId === null) {
      rafId = requestAnimationFrame(step);
    }
  }

  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake, { passive: true });
  window.addEventListener('pointermove', (e) => {
    if (window.innerWidth < 820) return;
    targetPx = (e.clientX / window.innerWidth) - 0.5;
    targetPy = (e.clientY / window.innerHeight) - 0.5;
    wake();
  }, { passive: true });

  applyTransforms();
}

/* --------------------------------------------------------------------------
 * Catalog Counter, Tabs, Miniature Slivers & 3-Column Grid
 * -------------------------------------------------------------------------- */
function updateFilterCounter() {
  const filtered = getFilteredProjects();
  const counterEl = document.getElementById('filterCounter');
  if (!counterEl) return;

  if (filtered.length === 0) {
    counterEl.innerHTML = `00 <span class="filter-counter__muted">/ 00</span>`;
    return;
  }

  let activePos = 1;
  if (state.hoveredId) {
    const idx = filtered.findIndex((p) => p.id === state.hoveredId);
    if (idx >= 0) activePos = idx + 1;
  }

  counterEl.innerHTML = `${padIndex(activePos)} <span class="filter-counter__muted">/ ${padIndex(filtered.length)}</span>`;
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
 * Project Dossier Modal (White Archival Paper Specimen)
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
  initScrollFollowMotifs();
  renderCatalog();
  initDossierEvents();
  initComposerEvents();
  initKeyboardAndHash();
});
