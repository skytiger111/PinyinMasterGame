// ============================================
// 拼音大師 — 拆解挑戰（遊戲模式）
// ============================================

import { GameEngine, type Difficulty } from '../engine/game-engine';
import { addScore, getDifficultyLabel } from '../engine/score-manager';
import { speakChar } from '../engine/speech';
import { navigateTo } from '../engine/router';

const engine = new GameEngine();
let gameContainer: HTMLElement;

// 簡單的音效播放器
function playSound(type: 'correct' | 'wrong' | 'click') {
    const audio = new Audio(`/audio/${type}.wav`);
    audio.volume = 0.5;
    audio.play().catch(() => {}); // 忽略錯誤 (例如檔案不存在)
}

export function renderChallenge(container: HTMLElement): void {
    gameContainer = container;
    showDifficultySelect();
}

function showDifficultySelect(): void {
    gameContainer.innerHTML = `
    <div class="page-header">
      <h1 class="page-header__title">🎮 拆解挑戰</h1>
      <p class="page-header__subtitle">看漢字，選出正確的拼音拆解！</p>
    </div>

    <div class="difficulty-selector" id="diff-select">
      <div class="difficulty-btn difficulty-btn--active" data-diff="easy">
        <span class="difficulty-btn__title">🌱 簡單</span>
        <span class="difficulty-btn__desc">選聲母・15秒・常用字</span>
      </div>
      <div class="difficulty-btn" data-diff="medium">
        <span class="difficulty-btn__title">⭐ 中等</span>
        <span class="difficulty-btn__desc">選聲母+韻母・10秒</span>
      </div>
      <div class="difficulty-btn" data-diff="hard">
        <span class="difficulty-btn__title">🔥 高級</span>
        <span class="difficulty-btn__desc">聲母+韻母+聲調・6秒</span>
      </div>
    </div>

    <div style="text-align:center;margin-top:32px">
      <button class="btn btn--primary btn--lg" id="start-game">開始挑戰 🚀</button>
    </div>
  `;

    let selectedDiff: Difficulty = 'easy';

    gameContainer.querySelectorAll<HTMLElement>('[data-diff]').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedDiff = btn.dataset.diff as Difficulty;
            gameContainer.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('difficulty-btn--active'));
            btn.classList.add('difficulty-btn--active');
        });
    });

    gameContainer.querySelector('#start-game')!.addEventListener('click', () => {
        startGame(selectedDiff);
    });
}

function startGame(difficulty: Difficulty): void {
    engine.startGame(difficulty);

    engine.setOnTick(() => updateTimer());
    engine.setOnTimeUp(() => handleTimeUp());

    renderQuestion();
}

function renderQuestion(): void {
    const q = engine.state.currentQuestion;
    if (!q) return;

    const s = engine.state;
    const timePercent = (s.timeRemaining / s.timeLimit) * 100;
    const timeClass = timePercent > 50 ? '' : timePercent > 25 ? 'warning' : 'danger';

    gameContainer.innerHTML = `
    <div class="game-ui animate-fade-in">
      <!-- 計分板 -->
      <div class="scoreboard">
        <div class="scoreboard__item">
          <span class="scoreboard__value scoreboard__value--score" id="score-val">${s.score}</span>
          <span class="scoreboard__label">分數</span>
        </div>
        <div class="scoreboard__item">
          <span class="scoreboard__value scoreboard__value--combo" id="combo-val">${s.combo > 0 ? `${s.combo}x` : '-'}</span>
          <span class="scoreboard__label">連擊</span>
        </div>
        <div class="scoreboard__item">
          <span class="scoreboard__value">${s.questionIndex}/${s.totalQuestions}</span>
          <span class="scoreboard__label">進度</span>
        </div>
      </div>

      <!-- 計時條 -->
      <div class="progress-bar" style="margin-top:16px">
        <div class="progress-bar__fill progress-bar__fill--time ${timeClass}" id="timer-bar" style="width:${timePercent}%"></div>
      </div>

      <!-- 題目 -->
      <div class="question-display">
        <div class="question-display__char" id="q-char">${q.char.char}</div>
        <div class="question-display__pinyin">${q.char.pinyin}</div>
        <button class="btn btn--ghost btn--sm" id="speak-btn" style="margin-top:8px">🔊 聽發音</button>
      </div>

      <!-- 選項區 -->
      <div id="options-area"></div>

      <!-- 提交 -->
      <div style="text-align:center;margin-top:24px">
        <button class="btn btn--primary btn--lg" id="submit-btn" disabled>確認答案 ✓</button>
      </div>

      <!-- 回饋區 -->
      <div id="feedback-area"></div>
    </div>
  `;

    // 發音按鈕
    gameContainer.querySelector('#speak-btn')!.addEventListener('click', () => speakChar(q.char.char));

    // 自動發音
    speakChar(q.char.char);

    renderOptions();
    bindSubmit();
}

