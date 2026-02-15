// ============================================
// 拼音大師 — 首頁
// ============================================

import { navigateTo } from '../engine/router';

export function renderHome(container: HTMLElement): void {
    container.innerHTML = `
    <div class="home">
      <div class="home__hero">
        <h1 class="home__title">
          <span class="home__title-icon">🀄</span>
          <span class="home__title-text">拼音大師</span>
        </h1>
        <p class="home__subtitle">輕鬆掌握漢語拼音・聲母韻母一次學會</p>
      </div>

      <div class="mode-cards-grid stagger" id="mode-cards">
        <div class="mode-card mode-card--learn" data-route="learn">
          <span class="mode-card__icon">📖</span>
          <h2 class="mode-card__title">拼音學堂</h2>
          <p class="mode-card__desc">系統學習 21 個聲母、36 個韻母<br>點擊即可聽發音、看範例</p>
        </div>

        <div class="mode-card mode-card--challenge" data-route="challenge">
          <span class="mode-card__icon">🎮</span>
          <h2 class="mode-card__title">拆解挑戰</h2>
          <p class="mode-card__desc">看漢字選拼音，三種難度<br>連續答對 combo 加分！</p>
        </div>

        <div class="mode-card mode-card--decompose" data-route="decompose">
          <span class="mode-card__icon">🔍</span>
          <h2 class="mode-card__title">文字拆解器</h2>
          <p class="mode-card__desc">輸入任意中文，即時拆解<br>聲母 / 韻母 / 聲調一目了然</p>
        </div>
      </div>

      <div class="home__stats stagger">
        <div class="home__stat-card card">
          <span class="home__stat-icon">🏆</span>
          <span class="home__stat-label">排行榜</span>
        </div>
      </div>
    </div>
  `;

    // 綁定點擊
    container.querySelectorAll('[data-route]').forEach(el => {
        el.addEventListener('click', () => {
            const route = el.getAttribute('data-route');
            if (route) navigateTo(route as any);
        });
    });

    // 排行榜卡片
    container.querySelector('.home__stat-card')?.addEventListener('click', () => {
        navigateTo('leaderboard');
    });
}
