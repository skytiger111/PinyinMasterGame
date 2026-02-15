// ============================================
// 拼音大師 — 文字拆解器
// ============================================

import { decomposeText, type DecomposedChar } from '../engine/text-decomposer';
import { speakChar } from '../engine/speech';

export function renderDecompose(container: HTMLElement): void {
    container.innerHTML = `
    <div class="page-header">
      <h1 class="page-header__title">🔍 文字拆解器</h1>
      <p class="page-header__subtitle">輸入任意中文文字，即時拆解拼音組成</p>
    </div>

    <div class="card" style="margin-bottom:24px">
      <textarea class="input-field" id="decompose-input" rows="3"
        placeholder="在這裡輸入中文，例如：你好世界" style="resize:vertical;min-height:80px"></textarea>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn btn--primary btn--block" id="decompose-btn">開始拆解 ⚡</button>
        <button class="btn btn--outline" id="clear-btn">清除</button>
      </div>
    </div>

    <div id="decompose-result"></div>
  `;

    const input = container.querySelector('#decompose-input') as HTMLTextAreaElement;
    const resultArea = container.querySelector('#decompose-result')!;

    container.querySelector('#decompose-btn')!.addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) return;
        const results = decomposeText(text);
        renderResults(resultArea as HTMLElement, results);
    });

    container.querySelector('#clear-btn')!.addEventListener('click', () => {
        input.value = '';
        resultArea.innerHTML = '';
        input.focus();
    });

    // Enter 也可觸發
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;
            const results = decomposeText(text);
            renderResults(resultArea as HTMLElement, results);
        }
    });
}

function renderResults(container: HTMLElement, results: DecomposedChar[]): void {
    const hanziOnly = results.filter(r => r.isHanzi);

    if (hanziOnly.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--color-text-muted)">未偵測到中文字</p>';
        return;
    }

    // 視覺化色塊
    const blocks = hanziOnly.map(r => `
    <div class="decompose-block card card--interactive" data-char="${r.char}" style="text-align:center;padding:16px 12px;min-width:90px">
      <div style="font-size:2rem;margin-bottom:8px;cursor:pointer" class="speak-char" data-char="${r.char}">${r.char}</div>
      <div style="font-size:1rem;color:var(--color-text-accent);margin-bottom:8px;font-weight:600">${r.pinyin}</div>
      <div style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap">
        <span style="background:rgba(167,139,250,0.15);color:var(--color-initial);padding:2px 8px;border-radius:6px;font-size:0.75rem;font-weight:600">${r.initial}</span>
        <span style="background:rgba(56,189,248,0.15);color:var(--color-final);padding:2px 8px;border-radius:6px;font-size:0.75rem;font-weight:600">${r.final}</span>
        <span style="background:rgba(251,146,60,0.15);color:var(--color-tone);padding:2px 8px;border-radius:6px;font-size:0.75rem;font-weight:600">${r.toneLabel}</span>
      </div>
      <div style="font-size:0.6rem;color:var(--color-text-muted);margin-top:6px">🔊 點擊聽發音</div>
    </div>
  `).join('');

    // 詳細表格
    const tableRows = hanziOnly.map(r => `
    <tr>
      <td class="td-char">${r.char}</td>
      <td style="color:var(--color-text-accent);font-weight:600">${r.pinyin}</td>
      <td class="td-initial">${r.initial}</td>
      <td class="td-final">${r.final}</td>
      <td class="td-tone">${r.toneLabel}</td>
    </tr>
  `).join('');

    container.innerHTML = `
    <div style="margin-bottom:24px">
      <h3 style="font-size:0.875rem;color:var(--color-text-muted);margin-bottom:12px">📊 拆解結果（共 ${hanziOnly.length} 字）</h3>
      <div style="display:flex;flex-wrap:wrap;gap:12px" class="stagger">${blocks}</div>
    </div>

    <div class="card" style="overflow-x:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h3 style="font-size:0.875rem;color:var(--color-text-muted)">📋 詳細表格</h3>
        <button class="btn btn--ghost btn--sm" id="copy-result">複製結果 📋</button>
      </div>
      <table class="decompose-table">
        <thead>
          <tr>
            <th>漢字</th><th>拼音</th><th>聲母</th><th>韻母</th><th>聲調</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>

    <div style="text-align:center;margin-top:16px">
      <button class="btn btn--ghost btn--sm" id="speak-all">🔊 朗讀全部</button>
    </div>
  `;

    // 發音交互
    container.querySelectorAll<HTMLElement>('.speak-char').forEach(el => {
        el.addEventListener('click', () => speakChar(el.dataset.char!));
    });

    container.querySelectorAll<HTMLElement>('.decompose-block').forEach(el => {
        el.addEventListener('click', () => speakChar(el.dataset.char!));
    });

    // 朗讀全部
    container.querySelector('#speak-all')?.addEventListener('click', () => {
        const text = hanziOnly.map(r => r.char).join('');
        import('../engine/speech').then(m => m.speakChinese(text));
    });

    // 複製結果
    container.querySelector('#copy-result')?.addEventListener('click', () => {
        const lines = hanziOnly.map(r => `${r.char}\t${r.pinyin}\t${r.initial}\t${r.final}\t${r.toneLabel}`);
        const header = '漢字\t拼音\t聲母\t韻母\t聲調';
        navigator.clipboard.writeText([header, ...lines].join('\n')).then(() => {
            const btn = container.querySelector('#copy-result')!;
            btn.textContent = '已複製 ✅';
            setTimeout(() => btn.textContent = '複製結果 📋', 2000);
        });
    });
}
