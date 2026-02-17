// ============================================
// 拼音大師 — 遊戲引擎
// ============================================

import { type CharEntry, getCharsByDifficulty, INITIALS, FINALS, TONES } from '../pinyin-db/pinyin-data';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameState {
    difficulty: Difficulty;
    score: number;
    combo: number;
    maxCombo: number;
    correct: number;
    wrong: number;
    total: number;
    currentQuestion: Question | null;
    questionIndex: number;
    totalQuestions: number;
    timeLimit: number;
    timeRemaining: number;
    isActive: boolean;
    isPaused: boolean;
}

export interface Question {
    char: CharEntry;
    // 本題需要回答什麼
    askInitial: boolean;
    askFinal: boolean;
    askTone: boolean;
    // 選項
    initialOptions: string[];
    finalOptions: string[];
    toneOptions: number[];
    // 玩家選擇
    selectedInitial: string | null;
    selectedFinal: string | null;
    selectedTone: number | null;
}

const QUESTIONS_PER_GAME = 15;

const DIFFICULTY_CONFIG = {
    easy: { askInitial: true, askFinal: false, askTone: false, timeLimit: 15, baseScore: 100 },
    medium: { askInitial: true, askFinal: true, askTone: false, timeLimit: 10, baseScore: 200 },
    hard: { askInitial: true, askFinal: true, askTone: true, timeLimit: 6, baseScore: 350 },
};

/** 洗牌 */
function shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/** 從陣列中隨機取 n 個（含必含項）*/
function pickRandomOptions<T>(pool: T[], correct: T, count: number): T[] {
    const filtered = pool.filter(x => x !== correct);
    const selected = shuffle(filtered).slice(0, count - 1);
    selected.push(correct);
    return shuffle(selected);
}

export class GameEngine {
    state: GameState;
    private questions: CharEntry[] = [];
    private timerInterval: number | null = null;
    private onTick: (() => void) | null = null;
    private onTimeUp: (() => void) | null = null;

    constructor() {
        this.state = this.createInitialState('easy');
    }

    private createInitialState(difficulty: Difficulty): GameState {
        return {
            difficulty,
            score: 0,
            combo: 0,
            maxCombo: 0,
            correct: 0,
            wrong: 0,
            total: 0,
            currentQuestion: null,
            questionIndex: 0,
            totalQuestions: QUESTIONS_PER_GAME,
            timeLimit: DIFFICULTY_CONFIG[difficulty].timeLimit,
            timeRemaining: DIFFICULTY_CONFIG[difficulty].timeLimit,
            isActive: false,
            isPaused: false,
        };
    }

    /** 開始新遊戲 */
    startGame(difficulty: Difficulty): void {
        this.state = this.createInitialState(difficulty);
        const pool = getCharsByDifficulty(difficulty);
        this.questions = shuffle(pool).slice(0, QUESTIONS_PER_GAME);
        this.state.isActive = true;
        this.nextQuestion();
    }

    /** 下一題 */
    nextQuestion(): Question | null {
        if (this.state.questionIndex >= this.questions.length) {
            this.endGame();
            return null;
        }

        const char = this.questions[this.state.questionIndex];
        const config = DIFFICULTY_CONFIG[this.state.difficulty];

        const allInitials = ['', ...INITIALS.map(i => i.pinyin)];
        const allFinals = FINALS.map(f => f.pinyin);
        const allTones = TONES.map(t => t.number);

        const question: Question = {
            char,
            askInitial: config.askInitial,
            askFinal: config.askFinal,
            askTone: config.askTone,
            initialOptions: pickRandomOptions(allInitials, char.initial, 6),
            finalOptions: pickRandomOptions(allFinals, char.final, 6),
            toneOptions: pickRandomOptions(allTones, char.tone, 5),
            selectedInitial: null,
            selectedFinal: null,
            selectedTone: null,
        };

        this.state.currentQuestion = question;
        this.state.questionIndex++;

        // 動態難度：連擊越高，時間越短
        // 每 1 Combo 減少 0.5 秒，最多減少 5 秒，最低保留 4 秒
        const speedUp = Math.min(this.state.combo * 0.5, 5);
        this.state.timeRemaining = Math.max(4, config.timeLimit - speedUp);

        this.startTimer();
        return question;
    }

    /** 提交答案 */
    submitAnswer(): { correct: boolean; score: number } {
        this.stopTimer();
        const q = this.state.currentQuestion;
        if (!q) return { correct: false, score: 0 };

        let allCorrect = true;

        if (q.askInitial && q.selectedInitial !== q.char.initial) allCorrect = false;
        if (q.askFinal && q.selectedFinal !== q.char.final) allCorrect = false;
        if (q.askTone && q.selectedTone !== q.char.tone) allCorrect = false;

        let earned = 0;
        this.state.total++;

        if (allCorrect) {
            this.state.correct++;
            this.state.combo++;
            if (this.state.combo > this.state.maxCombo) this.state.maxCombo = this.state.combo;

            const base = DIFFICULTY_CONFIG[this.state.difficulty].baseScore;
            const comboMultiplier = 1 + (this.state.combo - 1) * 0.15;
            const timeBonus = Math.round((this.state.timeRemaining / this.state.timeLimit) * 50);
            earned = Math.round(base * comboMultiplier) + timeBonus;
            this.state.score += earned;
        } else {
            this.state.wrong++;
            this.state.combo = 0;
        }

        return { correct: allCorrect, score: earned };
    }

    /** 是否已回答完成 */
    isAnswerComplete(): boolean {
        const q = this.state.currentQuestion;
        if (!q) return false;
        if (q.askInitial && q.selectedInitial === null) return false;
        if (q.askFinal && q.selectedFinal === null) return false;
        if (q.askTone && q.selectedTone === null) return false;
        return true;
    }

    /** 是否還有下一題 */
    hasNextQuestion(): boolean {
        return this.state.questionIndex < this.questions.length;
    }

    /** 結束遊戲 */
    endGame(): void {
        this.stopTimer();
        this.state.isActive = false;
    }

    /** 計時器 */
    private startTimer(): void {
        this.stopTimer();
        this.timerInterval = window.setInterval(() => {
            if (this.state.isPaused) return;
            this.state.timeRemaining = Math.max(0, this.state.timeRemaining - 0.1);
            this.onTick?.();
            if (this.state.timeRemaining <= 0) {
                this.stopTimer();
                this.onTimeUp?.();
            }
        }, 100);
    }

    private stopTimer(): void {
        if (this.timerInterval !== null) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    setOnTick(fn: () => void): void {
        this.onTick = fn;
    }

    setOnTimeUp(fn: () => void): void {
        this.onTimeUp = fn;
    }

    /** 取得正確率 */
    getAccuracy(): number {
        return this.state.total === 0 ? 0 : Math.round((this.state.correct / this.state.total) * 100);
    }

    /** 取得結算等級 */
    getGrade(): { emoji: string; title: string } {
        const acc = this.getAccuracy();
        if (acc >= 95) return { emoji: '🏆', title: '拼音大師' };
        if (acc >= 80) return { emoji: '🌟', title: '拼音高手' };
        if (acc >= 60) return { emoji: '👍', title: '持續進步' };
        if (acc >= 40) return { emoji: '💪', title: '再接再厲' };
        return { emoji: '📚', title: '多多練習' };
    }
}
