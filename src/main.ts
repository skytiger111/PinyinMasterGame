// ============================================
// 拼音大師 — 主入口
// ============================================

import './theme/base.css';
import './theme/components.css';
import './theme/responsive.css';
import './theme/home.css';
import './theme/effects.css'; // 新增特效樣式

import { registerRoute, initRouter, navigateTo, type Route } from './engine/router';
import { initSpeech } from './engine/speech';
import { renderHome } from './views/home';
import { renderLearn } from './views/learn';
import { renderChallenge } from './views/challenge';
import { renderDecompose } from './views/decompose';
import { renderLeaderboard } from './views/leaderboard';

// 建立 App 框架
function createApp(): void {
  const app = document.querySelector<HTMLElement>('#app')!;

  app.innerHTML = `
    <nav class="navbar">
      <div class="navbar__logo" id="nav-logo">
        <span class="navbar__logo-icon">🀄</span>
        <span class="navbar__logo-text">拼音大師</span>
      </div>
      <div class="navbar__nav">
        <button class="navbar__link" data-route="home">首頁</button>
        <button class="navbar__link" data-route="learn">學堂</button>
        <button class="navbar__link" data-route="challenge">挑戰</button>
        <button class="navbar__link" data-route="decompose">拆解</button>
        <button class="navbar__link" data-route="leaderboard">排行</button>
      </div>
    </nav>
    <main id="page-content" class="container"></main>
    <footer class="footer">
      Developed with ❤️ by Skytiger & <strong>Google Deepmind Antigravity Team</strong>
    </footer>
  `;

  // 導覽列點擊
  app.querySelectorAll<HTMLElement>('[data-route]').forEach(el => {
    el.addEventListener('click', () => {
      navigateTo(el.dataset.route as Route);
    });
  });

  app.querySelector('#nav-logo')!.addEventListener('click', () => {
    navigateTo('home');
  });

  // 註冊路由
  registerRoute('home', renderHome);
  registerRoute('learn', renderLearn);
  registerRoute('challenge', renderChallenge);
  registerRoute('decompose', renderDecompose);
  registerRoute('leaderboard', renderLeaderboard);

  // 初始化
  initRouter(app);
}

// 啟動
async function bootstrap(): Promise<void> {
  createApp();
  await initSpeech();
}

bootstrap();
