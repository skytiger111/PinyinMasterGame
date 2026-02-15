// ============================================
// 拼音大師 — 拼音資料庫
// ============================================

/** 聲母分類 */
export interface InitialInfo {
    pinyin: string;
    category: string;
    description: string;
    examples: { char: string; pinyin: string }[];
}

/** 韻母分類 */
export interface FinalInfo {
    pinyin: string;
    category: string;
    description: string;
    examples: { char: string; pinyin: string }[];
}

/** 題庫漢字 */
export interface CharEntry {
    char: string;
    pinyin: string;       // 帶聲調拼音 e.g. "māo"
    pinyinNum: string;    // 數字聲調 e.g. "mao1"
    initial: string;      // 聲母 e.g. "m"
    final: string;        // 韻母 e.g. "ao"
    tone: number;         // 聲調 1-5
    difficulty: 'easy' | 'medium' | 'hard';
}

// === 聲母表（21個）===
export const INITIALS: InitialInfo[] = [
    // 雙唇音
    { pinyin: 'b', category: '雙唇音', description: '不送氣清塞音，類似英文的 b', examples: [{ char: '八', pinyin: 'bā' }, { char: '白', pinyin: 'bái' }, { char: '北', pinyin: 'běi' }] },
    { pinyin: 'p', category: '雙唇音', description: '送氣清塞音，類似英文的 p', examples: [{ char: '跑', pinyin: 'pǎo' }, { char: '朋', pinyin: 'péng' }, { char: '片', pinyin: 'piàn' }] },
    { pinyin: 'm', category: '雙唇音', description: '鼻音，同英文的 m', examples: [{ char: '媽', pinyin: 'mā' }, { char: '貓', pinyin: 'māo' }, { char: '門', pinyin: 'mén' }] },
    // 唇齒音
    { pinyin: 'f', category: '唇齒音', description: '清擦音，同英文的 f', examples: [{ char: '飛', pinyin: 'fēi' }, { char: '風', pinyin: 'fēng' }, { char: '法', pinyin: 'fǎ' }] },
    // 舌尖前音
    { pinyin: 'd', category: '舌尖音', description: '不送氣清塞音，類似英文的 d', examples: [{ char: '大', pinyin: 'dà' }, { char: '到', pinyin: 'dào' }, { char: '地', pinyin: 'dì' }] },
    { pinyin: 't', category: '舌尖音', description: '送氣清塞音，類似英文的 t', examples: [{ char: '天', pinyin: 'tiān' }, { char: '他', pinyin: 'tā' }, { char: '聽', pinyin: 'tīng' }] },
    { pinyin: 'n', category: '舌尖音', description: '鼻音，同英文的 n', examples: [{ char: '你', pinyin: 'nǐ' }, { char: '女', pinyin: 'nǚ' }, { char: '年', pinyin: 'nián' }] },
    { pinyin: 'l', category: '舌尖音', description: '邊音，同英文的 l', examples: [{ char: '來', pinyin: 'lái' }, { char: '老', pinyin: 'lǎo' }, { char: '六', pinyin: 'liù' }] },
    // 舌根音
    { pinyin: 'g', category: '舌根音', description: '不送氣清塞音，類似英文的 g', examples: [{ char: '高', pinyin: 'gāo' }, { char: '國', pinyin: 'guó' }, { char: '工', pinyin: 'gōng' }] },
    { pinyin: 'k', category: '舌根音', description: '送氣清塞音，類似英文的 k', examples: [{ char: '看', pinyin: 'kàn' }, { char: '可', pinyin: 'kě' }, { char: '開', pinyin: 'kāi' }] },
    { pinyin: 'h', category: '舌根音', description: '清擦音，比英文 h 更重', examples: [{ char: '好', pinyin: 'hǎo' }, { char: '花', pinyin: 'huā' }, { char: '紅', pinyin: 'hóng' }] },
    // 舌面音
    { pinyin: 'j', category: '舌面音', description: '不送氣清塞擦音', examples: [{ char: '家', pinyin: 'jiā' }, { char: '金', pinyin: 'jīn' }, { char: '九', pinyin: 'jiǔ' }] },
    { pinyin: 'q', category: '舌面音', description: '送氣清塞擦音', examples: [{ char: '去', pinyin: 'qù' }, { char: '前', pinyin: 'qián' }, { char: '七', pinyin: 'qī' }] },
    { pinyin: 'x', category: '舌面音', description: '清擦音', examples: [{ char: '小', pinyin: 'xiǎo' }, { char: '學', pinyin: 'xué' }, { char: '下', pinyin: 'xià' }] },
    // 翹舌音
    { pinyin: 'zh', category: '翹舌音', description: '不送氣清塞擦音，捲舌', examples: [{ char: '中', pinyin: 'zhōng' }, { char: '知', pinyin: 'zhī' }, { char: '住', pinyin: 'zhù' }] },
    { pinyin: 'ch', category: '翹舌音', description: '送氣清塞擦音，捲舌', examples: [{ char: '吃', pinyin: 'chī' }, { char: '出', pinyin: 'chū' }, { char: '車', pinyin: 'chē' }] },
    { pinyin: 'sh', category: '翹舌音', description: '清擦音，捲舌', examples: [{ char: '是', pinyin: 'shì' }, { char: '水', pinyin: 'shuǐ' }, { char: '書', pinyin: 'shū' }] },
    { pinyin: 'r', category: '翹舌音', description: '濁擦音，捲舌', examples: [{ char: '人', pinyin: 'rén' }, { char: '日', pinyin: 'rì' }, { char: '肉', pinyin: 'ròu' }] },
    // 平舌音
    { pinyin: 'z', category: '平舌音', description: '不送氣清塞擦音', examples: [{ char: '做', pinyin: 'zuò' }, { char: '字', pinyin: 'zì' }, { char: '走', pinyin: 'zǒu' }] },
    { pinyin: 'c', category: '平舌音', description: '送氣清塞擦音', examples: [{ char: '草', pinyin: 'cǎo' }, { char: '從', pinyin: 'cóng' }, { char: '次', pinyin: 'cì' }] },
    { pinyin: 's', category: '平舌音', description: '清擦音', examples: [{ char: '三', pinyin: 'sān' }, { char: '四', pinyin: 'sì' }, { char: '送', pinyin: 'sòng' }] },
];

