// ============================================
// 拼音大師 — 語音模組（Web Speech API）
// ============================================

let chineseVoice: SpeechSynthesisVoice | null = null;
let voicesLoaded = false;

/** 初始化語音 */
export function initSpeech(): Promise<void> {
    return new Promise((resolve) => {
        if (voicesLoaded) {
            resolve();
            return;
        }

        const loadVoices = () => {
            const voices = speechSynthesis.getVoices();
            // 優先中文語音
            chineseVoice =
                voices.find(v => v.lang === 'zh-CN') ||
                voices.find(v => v.lang.startsWith('zh')) ||
                voices.find(v => v.lang === 'cmn-Hans-CN') ||
                null;
            voicesLoaded = true;
            resolve();
        };

        if (speechSynthesis.getVoices().length > 0) {
            loadVoices();
        } else {
            speechSynthesis.onvoiceschanged = loadVoices;
            // fallback timeout
            setTimeout(loadVoices, 1000);
        }
    });
}

/** 朗讀中文文字 */
export function speakChinese(text: string, rate: number = 0.8): void {
    if (!('speechSynthesis' in window)) return;

    // 取消正在朗讀的
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (chineseVoice) {
        utterance.voice = chineseVoice;
    }

    speechSynthesis.speak(utterance);
}

/** 朗讀單個漢字（較慢）*/
export function speakChar(char: string): void {
    speakChinese(char, 0.6);
}

/** 朗讀拼音音節 */
export function speakPinyin(char: string): void {
    // 用漢字來發音，因為 TTS 對漢字聲調更準確
    speakChinese(char, 0.5);
}

/** 檢查是否支援語音 */
export function isSpeechSupported(): boolean {
    return 'speechSynthesis' in window;
}
