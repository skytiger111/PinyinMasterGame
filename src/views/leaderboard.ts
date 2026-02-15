// ============================================
// 拼音大師 — 排行榜頁面
// ============================================

import {
    getLeaderboard,
    clearLeaderboard,
    formatDate,
    getDifficultyBadgeClass,
    type LeaderboardEntry
} from '../engine/score-manager';

let filterDifficulty = '全部';

export function renderLeaderboard(container: HTMLElement): void {
    render(container);
}

function render(container: HTMLElement): void {
    const allEntries = getLeaderboard();
    const filtered = filterDifficulty === '全部'
        ? allEntries
        : allEntries.filter(e => e.difficulty === filterDifficulty);

    container.innerHTML = `
    <div class="page-header">
      <h1 class="page-header__title">🏆 排行榜</h1>
      <p class="page-header__subtitle">挑戰更高分數，登上榜首！</p>
    </div>

    <div class="category-tabs" style="margin-bottom:24px">
      ${['全部', '簡單', '中等', '高級'].map(d => `
        <button class="category-tab ${d === filterDifficulty ? 'category-tab--active' : ''}" data-filter="${d}">${d}</button>
      `).join('')}
    </div>

    ${filtered.length === 0 ? `
      <div class="card" style="text-align:center;padding:48px 24px">
        <p style="font-size:2rem;margin-bottom:12px">🏅</p>
        <p style="color:var(--color-text-secondary)">還沒有任何紀錄</p>
        <p style="color:var(--color-text-muted);font-size:0.875rem">完成「拆解挑戰」後，成績會出現在這裡</p>
      </div>
    ` : `
      <div class="stagger" style="display:flex;flex-direction:column;gap:8px">
        ${filtered.map((entry, idx) => renderEntry(entry, idx + 1)).join('')}
      </div>
    `}

    ${allEntries.length > 0 ? `
      <div style="text-align:center;margin-top:24px">
        <button class="btn btn--ghost btn--sm" id="clear-board" style="color:var(--color-wrong)">清除所有紀錄 🗑️</button>
      </div>
    ` : ''}
  `;

    // 篩選
    container.querySelectorAll<HTMLElement>('[data-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            filterDifficulty = btn.dataset.filter!;
            render(container);
        });
    });

    // 清除
    container.querySelector('#clear-board')?.addEventListener('click', () => {
        if (confirm('確定要清除所有排行紀錄嗎？')) {
            clearLeaderboard();
            render(container);
        }
    });
}

function renderEntry(entry: LeaderboardEntry, rank: number): string {
    const rankClass = rank <= 3 ? `leaderboard-item__rank--${rank}` : 'leaderboard-item__rank--other';
    const badgeClass = getDifficultyBadgeClass(
        entry.difficulty === '簡單' ? 'easy' : entry.difficulty === '中等' ? 'medium' : 'hard'
    );

    return `
    <div class="leaderboard-item">
      <div class="leaderboard-item__rank ${rankClass}">${rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : rank}</div>
      <div class="leaderboard-item__info">
        <div class="leaderboard-item__name">${entry.name}</div>
        <div class="leaderboard-item__meta">
          <span class="badge ${badgeClass}">${entry.difficulty}</span>
          　${entry.correct}/${entry.total} 正確　最高 ${entry.maxCombo}x 連擊
          　${formatDate(entry.date)}
        </div>
      </div>
      <div class="leaderboard-item__score">${entry.score}</div>
    </div>
  `;
}