function renderOptions(): void {
    const q = engine.state.currentQuestion!;
    const area = gameContainer.querySelector('#options-area')!;
    let html = '';

    if (q.askInitial) {
        html += `
      <div style="margin-bottom:16px">
        <h3 style="font-size:0.875rem;color:var(--color-initial);margin-bottom:8px">🟣 選擇聲母</h3>
        <div class="options-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px" data-type="initial">
          ${q.initialOptions.map(o => `
            <button class="option-btn" data-value="${o}">${o || '(零聲母)'}</button>
          `).join('')}
        </div>
      </div>
    `;
    }

    if (q.askFinal) {
        html += `
      <div style="margin-bottom:16px">
        <h3 style="font-size:0.875rem;color:var(--color-final);margin-bottom:8px">🔵 選擇韻母</h3>
        <div class="options-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px" data-type="final">
          ${q.finalOptions.map(o => `
            <button class="option-btn" data-value="${o}">${o}</button>
          `).join('')}
        </div>
      </div>
    `;
    }

    if (q.askTone) {
        html += `
      <div style="margin-bottom:16px">
        <h3 style="font-size:0.875rem;color:var(--color-tone);margin-bottom:8px">🟠 選擇聲調</h3>
        <div class="options-grid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px" data-type="tone">
          ${q.toneOptions.map(o => `
            <button class="option-btn" data-value="${o}">第${o}聲${o === 5 ? '(輕)' : ''}</button>
          `).join('')}
        </div>
      </div>
    `;
    }

    area.innerHTML = html;

    // 選項交互
    area.querySelectorAll<HTMLElement>('.options-grid').forEach(grid => {
        const type = grid.dataset.type!;
        grid.querySelectorAll<HTMLElement>('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                grid.querySelectorAll('.option-btn').forEach(b => b.classList.remove('pinyin-card--selected'));
                btn.classList.add('pinyin-card--selected');
                btn.style.background = 'rgba(167,139,250,0.15)';
                btn.style.borderColor = 'rgba(167,139,250,0.5)';

                // 重置同組其他按鈕
                grid.querySelectorAll<HTMLElement>('.option-btn').forEach(b => {
                    if (b !== btn) {
                        b.style.background = '';
                        b.style.borderColor = '';
                    }
                });

                const val = btn.dataset.value!;
                if (type === 'initial') engine.state.currentQuestion!.selectedInitial = val;
                else if (type === 'final') engine.state.currentQuestion!.selectedFinal = val;
                else if (type === 'tone') engine.state.currentQuestion!.selectedTone = parseInt(val);

                // 啟用提交按鈕
                const submitBtn = gameContainer.querySelector('#submit-btn') as HTMLButtonElement;
                if (engine.isAnswerComplete()) submitBtn.disabled = false;
            });
        });
    });
}

function bindSubmit(): void {
    gameContainer.querySelector('#submit-btn')!.addEventListener('click', () => {
        const result = engine.submitAnswer();
        showFeedback(result.correct, result.score);
    });
}

function showFeedback(correct: boolean, score: number): void {
    const q = engine.state.currentQuestion!;
    const charEl = gameContainer.querySelector('#q-char')!;
    
    // 播放音效與動畫
    if (correct) {
        playSound('correct');
        charEl.classList.add('bounce');
    } else {
        playSound('wrong');
        charEl.classList.add('shake');
    }

    // 禁用所有選項
    gameContainer.querySelectorAll<HTMLElement>('.option-btn').forEach(b => b.classList.add('option-btn--disabled'));

    // 標記正確/錯誤
    gameContainer.querySelectorAll<HTMLElement>('.options-grid').forEach(grid => {
        const type = grid.dataset.type!;
        grid.querySelectorAll<HTMLElement>('.option-btn').forEach(btn => {
            const val = btn.dataset.value!;
            let correctVal: string;
            if (type === 'initial') correctVal = q.char.initial;
            else if (type === 'final') correctVal = q.char.final;
            else correctVal = q.char.tone.toString();

            if (val === correctVal) btn.classList.add('option-btn--correct');
            else if (btn.classList.contains('pinyin-card--selected')) btn.classList.add('option-btn--wrong');
        });
    });

    // 更新分數顯示
    const scoreEl = gameContainer.querySelector('#score-val');
    if (scoreEl) scoreEl.textContent = engine.state.score.toString();
    const comboEl = gameContainer.querySelector('#combo-val');
    if (comboEl) comboEl.textContent = engine.state.combo > 0 ? `${engine.state.combo}x` : '-';

    const feedback = gameContainer.querySelector('#feedback-area')!;
    feedback.innerHTML = `
    <div class="card animate-slide-up" style="text-align:center;margin-top:20px;border-color:${correct ? 'var(--color-correct)' : 'var(--color-wrong)'}">
      <p style="font-size:1.25rem;font-weight:700;color:${correct ? 'var(--color-correct)' : 'var(--color-wrong)'}">${correct ? '✅ 正確！' : '❌ 答錯了'}</p>
      ${correct ? `<p style="color:var(--color-text-secondary)">+${score} 分</p>` : `
        <p style="color:var(--color-text-secondary);margin-top:4px">
          正確答案：${q.char.initial || '(零聲母)'} + ${q.char.final}　第${q.char.tone}聲
        </p>
      `}
      <button class="btn ${engine.hasNextQuestion() ? 'btn--primary' : 'btn--accent'}" style="margin-top:12px" id="next-btn">
        ${engine.hasNextQuestion() ? '下一題 →' : '查看成績 🏆'}
      </button>
    </div>
  `;

    feedback.querySelector('#next-btn')!.addEventListener('click', () => {
        if (engine.hasNextQuestion()) {
            engine.nextQuestion();
            renderQuestion();
        } else {
            engine.endGame();
            showResult();
        }
    });

    // 隱藏提交按鈕
    const submitBtn = gameContainer.querySelector('#submit-btn') as HTMLElement;
    if (submitBtn) submitBtn.style.display = 'none';
}

