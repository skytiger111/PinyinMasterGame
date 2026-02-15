// ============================================
// 拼音大師 — 得分 & 排行榜管理
// ============================================

export interface LeaderboardEntry {
    name: string;
    score: number;
    difficulty: string;
    correct: number;
    total: number;
    maxCombo: number;
    date: string;
}

const STORAGE_KEY = 'pinyin-master-leaderboard';
const MAX_ENTRIES = 20;

/** 讀取排行榜 */
export function getLeaderboard(): LeaderboardEntry[] {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

/** 新增一筆紀錄 */
export function addScore(entry: LeaderboardEntry): void {
    const board = getLeaderboard();
    board.push(entry);
    board.sort((a, b) => b.score - a.score);
    if (board.length > MAX_ENTRIES) board.length = MAX_ENTRIES;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
}

/** 依難度篩選 */
export function getLeaderboardByDifficulty(difficulty: string): LeaderboardEntry[] {
    if (difficulty === 'all') return getLeaderboard();
    return getLeaderboard().filter(e => e.difficulty === difficulty);
}

/** 清除排行榜 */
export function clearLeaderboard(): void {
    localStorage.removeItem(STORAGE_KEY);
}

/** 格式化日期 */
export function formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

/** 難度顯示名稱 */
export function getDifficultyLabel(diff: string): string {
    const map: Record<string, string> = { easy: '簡單', medium: '中等', hard: '高級' };
    return map[diff] || diff;
}

/** 難度 badge class */
export function getDifficultyBadgeClass(diff: string): string {
    const map: Record<string, string> = { easy: 'badge--easy', medium: 'badge--medium', hard: 'badge--hard' };
    return map[diff] || '';
}