// === 韻母表（36個）===
export const FINALS: FinalInfo[] = [
    // 單韻母
    { pinyin: 'a', category: '單韻母', description: '張大嘴巴，類似英文 father 的 a', examples: [{ char: '大', pinyin: 'dà' }, { char: '他', pinyin: 'tā' }] },
    { pinyin: 'o', category: '單韻母', description: '嘴唇圓形，類似英文 or', examples: [{ char: '波', pinyin: 'bō' }, { char: '多', pinyin: 'duō' }] },
    { pinyin: 'e', category: '單韻母', description: '嘴巴微張，類似英文 her', examples: [{ char: '鵝', pinyin: 'é' }, { char: '河', pinyin: 'hé' }] },
    { pinyin: 'i', category: '單韻母', description: '嘴巴扁平，類似英文 bee', examples: [{ char: '一', pinyin: 'yī' }, { char: '七', pinyin: 'qī' }] },
    { pinyin: 'u', category: '單韻母', description: '嘴唇圓突，類似英文 too', examples: [{ char: '五', pinyin: 'wǔ' }, { char: '書', pinyin: 'shū' }] },
    { pinyin: 'ü', category: '單韻母', description: '嘴唇圓但舌位高，像法語 u', examples: [{ char: '女', pinyin: 'nǚ' }, { char: '綠', pinyin: 'lǜ' }] },
    // 複韻母
    { pinyin: 'ai', category: '複韻母', description: 'a + i 滑動', examples: [{ char: '愛', pinyin: 'ài' }, { char: '白', pinyin: 'bái' }] },
    { pinyin: 'ei', category: '複韻母', description: 'e + i 滑動，類似 day', examples: [{ char: '北', pinyin: 'běi' }, { char: '飛', pinyin: 'fēi' }] },
    { pinyin: 'ao', category: '複韻母', description: 'a + o 滑動，類似 how', examples: [{ char: '好', pinyin: 'hǎo' }, { char: '跑', pinyin: 'pǎo' }] },
    { pinyin: 'ou', category: '複韻母', description: 'o + u 滑動，類似 go', examples: [{ char: '走', pinyin: 'zǒu' }, { char: '狗', pinyin: 'gǒu' }] },
    { pinyin: 'ia', category: '複韻母', description: 'i + a', examples: [{ char: '家', pinyin: 'jiā' }, { char: '下', pinyin: 'xià' }] },
    { pinyin: 'ie', category: '複韻母', description: 'i + e', examples: [{ char: '姐', pinyin: 'jiě' }, { char: '寫', pinyin: 'xiě' }] },
    { pinyin: 'iu', category: '複韻母', description: 'i + ou 的縮寫', examples: [{ char: '六', pinyin: 'liù' }, { char: '九', pinyin: 'jiǔ' }] },
    { pinyin: 'ua', category: '複韻母', description: 'u + a', examples: [{ char: '花', pinyin: 'huā' }, { char: '瓜', pinyin: 'guā' }] },
    { pinyin: 'uo', category: '複韻母', description: 'u + o', examples: [{ char: '多', pinyin: 'duō' }, { char: '國', pinyin: 'guó' }] },
    { pinyin: 'ui', category: '複韻母', description: 'u + ei 的縮寫', examples: [{ char: '水', pinyin: 'shuǐ' }, { char: '回', pinyin: 'huí' }] },
    { pinyin: 'üe', category: '複韻母', description: 'ü + e', examples: [{ char: '月', pinyin: 'yuè' }, { char: '學', pinyin: 'xué' }] },
    { pinyin: 'uai', category: '複韻母', description: 'u + ai', examples: [{ char: '快', pinyin: 'kuài' }, { char: '外', pinyin: 'wài' }] },
    { pinyin: 'iao', category: '複韻母', description: 'i + ao', examples: [{ char: '小', pinyin: 'xiǎo' }, { char: '叫', pinyin: 'jiào' }] },
    // 鼻韻母
    { pinyin: 'an', category: '前鼻韻母', description: 'a + n', examples: [{ char: '山', pinyin: 'shān' }, { char: '看', pinyin: 'kàn' }] },
    { pinyin: 'en', category: '前鼻韻母', description: 'e + n', examples: [{ char: '人', pinyin: 'rén' }, { char: '門', pinyin: 'mén' }] },
    { pinyin: 'in', category: '前鼻韻母', description: 'i + n', examples: [{ char: '金', pinyin: 'jīn' }, { char: '心', pinyin: 'xīn' }] },
    { pinyin: 'un', category: '前鼻韻母', description: 'u + en 的縮寫', examples: [{ char: '春', pinyin: 'chūn' }, { char: '文', pinyin: 'wén' }] },
    { pinyin: 'ün', category: '前鼻韻母', description: 'ü + n', examples: [{ char: '軍', pinyin: 'jūn' }, { char: '群', pinyin: 'qún' }] },
    { pinyin: 'ian', category: '前鼻韻母', description: 'i + an', examples: [{ char: '天', pinyin: 'tiān' }, { char: '年', pinyin: 'nián' }] },
    { pinyin: 'uan', category: '前鼻韻母', description: 'u + an', examples: [{ char: '萬', pinyin: 'wàn' }, { char: '官', pinyin: 'guān' }] },
    { pinyin: 'üan', category: '前鼻韻母', description: 'ü + an', examples: [{ char: '元', pinyin: 'yuán' }, { char: '圓', pinyin: 'yuán' }] },
    { pinyin: 'ang', category: '後鼻韻母', description: 'a + ng', examples: [{ char: '上', pinyin: 'shàng' }, { char: '忙', pinyin: 'máng' }] },
    { pinyin: 'eng', category: '後鼻韻母', description: 'e + ng', examples: [{ char: '風', pinyin: 'fēng' }, { char: '朋', pinyin: 'péng' }] },
    { pinyin: 'ing', category: '後鼻韻母', description: 'i + ng', examples: [{ char: '星', pinyin: 'xīng' }, { char: '聽', pinyin: 'tīng' }] },
    { pinyin: 'ong', category: '後鼻韻母', description: 'o + ng', examples: [{ char: '中', pinyin: 'zhōng' }, { char: '動', pinyin: 'dòng' }] },
    { pinyin: 'iang', category: '後鼻韻母', description: 'i + ang', examples: [{ char: '想', pinyin: 'xiǎng' }, { char: '亮', pinyin: 'liàng' }] },
    { pinyin: 'iong', category: '後鼻韻母', description: 'i + ong', examples: [{ char: '窮', pinyin: 'qióng' }, { char: '用', pinyin: 'yòng' }] },
    { pinyin: 'uang', category: '後鼻韻母', description: 'u + ang', examples: [{ char: '黃', pinyin: 'huáng' }, { char: '光', pinyin: 'guāng' }] },
    { pinyin: 'ueng', category: '後鼻韻母', description: 'u + eng', examples: [{ char: '翁', pinyin: 'wēng' }] },
    // 特殊
    { pinyin: 'er', category: '特殊韻母', description: '兒化音，捲舌的 e', examples: [{ char: '二', pinyin: 'èr' }, { char: '耳', pinyin: 'ěr' }] },
];

