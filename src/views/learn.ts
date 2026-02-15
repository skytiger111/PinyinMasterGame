// ============================================
// 拼音大師 — 拼音學堂
// ============================================

import { INITIALS, FINALS, TONES, type InitialInfo, type FinalInfo } from '../pinyin-db/pinyin-data';
import { speakChar } from '../engine/speech';

type Tab = 'initials' | 'finals' | 'tones';

let currentTab: Tab = 'initials';
let currentCategory: string = '全部';
let detailOverlay: HTMLElement | null = null;

export function renderLearn(container: HTMLElement): void {
    container.innerHTML = `
    <div class="page-header">
      <h1 class="page-header__title">📖 拼音學堂</h1>
      <p class="page-header__subtitle">點擊卡片學習發音，系統掌握所有拼音</p>
    </div>

    <div class="learn-tabs category-tabs" id="learn-tabs">
      <button class="category-tab category-tab--active" data-tab="initials">聲母（21個）</button>
      <button class="category-tab" data-tab="finals">韻母（36個）</button>
      <button class="category-tab" data-tab="tones">聲調（5個）</button>
    </div>

    <div class="learn-categories category-tabs" id="learn-categories"></div>
    <div class="pinyin-grid" id="pinyin-grid"></div>
  `;

    // Tab 切換
    container.querySelectorAll<HTMLElement>('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            currentTab = btn.dataset.tab as Tab;
            currentCategory = '全部';
            container.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('category-tab--active'));
            btn.classList.add('category-tab--active');
            renderCategories(container);
            renderGrid(container);
        });
    });

    renderCategories(container);
    renderGrid(container);
}

function renderCategories(container: HTMLElement): void {
    const catContainer = container.querySelector('#learn-categories')!;

    if (currentTab === 'tones') {
        catContainer.innerHTML = '';
        return;
    }

    const items = currentTab === 'initials' ? INITIALS : FINALS;
    const cats = ['全部', ...new Set(items.map(i => i.category))];

    catContainer.innerHTML = cats.map(c =>
        `<button class="category-tab ${c === currentCategory ? 'category-tab--active' : ''}" data-category="${c}">${c}</button>`
    ).join('');

    catContainer.querySelectorAll<HTMLElement>('[data-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategory = btn.dataset.category!;
            catContainer.querySelectorAll('.category-tab').forEach(b => b.classList.remove('category-tab--active'));
            btn.classList.add('category-tab--active');
            renderGrid(container);
        });
    });
}

function renderGrid(container: HTMLElement): void {
    const grid = container.querySelector('#pinyin-grid')!;

    if (currentTab === 'tones') {
        grid.innerHTML = `<div class="tone-cards stagger">${TONES.map(t => `
      <div class="card card--interactive tone-card" style="border-left: 3px solid ${t.color}">
        <div class="tone-card__header">
          <span class="tone-card__mark" style="color:${t.color};font-size:2rem;font-weight:800">${t.mark || '·'}</span>
          <span class="tone-card__name" style="font-weight:700">${t.name}</span>
        </div>
        <p class="tone-card__desc" style="color:var(--color-text-secondary);margin-top:8px">${t.description}</p>
      </div>
    `).join('')}</div>`;
        grid.querySelector('.tone-cards')!.setAttribute('style', 'display:flex;flex-direction:column;gap:12px');
        return;
    }

    const items: (InitialInfo | FinalInfo)[] = currentTab === 'initials' ? INITIALS : FINALS;
    const filtered = currentCategory === '全部' ? items : items.filter(i => i.category === currentCategory);
    const typeClass = currentTab === 'initials' ? 'pinyin-card--initial' : 'pinyin-card--final';

    grid.innerHTML = `<div class="pinyin-grid-inner stagger">${filtered.map((item, idx) => `
    <div class="pinyin-card ${typeClass}" data-idx="${idx}" data-pinyin="${item.pinyin}">
      <span class="pinyin-card__pinyin">${item.pinyin}</span>
      <span class="pinyin-card__label">${item.category}</span>
    </div>
  `).join('')}</div>`;

    grid.querySelector('.pinyin-grid-inner')!.setAttribute('style',
        'display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:12px'
    );

    // 點擊事件
    grid.querySelectorAll<HTMLElement>('.pinyin-card').forEach(card => {
        card.addEventListener('click', () => {
            const py = card.dataset.pinyin!;
            const item = filtered.find(i => i.pinyin === py);
            if (item) showDetail(item);
        });
    });
}

function showDetail(item: InitialInfo | FinalInfo): void {
    // 發音（用第一個範例字）
    if (item.examples.length > 0) {
        speakChar(item.examples[0].char);
    }

    detailOverlay?.remove();
    detailOverlay = document.createElement('div');
    detailOverlay.className = 'overlay';
    detailOverlay.innerHTML = `
    <div class="detail-panel">
      <div class="detail-panel__pinyin">${item.pinyin}</div>
      <div class="detail-panel__type">
        <span class="badge badge--easy">${item.category}</span>
      </div>
      <p style="text-align:center;color:var(--color-text-secondary);margin-bottom:16px">${item.description}</p>
      <h3 style="font-size:0.875rem;color:var(--color-text-muted);margin-bottom:8px;text-align:center">範例字</h3>
      <div class="detail-panel__examples">
        ${item.examples.map(ex => `
          <div class="detail-panel__example example-char" data-char="${ex.char}" style="cursor:pointer;text-align:center">
            <div style="font-size:1.5rem">${ex.char}</div>
            <div style="font-size:0.75rem;color:var(--color-text-accent)">${ex.pinyin}</div>
            <div style="font-size:0.6rem;color:var(--color-text-muted);margin-top:2px">🔊 點擊聽發音</div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn--outline btn--block" style="margin-top:20px" id="close-detail">關閉</button>
    </div>
  `;

    document.body.appendChild(detailOverlay);

    // 範例字發音
    detailOverlay.querySelectorAll<HTMLElement>('.example-char').forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            speakChar(el.dataset.char!);
        });
    });

    detailOverlay.querySelector('#close-detail')!.addEventListener('click', () => {
        detailOverlay?.remove();
        detailOverlay = null;
    });

    detailOverlay.addEventListener('click', (e) => {
        if (e.target === detailOverlay) {
            detailOverlay?.remove();
            detailOverlay = null;
        }
    });
}
