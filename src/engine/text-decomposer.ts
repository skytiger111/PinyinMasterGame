// ============================================
// 拼音大師 — 文字拆解模組
// ============================================

import { pinyin } from 'pinyin-pro';

export interface DecomposedChar {
    char: string;
    pinyin: string;
    initial: string;
    final: string;
    tone: number;
    toneLabel: string;
    isHanzi: boolean;
}

const TONE_LABELS = ['', '第一聲', '第二聲', '第三聲', '第四聲', '輕聲'];

/** 拆解整段文字 */
export function decomposeText(text: string): DecomposedChar[] {
    const chars = text.split('');
    const result: DecomposedChar[] = [];

    for (const char of chars) {
        if (/\s/.test(char)) continue;
        const isHanzi = /[\u4e00-\u9fff\u3400-\u4dbf]/.test(char);

        if (!isHanzi) {
            result.push({ char, pinyin: char, initial: '-', final: '-', tone: 0, toneLabel: '-', isHanzi: false });
            continue;
        }

        const py = pinyin(char, { toneType: 'symbol', type: 'array' })[0] || '';
        const pyInitial = pinyin(char, { pattern: 'initial', type: 'array' })[0] || '';
        const pyFinal = pinyin(char, { pattern: 'final', type: 'array' })[0] || '';
        const pyNum = pinyin(char, { toneType: 'num', type: 'array' })[0] || '';
        const pyTone = parseInt(pyNum.replace(/[^\d]/g, '') || '5') || 5;

        result.push({
            char, pinyin: py,
            initial: pyInitial || '(零聲母)',
            final: pyFinal || '-',
            tone: pyTone,
            toneLabel: TONE_LABELS[pyTone] || '輕聲',
            isHanzi: true,
        });
    }
    return result;
}