// === 聲調 ===
export const TONES = [
    { number: 1, name: '第一聲（陰平）', mark: 'ˉ', description: '高而平，像唱歌的高音', color: 'var(--color-tone-1)' },
    { number: 2, name: '第二聲（陽平）', mark: 'ˊ', description: '從低往高升，像問「啊？」', color: 'var(--color-tone-2)' },
    { number: 3, name: '第三聲（上聲）', mark: 'ˇ', description: '先降後升，像驚訝的「哦～」', color: 'var(--color-tone-3)' },
    { number: 4, name: '第四聲（去聲）', mark: 'ˋ', description: '從高急降，像生氣的「不！」', color: 'var(--color-tone-4)' },
    { number: 5, name: '輕聲', mark: '', description: '短而輕，不標聲調', color: 'var(--color-tone-5)' },
];

// === 題庫 ===
export const CHAR_DATABASE: CharEntry[] = [
    // === 簡單（常用字）===
    { char: '我', pinyin: 'wǒ', pinyinNum: 'wo3', initial: '', final: 'uo', tone: 3, difficulty: 'easy' },
    { char: '你', pinyin: 'nǐ', pinyinNum: 'ni3', initial: 'n', final: 'i', tone: 3, difficulty: 'easy' },
    { char: '他', pinyin: 'tā', pinyinNum: 'ta1', initial: 't', final: 'a', tone: 1, difficulty: 'easy' },
    { char: '大', pinyin: 'dà', pinyinNum: 'da4', initial: 'd', final: 'a', tone: 4, difficulty: 'easy' },
    { char: '小', pinyin: 'xiǎo', pinyinNum: 'xiao3', initial: 'x', final: 'iao', tone: 3, difficulty: 'easy' },
    { char: '人', pinyin: 'rén', pinyinNum: 'ren2', initial: 'r', final: 'en', tone: 2, difficulty: 'easy' },
    { char: '天', pinyin: 'tiān', pinyinNum: 'tian1', initial: 't', final: 'ian', tone: 1, difficulty: 'easy' },
    { char: '地', pinyin: 'dì', pinyinNum: 'di4', initial: 'd', final: 'i', tone: 4, difficulty: 'easy' },
    { char: '水', pinyin: 'shuǐ', pinyinNum: 'shui3', initial: 'sh', final: 'ui', tone: 3, difficulty: 'easy' },
    { char: '火', pinyin: 'huǒ', pinyinNum: 'huo3', initial: 'h', final: 'uo', tone: 3, difficulty: 'easy' },
    { char: '山', pinyin: 'shān', pinyinNum: 'shan1', initial: 'sh', final: 'an', tone: 1, difficulty: 'easy' },
    { char: '花', pinyin: 'huā', pinyinNum: 'hua1', initial: 'h', final: 'ua', tone: 1, difficulty: 'easy' },
    { char: '月', pinyin: 'yuè', pinyinNum: 'yue4', initial: '', final: 'üe', tone: 4, difficulty: 'easy' },
    { char: '日', pinyin: 'rì', pinyinNum: 'ri4', initial: 'r', final: 'i', tone: 4, difficulty: 'easy' },
    { char: '星', pinyin: 'xīng', pinyinNum: 'xing1', initial: 'x', final: 'ing', tone: 1, difficulty: 'easy' },
    { char: '好', pinyin: 'hǎo', pinyinNum: 'hao3', initial: 'h', final: 'ao', tone: 3, difficulty: 'easy' },
    { char: '一', pinyin: 'yī', pinyinNum: 'yi1', initial: '', final: 'i', tone: 1, difficulty: 'easy' },
    { char: '二', pinyin: 'èr', pinyinNum: 'er4', initial: '', final: 'er', tone: 4, difficulty: 'easy' },
    { char: '三', pinyin: 'sān', pinyinNum: 'san1', initial: 's', final: 'an', tone: 1, difficulty: 'easy' },
    { char: '四', pinyin: 'sì', pinyinNum: 'si4', initial: 's', final: 'i', tone: 4, difficulty: 'easy' },
    { char: '五', pinyin: 'wǔ', pinyinNum: 'wu3', initial: '', final: 'u', tone: 3, difficulty: 'easy' },
    { char: '六', pinyin: 'liù', pinyinNum: 'liu4', initial: 'l', final: 'iu', tone: 4, difficulty: 'easy' },
    { char: '七', pinyin: 'qī', pinyinNum: 'qi1', initial: 'q', final: 'i', tone: 1, difficulty: 'easy' },
    { char: '八', pinyin: 'bā', pinyinNum: 'ba1', initial: 'b', final: 'a', tone: 1, difficulty: 'easy' },
    { char: '九', pinyin: 'jiǔ', pinyinNum: 'jiu3', initial: 'j', final: 'iu', tone: 3, difficulty: 'easy' },
    { char: '十', pinyin: 'shí', pinyinNum: 'shi2', initial: 'sh', final: 'i', tone: 2, difficulty: 'easy' },
    { char: '上', pinyin: 'shàng', pinyinNum: 'shang4', initial: 'sh', final: 'ang', tone: 4, difficulty: 'easy' },
    { char: '下', pinyin: 'xià', pinyinNum: 'xia4', initial: 'x', final: 'ia', tone: 4, difficulty: 'easy' },
    { char: '中', pinyin: 'zhōng', pinyinNum: 'zhong1', initial: 'zh', final: 'ong', tone: 1, difficulty: 'easy' },
    { char: '國', pinyin: 'guó', pinyinNum: 'guo2', initial: 'g', final: 'uo', tone: 2, difficulty: 'easy' },
    { char: '學', pinyin: 'xué', pinyinNum: 'xue2', initial: 'x', final: 'üe', tone: 2, difficulty: 'easy' },
    { char: '生', pinyin: 'shēng', pinyinNum: 'sheng1', initial: 'sh', final: 'eng', tone: 1, difficulty: 'easy' },
    { char: '老', pinyin: 'lǎo', pinyinNum: 'lao3', initial: 'l', final: 'ao', tone: 3, difficulty: 'easy' },
    { char: '師', pinyin: 'shī', pinyinNum: 'shi1', initial: 'sh', final: 'i', tone: 1, difficulty: 'easy' },
    { char: '家', pinyin: 'jiā', pinyinNum: 'jia1', initial: 'j', final: 'ia', tone: 1, difficulty: 'easy' },
    { char: '吃', pinyin: 'chī', pinyinNum: 'chi1', initial: 'ch', final: 'i', tone: 1, difficulty: 'easy' },
    { char: '喝', pinyin: 'hē', pinyinNum: 'he1', initial: 'h', final: 'e', tone: 1, difficulty: 'easy' },
    { char: '看', pinyin: 'kàn', pinyinNum: 'kan4', initial: 'k', final: 'an', tone: 4, difficulty: 'easy' },
    { char: '走', pinyin: 'zǒu', pinyinNum: 'zou3', initial: 'z', final: 'ou', tone: 3, difficulty: 'easy' },
    { char: '來', pinyin: 'lái', pinyinNum: 'lai2', initial: 'l', final: 'ai', tone: 2, difficulty: 'easy' },

    // === 中等 ===
    { char: '飛', pinyin: 'fēi', pinyinNum: 'fei1', initial: 'f', final: 'ei', tone: 1, difficulty: 'medium' },
    { char: '風', pinyin: 'fēng', pinyinNum: 'feng1', initial: 'f', final: 'eng', tone: 1, difficulty: 'medium' },
    { char: '雲', pinyin: 'yún', pinyinNum: 'yun2', initial: '', final: 'ün', tone: 2, difficulty: 'medium' },
    { char: '雨', pinyin: 'yǔ', pinyinNum: 'yu3', initial: '', final: 'ü', tone: 3, difficulty: 'medium' },
    { char: '雪', pinyin: 'xuě', pinyinNum: 'xue3', initial: 'x', final: 'üe', tone: 3, difficulty: 'medium' },
    { char: '春', pinyin: 'chūn', pinyinNum: 'chun1', initial: 'ch', final: 'un', tone: 1, difficulty: 'medium' },
    { char: '夏', pinyin: 'xià', pinyinNum: 'xia4', initial: 'x', final: 'ia', tone: 4, difficulty: 'medium' },
    { char: '秋', pinyin: 'qiū', pinyinNum: 'qiu1', initial: 'q', final: 'iu', tone: 1, difficulty: 'medium' },
    { char: '冬', pinyin: 'dōng', pinyinNum: 'dong1', initial: 'd', final: 'ong', tone: 1, difficulty: 'medium' },
    { char: '快', pinyin: 'kuài', pinyinNum: 'kuai4', initial: 'k', final: 'uai', tone: 4, difficulty: 'medium' },
    { char: '慢', pinyin: 'màn', pinyinNum: 'man4', initial: 'm', final: 'an', tone: 4, difficulty: 'medium' },
    { char: '高', pinyin: 'gāo', pinyinNum: 'gao1', initial: 'g', final: 'ao', tone: 1, difficulty: 'medium' },
    { char: '低', pinyin: 'dī', pinyinNum: 'di1', initial: 'd', final: 'i', tone: 1, difficulty: 'medium' },
    { char: '亮', pinyin: 'liàng', pinyinNum: 'liang4', initial: 'l', final: 'iang', tone: 4, difficulty: 'medium' },
    { char: '黑', pinyin: 'hēi', pinyinNum: 'hei1', initial: 'h', final: 'ei', tone: 1, difficulty: 'medium' },
    { char: '紅', pinyin: 'hóng', pinyinNum: 'hong2', initial: 'h', final: 'ong', tone: 2, difficulty: 'medium' },
    { char: '綠', pinyin: 'lǜ', pinyinNum: 'lv4', initial: 'l', final: 'ü', tone: 4, difficulty: 'medium' },
    { char: '藍', pinyin: 'lán', pinyinNum: 'lan2', initial: 'l', final: 'an', tone: 2, difficulty: 'medium' },
    { char: '黃', pinyin: 'huáng', pinyinNum: 'huang2', initial: 'h', final: 'uang', tone: 2, difficulty: 'medium' },
    { char: '白', pinyin: 'bái', pinyinNum: 'bai2', initial: 'b', final: 'ai', tone: 2, difficulty: 'medium' },
    { char: '朋', pinyin: 'péng', pinyinNum: 'peng2', initial: 'p', final: 'eng', tone: 2, difficulty: 'medium' },
    { char: '友', pinyin: 'yǒu', pinyinNum: 'you3', initial: '', final: 'ou', tone: 3, difficulty: 'medium' },
    { char: '想', pinyin: 'xiǎng', pinyinNum: 'xiang3', initial: 'x', final: 'iang', tone: 3, difficulty: 'medium' },
    { char: '知', pinyin: 'zhī', pinyinNum: 'zhi1', initial: 'zh', final: 'i', tone: 1, difficulty: 'medium' },
    { char: '道', pinyin: 'dào', pinyinNum: 'dao4', initial: 'd', final: 'ao', tone: 4, difficulty: 'medium' },
    { char: '說', pinyin: 'shuō', pinyinNum: 'shuo1', initial: 'sh', final: 'uo', tone: 1, difficulty: 'medium' },
    { char: '話', pinyin: 'huà', pinyinNum: 'hua4', initial: 'h', final: 'ua', tone: 4, difficulty: 'medium' },
    { char: '寫', pinyin: 'xiě', pinyinNum: 'xie3', initial: 'x', final: 'ie', tone: 3, difficulty: 'medium' },
    { char: '讀', pinyin: 'dú', pinyinNum: 'du2', initial: 'd', final: 'u', tone: 2, difficulty: 'medium' },
    { char: '聽', pinyin: 'tīng', pinyinNum: 'ting1', initial: 't', final: 'ing', tone: 1, difficulty: 'medium' },
    { char: '開', pinyin: 'kāi', pinyinNum: 'kai1', initial: 'k', final: 'ai', tone: 1, difficulty: 'medium' },
    { char: '關', pinyin: 'guān', pinyinNum: 'guan1', initial: 'g', final: 'uan', tone: 1, difficulty: 'medium' },
    { char: '前', pinyin: 'qián', pinyinNum: 'qian2', initial: 'q', final: 'ian', tone: 2, difficulty: 'medium' },
    { char: '後', pinyin: 'hòu', pinyinNum: 'hou4', initial: 'h', final: 'ou', tone: 4, difficulty: 'medium' },
    { char: '左', pinyin: 'zuǒ', pinyinNum: 'zuo3', initial: 'z', final: 'uo', tone: 3, difficulty: 'medium' },
    { char: '右', pinyin: 'yòu', pinyinNum: 'you4', initial: '', final: 'ou', tone: 4, difficulty: 'medium' },
    { char: '年', pinyin: 'nián', pinyinNum: 'nian2', initial: 'n', final: 'ian', tone: 2, difficulty: 'medium' },
    { char: '問', pinyin: 'wèn', pinyinNum: 'wen4', initial: '', final: 'en', tone: 4, difficulty: 'medium' },
    { char: '答', pinyin: 'dá', pinyinNum: 'da2', initial: 'd', final: 'a', tone: 2, difficulty: 'medium' },
    { char: '書', pinyin: 'shū', pinyinNum: 'shu1', initial: 'sh', final: 'u', tone: 1, difficulty: 'medium' },

    // === 高級 ===
    { char: '窮', pinyin: 'qióng', pinyinNum: 'qiong2', initial: 'q', final: 'iong', tone: 2, difficulty: 'hard' },
    { char: '遠', pinyin: 'yuǎn', pinyinNum: 'yuan3', initial: '', final: 'üan', tone: 3, difficulty: 'hard' },
    { char: '圓', pinyin: 'yuán', pinyinNum: 'yuan2', initial: '', final: 'üan', tone: 2, difficulty: 'hard' },
    { char: '軍', pinyin: 'jūn', pinyinNum: 'jun1', initial: 'j', final: 'ün', tone: 1, difficulty: 'hard' },
    { char: '群', pinyin: 'qún', pinyinNum: 'qun2', initial: 'q', final: 'ün', tone: 2, difficulty: 'hard' },
    { char: '女', pinyin: 'nǚ', pinyinNum: 'nv3', initial: 'n', final: 'ü', tone: 3, difficulty: 'hard' },
    { char: '旅', pinyin: 'lǚ', pinyinNum: 'lv3', initial: 'l', final: 'ü', tone: 3, difficulty: 'hard' },
    { char: '翁', pinyin: 'wēng', pinyinNum: 'weng1', initial: '', final: 'eng', tone: 1, difficulty: 'hard' },
    { char: '光', pinyin: 'guāng', pinyinNum: 'guang1', initial: 'g', final: 'uang', tone: 1, difficulty: 'hard' },
    { char: '床', pinyin: 'chuáng', pinyinNum: 'chuang2', initial: 'ch', final: 'uang', tone: 2, difficulty: 'hard' },
    { char: '裝', pinyin: 'zhuāng', pinyinNum: 'zhuang1', initial: 'zh', final: 'uang', tone: 1, difficulty: 'hard' },
    { char: '雙', pinyin: 'shuāng', pinyinNum: 'shuang1', initial: 'sh', final: 'uang', tone: 1, difficulty: 'hard' },
    { char: '瓜', pinyin: 'guā', pinyinNum: 'gua1', initial: 'g', final: 'ua', tone: 1, difficulty: 'hard' },
    { char: '蛇', pinyin: 'shé', pinyinNum: 'she2', initial: 'sh', final: 'e', tone: 2, difficulty: 'hard' },
    { char: '鵝', pinyin: 'é', pinyinNum: 'e2', initial: '', final: 'e', tone: 2, difficulty: 'hard' },
    { char: '肉', pinyin: 'ròu', pinyinNum: 'rou4', initial: 'r', final: 'ou', tone: 4, difficulty: 'hard' },
    { char: '竹', pinyin: 'zhú', pinyinNum: 'zhu2', initial: 'zh', final: 'u', tone: 2, difficulty: 'hard' },
    { char: '草', pinyin: 'cǎo', pinyinNum: 'cao3', initial: 'c', final: 'ao', tone: 3, difficulty: 'hard' },
    { char: '從', pinyin: 'cóng', pinyinNum: 'cong2', initial: 'c', final: 'ong', tone: 2, difficulty: 'hard' },
    { char: '送', pinyin: 'sòng', pinyinNum: 'song4', initial: 's', final: 'ong', tone: 4, difficulty: 'hard' },
    { char: '夢', pinyin: 'mèng', pinyinNum: 'meng4', initial: 'm', final: 'eng', tone: 4, difficulty: 'hard' },
    { char: '鳳', pinyin: 'fèng', pinyinNum: 'feng4', initial: 'f', final: 'eng', tone: 4, difficulty: 'hard' },
    { char: '龍', pinyin: 'lóng', pinyinNum: 'long2', initial: 'l', final: 'ong', tone: 2, difficulty: 'hard' },
    { char: '虎', pinyin: 'hǔ', pinyinNum: 'hu3', initial: 'h', final: 'u', tone: 3, difficulty: 'hard' },
    { char: '鶴', pinyin: 'hè', pinyinNum: 'he4', initial: 'h', final: 'e', tone: 4, difficulty: 'hard' },
    { char: '劍', pinyin: 'jiàn', pinyinNum: 'jian4', initial: 'j', final: 'ian', tone: 4, difficulty: 'hard' },
    { char: '棋', pinyin: 'qí', pinyinNum: 'qi2', initial: 'q', final: 'i', tone: 2, difficulty: 'hard' },
    { char: '琴', pinyin: 'qín', pinyinNum: 'qin2', initial: 'q', final: 'in', tone: 2, difficulty: 'hard' },
    { char: '畫', pinyin: 'huà', pinyinNum: 'hua4', initial: 'h', final: 'ua', tone: 4, difficulty: 'hard' },
    { char: '詩', pinyin: 'shī', pinyinNum: 'shi1', initial: 'sh', final: 'i', tone: 1, difficulty: 'hard' },
];

/** 取得所有聲母（含「零聲母」）*/
export function getAllInitials(): string[] {
    return ['', ...INITIALS.map(i => i.pinyin)];
}

/** 取得所有韻母 */
export function getAllFinals(): string[] {
    return FINALS.map(f => f.pinyin);
}

/** 依難度取得題庫 */
export function getCharsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): CharEntry[] {
    const map = { easy: ['easy'], medium: ['easy', 'medium'], hard: ['easy', 'medium', 'hard'] };
    return CHAR_DATABASE.filter(c => map[difficulty].includes(c.difficulty));
}