function handleTimeUp(): void {
    // 強制提交（未完成的答案）
    const result = engine.submitAnswer();
    showFeedback(result.correct, result.score);
}

function updateTimer(): void {
    const bar = gameContainer.querySelector('#timer-bar') as HTMLElement;
    if (!bar) return;
    const percent = (engine.state.timeRemaining / engine.state.timeLimit) * 100;
    bar.style.width = `${percent}%`;
    bar.classList.remove('warning', 'danger');
    if (percent <= 25) bar.classList.add('danger');
    else if (percent <= 50) bar.classList.add('warning');
}

function showResult(): void {
    const s = engine.state;
    const grade = engine.getGrade();
    const acc = engine.getAccuracy();

    gameContainer.innerHTML = `
    <div class="result-screen animate-scale-in">
      <div class="result-screen__emoji">${grade.emoji}</div>
      <h2 class="result-screen__title">${grade.title}</h2>
      <div class="result-screen__score">${s.score}</div>

      <div class="result-screen__stats">
        <div class="result-screen__stat">
          <span class="result-screen__stat-value" style="color:var(--color-correct)">${s.correct}</span>
          <span class="result-screen__stat-label">答對</span>
        </div>
        <div class="result-screen__stat">
          <span class="result-screen__stat-value" style="color:var(--color-wrong)">${s.wrong}</span>
          <span class="result-screen__stat-label">答錯</span>
        </div>
        <div class="result-screen__stat">
          <span class="result-screen__stat-value">${acc}%</span>
          <span class="result-screen__stat-label">正確率</span>
        </div>
        <div class="result-screen__stat">
          <span class="result-screen__stat-value" style="color:var(--color-correct)">${s.maxCombo}x</span>
          <span class="result-screen__stat-label">最高連擊</span>
        </div>
      </div>

      <!-- 儲存成績 -->
      <div class="card" style="margin-bottom:24px">
        <label style="font-size:0.875rem;color:var(--color-text-secondary);display:block;margin-bottom:8px">輸入暱稱，儲存到排行榜</label>
        <div style="display:flex;gap:8px">
          <input class="input-field" id="name-input" placeholder="你的暱稱" maxlength="12" value="玩家" />
          <button class="btn btn--primary" id="save-btn">儲存 💾</button>
        </div>
      </div>

      <div style="display:flex;gap:12px;justify-content:center">
        <button class="btn btn--outline" id="retry-btn">再玩一次 🔄</button>
        <button class="btn btn--ghost" id="home-btn">回首頁 🏠</button>
      </div>
    </div>
  `;

    // 儲存
    gameContainer.querySelector('#save-btn')!.addEventListener('click', () => {
        const name = (gameContainer.querySelector('#name-input') as HTMLInputElement).value.trim() || '玩家';
        addScore({
            name,
            score: s.score,
            difficulty: getDifficultyLabel(s.difficulty),
            correct: s.correct,
            total: s.total,
            maxCombo: s.maxCombo,
            date: new Date().toISOString(),
        });
        const saveBtn = gameContainer.querySelector('#save-btn') as HTMLButtonElement;
        saveBtn.textContent = '已儲存 ✅';
        saveBtn.disabled = true;
    });

    gameContainer.querySelector('#retry-btn')!.addEventListener('click', showDifficultySelect);
    gameContainer.querySelector('#home-btn')!.addEventListener('click', () => navigateTo('home'));
}
