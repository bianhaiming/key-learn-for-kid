// ===== 游戏配置 =====
const CONFIG = {
    letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
    numbers: '0123456789'.split(''),
    modes: {
        letters: { name: '大写字母', items: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('') },
        lowercase: { name: '小写字母', items: 'abcdefghijklmnopqrstuvwxyz'.split('') },
        numbers: { name: '数字', items: '0123456789'.split('') },
        mixed: { name: '混合', items: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.split('') },
        shapeMismatch: {
            name: '形状差异',
            description: '大小写形状不一样的字母',
            items: [
                { upper: 'A', lower: 'a' },
                { upper: 'B', lower: 'b' },
                { upper: 'C', lower: 'c' },
                { upper: 'D', lower: 'd' },
                { upper: 'E', lower: 'e' },
                { upper: 'F', lower: 'f' },
                { upper: 'G', lower: 'g' },
                { upper: 'H', lower: 'h' },
                { upper: 'I', lower: 'i' },
                { upper: 'J', lower: 'j' },
                { upper: 'K', lower: 'k' },
                { upper: 'L', lower: 'l' },
                { upper: 'M', lower: 'm' },
                { upper: 'N', lower: 'n' },
                { upper: 'Q', lower: 'q' },
                { upper: 'R', lower: 'r' },
                { upper: 'S', lower: 's' },
                { upper: 'U', lower: 'u' },
                { upper: 'V', lower: 'v' },
                { upper: 'W', lower: 'w' },
                { upper: 'X', lower: 'x' },
                { upper: 'Y', lower: 'y' },
                { upper: 'Z', lower: 'z' }
            ]
        },
        spelling: {
            name: '拼写',
            words: {
                'apple': { word: 'Apple', emoji: '🍎', zh: '苹果', level: 1 },
                'banana': { word: 'Banana', emoji: '🍌', zh: '香蕉', level: 1 },
                'cat': { word: 'Cat', emoji: '🐱', zh: '猫', level: 1 },
                'dog': { word: 'Dog', emoji: '🐕', zh: '狗', level: 1 },
                'egg': { word: 'Egg', emoji: '🥚', zh: '鸡蛋', level: 1 },
                'fish': { word: 'Fish', emoji: '🐟', zh: '鱼', level: 1 },
                'giraffe': { word: 'Giraffe', emoji: '🦒', zh: '长颈鹿', level: 2 },
                'house': { word: 'House', emoji: '🏠', zh: '房子', level: 1 },
                'ice': { word: 'Ice', emoji: '🧊', zh: '冰', level: 1 },
                'jump': { word: 'Jump', emoji: '🦘', zh: '跳', level: 1 },
                'kite': { word: 'Kite', emoji: '🪁', zh: '风筝', level: 1 },
                'lion': { word: 'Lion', emoji: '🦁', zh: '狮子', level: 1 },
                'moon': { word: 'Moon', emoji: '🌙', zh: '月亮', level: 1 },
                'nest': { word: 'Nest', emoji: '🪺', zh: '鸟巢', level: 2 },
                'orange': { word: 'Orange', emoji: '🍊', zh: '橙子', level: 1 },
                'panda': { word: 'Panda', emoji: '🐼', zh: '熊猫', level: 1 },
                'queen': { word: 'Queen', emoji: '👸', zh: '女王', level: 2 },
                'rabbit': { word: 'Rabbit', emoji: '🐰', zh: '兔子', level: 1 },
                'sun': { word: 'Sun', emoji: '☀️', zh: '太阳', level: 1 },
                'tiger': { word: 'Tiger', emoji: '🐯', zh: '老虎', level: 1 },
                'umbrella': { word: 'Umbrella', emoji: '☂️', zh: '雨伞', level: 2 },
                'van': { word: 'Van', emoji: '🚐', zh: '货车', level: 2 },
                'whale': { word: 'Whale', emoji: '🐋', zh: '鲸鱼', level: 2 },
                'xylophone': { word: 'Xylophone', emoji: '🎵', zh: '木琴', level: 3 },
                'yacht': { word: 'Yacht', emoji: '⛵', zh: '游艇', level: 3 },
                'zebra': { word: 'Zebra', emoji: '🦓', zh: '斑马', level: 1 },
                'red': { word: 'Red', emoji: '🔴', zh: '红色', level: 1 },
                'blue': { word: 'Blue', emoji: '🔵', zh: '蓝色', level: 1 },
                'green': { word: 'Green', emoji: '🟢', zh: '绿色', level: 1 },
                'yellow': { word: 'Yellow', emoji: '🟡', zh: '黄色', level: 1 },
                'pink': { word: 'Pink', emoji: '🩷', zh: '粉色', level: 1 },
                'purple': { word: 'Purple', emoji: '🟣', zh: '紫色', level: 1 },
                'black': { word: 'Black', emoji: '⚫', zh: '黑色', level: 1 },
                'white': { word: 'White', emoji: '⚪', zh: '白色', level: 1 },
                'milk': { word: 'Milk', emoji: '🥛', zh: '牛奶', level: 1 },
                'water': { word: 'Water', emoji: '💧', zh: '水', level: 1 },
                'bread': { word: 'Bread', emoji: '🍞', zh: '面包', level: 1 },
                'cake': { word: 'Cake', emoji: '🎂', zh: '蛋糕', level: 1 },
                'pizza': { word: 'Pizza', emoji: '🍕', zh: '披萨', level: 1 },
                'grape': { word: 'Grape', emoji: '🍇', zh: '葡萄', level: 1 },
                'pear': { word: 'Pear', emoji: '🍐', zh: '梨', level: 1 },
                'book': { word: 'Book', emoji: '📚', zh: '书', level: 1 },
                'ball': { word: 'Ball', emoji: '⚽', zh: '球', level: 1 },
                'tree': { word: 'Tree', emoji: '🌳', zh: '树', level: 1 }
            },
            get items() {
                return Object.keys(this.words).map(key => this.words[key].word.toUpperCase());
            },
            getWordData(word) {
                if (!word || typeof word !== 'string') return null;
                const key = word.toLowerCase();
                return this.words[key] || null;
            },
            delays: {
                afterComplete: 5000,
                speakDelay: 500
            }
        }
    },
    sounds: {
        enabled: true,
        speechRate: 0.8
    },
    achievements: {
        milestone: 10
    },
    // 笔画路径数据 (0-100 坐标系)
    // 每个字符按照标准书写顺序拆分笔画
    strokeData: {
        // ===== 大写字母 A-Z =====
        'A': [
            'M 50 15 L 20 85',           // 左撇
            'M 50 15 L 80 85',           // 右捺
            'M 32 50 L 68 50'            // 横线
        ],
        'B': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 10 C 60 10, 70 35, 30 50',  // 上半圆
            'M 30 50 C 75 50, 75 90, 30 90'  // 下半圆
        ],
        'C': [
            'M 70 25 C 35 20, 30 75, 70 80'  // 一笔曲线
        ],
        'D': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 10 C 75 10, 75 90, 30 90'  // 半圆
        ],
        'E': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 10 L 70 10',           // 上横
            'M 30 50 L 60 50',           // 中横
            'M 30 90 L 70 90'            // 下横
        ],
        'F': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 10 L 70 10',           // 上横
            'M 30 50 L 60 50'            // 中横
        ],
        'G': [
            'M 70 25 C 35 20, 30 75, 70 80',  // C形曲线
            'M 70 50 L 50 50',           // 向内横
            'M 50 50 L 50 75'            // 向下竖
        ],
        'H': [
            'M 30 10 L 30 90',           // 左竖
            'M 70 10 L 70 90',           // 右竖
            'M 30 50 L 70 50'            // 中横
        ],
        'I': [
            'M 30 10 L 70 10',           // 上横
            'M 50 10 L 50 90',           // 竖线
            'M 30 90 L 70 90'            // 下横
        ],
        'J': [
            'M 35 10 L 65 10',           // 上横
            'M 50 10 L 50 75 C 50 95, 25 95, 20 80'  // 竖钩
        ],
        'K': [
            'M 30 10 L 30 90',           // 竖线
            'M 70 10 L 30 50',           // 左上斜
            'M 30 50 L 70 90'            // 右下斜
        ],
        'L': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 90 L 70 90'            // 下横
        ],
        'M': [
            'M 20 90 L 20 15 L 50 50',   // 左竖+中上
            'M 50 50 L 80 15',           // 中上到右上
            'M 80 15 L 80 90'            // 右竖
        ],
        'N': [
            'M 30 90 L 30 10',           // 左竖
            'M 30 10 L 70 90',           // 斜线
            'M 70 90 L 70 10'            // 右竖
        ],
        'O': [
            'M 50 15 C 15 15, 15 85, 50 85 C 85 85, 85 15, 50 15'  // 椭圆
        ],
        'P': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 10 C 65 10, 70 45, 30 50'  // 上半圆
        ],
        'Q': [
            'M 50 15 C 15 15, 15 85, 50 85 C 85 85, 85 15, 50 15',  // 外圆
            'M 55 60 L 80 90'            // 内斜
        ],
        'R': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 10 C 65 10, 70 45, 30 50',  // 上半圆
            'M 30 50 L 70 90'            // 下斜
        ],
        'S': [
            'M 70 20 C 35 15, 30 45, 50 50',  // 上弯
            'M 50 50 C 70 55, 70 85, 30 85'   // 下弯
        ],
        'T': [
            'M 50 10 L 50 90',           // 竖线
            'M 20 10 L 80 10'            // 上横
        ],
        'U': [
            'M 25 10 L 25 70 C 25 90, 75 90, 75 70',  // 左竖+底弯
            'M 75 70 L 75 10'            // 右竖
        ],
        'V': [
            'M 25 10 L 50 85',           // 左斜
            'M 50 85 L 75 10'            // 右斜
        ],
        'W': [
            'M 15 10 L 30 85',           // 第一斜
            'M 30 85 L 50 40',           // 第二斜
            'M 50 40 L 70 85',           // 第三斜
            'M 70 85 L 85 10'            // 第四斜
        ],
        'X': [
            'M 30 15 L 70 85',           // 左上到右下
            'M 70 15 L 30 85'            // 右上到左下
        ],
        'Y': [
            'M 25 15 L 50 45',           // 左上到中
            'M 75 15 L 50 45',           // 右上到中
            'M 50 45 L 50 90'            // 中下竖
        ],
        'Z': [
            'M 20 15 L 80 15',           // 上横
            'M 80 15 L 20 85',           // 斜线
            'M 20 85 L 80 85'            // 下横
        ],

        // ===== 数字 0-9 =====
        '0': [
            'M 50 15 C 20 15, 20 85, 50 85 C 80 85, 80 15, 50 15'  // 椭圆
        ],
        '1': [
            'M 45 25 L 50 15 L 50 90',   // 竖线
            'M 30 85 L 65 85'            // 底横
        ],
        '2': [
            'M 30 30 C 30 10, 70 10, 70 35',  // 上弯
            'M 70 35 L 30 90',           // 斜线
            'M 30 90 L 70 90'            // 底横
        ],
        '3': [
            'M 70 15 C 40 15, 35 45, 50 50',  // 上半圆
            'M 50 50 C 75 55, 75 90, 35 90'   // 下半圆
        ],
        '4': [
            'M 65 15 L 25 55',           // 斜线
            'M 25 55 L 75 55',           // 横线
            'M 65 15 L 65 90'            // 竖线
        ],
        '5': [
            'M 70 15 L 30 15',           // 上横
            'M 30 15 L 30 50',           // 左竖
            'M 30 50 C 70 50, 75 85, 40 90'   // 下半圆
        ],
        '6': [
            'M 70 30 C 40 20, 25 90, 50 90',  // 大弯
            'M 50 90 C 70 90, 75 60, 55 55'   // 小弯回
        ],
        '7': [
            'M 20 15 L 80 15',           // 上横
            'M 65 15 L 40 90'            // 斜竖
        ],
        '8': [
            'M 50 50 C 20 45, 15 15, 50 15 C 80 15, 80 45, 50 50',  // 上圈
            'M 50 50 C 20 55, 15 85, 50 85 C 80 85, 80 55, 50 50'   // 下圈
        ],
        '9': [
            'M 30 75 C 60 85, 75 15, 50 15',  // 大弯
            'M 50 15 C 30 15, 25 45, 45 50'   // 小弯回
        ],

        // ===== 小写字母 a-z =====
        'a': [
            'M 70 50 C 70 25, 35 30, 35 55 C 35 85, 70 80, 70 60',  // 圆圈
            'M 70 50 L 70 90'            // 竖线
        ],
        'b': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 55 C 70 50, 75 85, 35 90'   // 圆圈
        ],
        'c': [
            'M 70 55 C 65 35, 40 35, 35 60 C 35 80, 65 85, 70 75'  // 一笔曲线
        ],
        'd': [
            'M 70 10 L 70 90',           // 竖线
            'M 70 55 C 30 50, 25 85, 65 90'   // 圆圈
        ],
        'e': [
            'M 35 65 L 70 65',           // 中横
            'M 70 55 C 65 35, 35 35, 35 60 C 35 85, 70 80, 70 70'  // 曲线
        ],
        'f': [
            'M 65 10 C 60 5, 45 5, 45 25 L 45 90',  // 竖弯
            'M 25 45 L 65 45'            // 横线
        ],
        'g': [
            'M 70 55 C 70 30, 30 35, 35 60',  // 上圆
            'M 35 60 C 40 85, 75 80, 70 60',  // 下圆
            'M 70 60 L 70 100 C 70 115, 35 115, 35 100'  // 下伸
        ],
        'h': [
            'M 30 10 L 30 90',           // 竖线
            'M 30 55 C 60 50, 70 80, 70 90'   // 弯钩
        ],
        'i': [
            'M 50 25 L 50 90',           // 竖线
            'M 50 10 L 50 15'            // 点
        ],
        'j': [
            'M 55 25 L 55 90 C 55 110, 30 110, 30 100',  // 竖钩
            'M 55 10 L 55 15'            // 点
        ],
        'k': [
            'M 30 10 L 30 90',           // 竖线
            'M 70 30 L 30 55',           // 上斜
            'M 35 60 L 70 90'            // 下斜
        ],
        'l': [
            'M 50 10 L 50 90'            // 竖线
        ],
        'm': [
            'M 20 50 L 20 90',           // 第一竖
            'M 20 60 C 40 50, 45 85, 50 90',  // 第一弯
            'M 50 90 L 50 50',           // 第二竖
            'M 50 60 C 70 50, 75 85, 75 90'   // 第二弯
        ],
        'n': [
            'M 30 50 L 30 90',           // 竖线
            'M 30 60 C 55 50, 70 80, 70 90'   // 弯钩
        ],
        'o': [
            'M 50 50 C 25 45, 25 90, 50 90 C 75 90, 75 45, 50 50'  // 椭圆
        ],
        'p': [
            'M 30 50 L 30 105',          // 竖线(下伸)
            'M 30 55 C 70 50, 75 90, 35 95'   // 圆圈
        ],
        'q': [
            'M 70 50 L 70 105',          // 竖线(下伸)
            'M 70 55 C 30 50, 25 90, 65 95'   // 圆圈
        ],
        'r': [
            'M 30 50 L 30 90',           // 竖线
            'M 30 60 C 50 45, 65 55, 65 55'   // 小弯
        ],
        's': [
            'M 65 55 C 45 50, 40 65, 50 70',  // 上弯
            'M 50 70 C 60 75, 60 90, 35 90'   // 下弯
        ],
        't': [
            'M 45 20 L 45 85',           // 竖线
            'M 25 50 L 65 50',           // 横线
            'M 45 85 C 45 95, 65 95, 65 88'   // 钩
        ],
        'u': [
            'M 30 45 L 30 80',           // 左竖
            'M 30 80 C 30 95, 65 95, 65 75',  // 底弯
            'M 65 75 L 65 50'            // 右竖
        ],
        'v': [
            'M 30 45 L 50 90',           // 左斜
            'M 50 90 L 70 45'            // 右斜
        ],
        'w': [
            'M 25 45 L 40 90',           // 第一斜
            'M 40 90 L 50 60',           // 第二斜
            'M 50 60 L 60 90',           // 第三斜
            'M 60 90 L 75 45'            // 第四斜
        ],
        'x': [
            'M 30 50 L 70 85',           // 左斜
            'M 70 50 L 30 85'            // 右斜
        ],
        'y': [
            'M 30 45 L 50 85',           // 上左斜
            'M 50 85 L 70 45',           // 上右斜
            'M 50 85 L 50 105 C 50 115, 35 115, 35 105'  // 下伸
        ],
        'z': [
            'M 30 50 L 70 50',           // 上横
            'M 70 50 L 30 85',           // 斜线
            'M 30 85 L 70 85'            // 下横
        ]
    }
};

// ===== 游戏状态 =====
class GameState {
    constructor() {
        this.currentMode = 'letters';
        this.currentCharacter = '';
        this.score = 0;
        this.streak = 0;
        this.totalAttempts = 0;
        this.correctAttempts = 0;
        this.starsCollected = 0;
        this.soundEnabled = true;
        this.speechRate = 0.8;
        this.level = 1;
        this.nextLevelScore = 20;
        this.keyboardHintEnabled = false;
        this.isUppercaseTarget = true;
        this.mismatchPair = null;
    }

    checkLevelUp() {
        if (this.score >= this.nextLevelScore) {
            this.level++;
            this.nextLevelScore += 20 * this.level;
            return true;
        }
        return false;
    }

    get accuracy() {
        return this.totalAttempts === 0
            ? 100
            : Math.round((this.correctAttempts / this.totalAttempts) * 100);
    }

    incrementScore(points = 1) {
        this.score += points;
        this.correctAttempts++;
        this.totalAttempts++;
        this.streak++;
    }

    resetStreak() {
        this.streak = 0;
        this.totalAttempts++;
    }

    addStar() {
        if (this.starsCollected < 10) {
            this.starsCollected++;
            return true;
        }
        return false;
    }

    resetStars() {
        this.starsCollected = 0;
    }
}

// ===== 音频管理器 =====
class AudioManager {
    constructor() {
        this.audioContext = null;
        this.initialized = false;
    }

    initAudioContext() {
        if (this.initialized) return;

        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) {
                console.warn('Web Audio API not supported in this browser');
                return;
            }

            this.audioContext = new AudioContextClass();

            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume().catch(e => {
                    console.warn('Audio context resume failed:', e);
                });
            }

            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API initialization failed:', e);
        }
    }

    playSuccessSound() {
        if (!this.audioContext || !this.initialized) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2);

            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.4);
        } catch (e) {
            console.warn('Error playing success sound:', e);
        }
    }

    playErrorSound() {
        if (!this.audioContext || !this.initialized) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(250, this.audioContext.currentTime + 0.1);

            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        } catch (e) {
            console.warn('Error playing error sound:', e);
        }
    }

    playAchievementSound() {
        if (!this.audioContext || !this.initialized) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            const notes = [523.25, 659.25, 783.99, 1046.50];
            let time = this.audioContext.currentTime;

            notes.forEach((freq, index) => {
                oscillator.frequency.setValueAtTime(freq, time + index * 0.15);
            });

            oscillator.type = 'square';
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.8);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.8);
        } catch (e) {
            console.warn('Error playing achievement sound:', e);
        }
    }
}

// ===== 语音管理器 =====
class SpeechManager {
    constructor() {
        this.synthesis = window.speechSynthesis;
        this.rate = 0.8;
        this.voices = [];
        this.isSpeaking = false;
        this.utteranceQueue = []; // 防止垃圾回收
        this.initVoices();
    }

    initVoices() {
        if (!this.synthesis) return;

        // 某些浏览器需要等待 onvoiceschanged
        this.voices = this.synthesis.getVoices();
        if (this.voices.length === 0) {
            this.synthesis.onvoiceschanged = () => {
                this.voices = this.synthesis.getVoices();
                console.log('Voices loaded:', this.voices.length);
            };
        }
    }

    speak(text, lang = 'zh-CN', cancelCurrent = false) {
        return new Promise((resolve) => {
            if (!this.synthesis) {
                resolve();
                return;
            }

            if (cancelCurrent) {
                this.synthesis.cancel();
            }

            if (!text || typeof text !== 'string') {
                console.warn('Invalid text for speech:', text);
                resolve();
                return;
            }

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = this.rate;
            utterance.pitch = 1.2;
            utterance.volume = 1.0;

            const matchedVoices = this.voices.filter(v => v.lang.replace('_', '-').includes(lang));
            if (matchedVoices.length > 0) {
                const localVoice = matchedVoices.find(v => v.localService) || matchedVoices[0];
                utterance.voice = localVoice;
            }

            this.utteranceQueue.push(utterance);
            if (this.utteranceQueue.length > 10) this.utteranceQueue.shift();

            const timer = setTimeout(() => {
                console.warn('Speech timeout for:', text);
                resolve();
            }, 5000);

            utterance.onend = () => {
                clearTimeout(timer);
                resolve();
            };

            utterance.onerror = (e) => {
                console.error('Speech error:', e);
                clearTimeout(timer);
                resolve();
            };

            this.synthesis.speak(utterance);
        });
    }

    async speakCharacter(char) {
        if (this.isSpeaking) {
            this.synthesis.cancel();
            await new Promise(r => setTimeout(r, 100));
        }

        this.isSpeaking = true;

        try {
            if (char.length === 1 && char >= 'A' && char <= 'Z') {
                await this.speak(`大写字母 ${char}`, 'zh-CN');
                await new Promise(r => setTimeout(r, 200));
                await this.speak(char, 'en-US');
            } else if (char.length === 1 && char >= 'a' && char <= 'z') {
                await this.speak(`小写字母 ${char}`, 'zh-CN');
                await new Promise(r => setTimeout(r, 200));
                await this.speak(char, 'en-US');
            } else if (/[0-9]/.test(char)) {
                const numberNames = {
                    '0': '零', '1': '一', '2': '二', '3': '三', '4': '四',
                    '5': '五', '6': '六', '7': '七', '8': '八', '9': '九'
                };
                await this.speak(`数字 ${numberNames[char]}`, 'zh-CN');
            }
        } finally {
            this.isSpeaking = false;
        }
    }

    async speakWord(word) {
        this.synthesis.cancel();
        // 朗读单词
        await this.speak(word, 'en-US');
        // 朗读拼写
        const letters = word.split('').join(', ');
        await this.speak(`Spell it: ${letters}`, 'en-US');
    }

    setRate(rate) {
        this.rate = rate;
    }
}

// ===== UI 管理器 =====
class UIManager {
    constructor() {
        this.elements = {
            characterDisplay: document.getElementById('currentCharacter'),
            feedbackArea: document.getElementById('feedbackArea'),
            feedbackText: document.getElementById('feedbackText'),
            scoreValue: document.getElementById('scoreValue'),
            streakValue: document.getElementById('streakValue'),
            accuracyValue: document.getElementById('accuracyValue'),
            starsContainer: document.getElementById('starsContainer'),
            achievementPopup: document.getElementById('achievementPopup'),
            achievementText: document.getElementById('achievementText'),
            particlesContainer: document.getElementById('particlesContainer'),
            displayCard: document.querySelector('.character-display'),
            writingSvg: document.getElementById('writingSvg'),
            hintBadge: document.getElementById('hintBadge')
        };
    }

    updateCharacter(char) {
        const mismatchContainer = this.elements.characterDisplay.querySelector('.mismatch-container');
        if (mismatchContainer) {
            mismatchContainer.remove();
        }

        this.elements.characterDisplay.textContent = char;
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');

        if (char.length === 1 && char >= 'a' && char <= 'z') {
            this.elements.characterDisplay.classList.add('lowercase');
        }

        this.elements.characterDisplay.style.animation = 'none';

        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'none';

        setTimeout(() => {
            this.elements.characterDisplay.style.animation = 'character-entrance 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 10);
    }

    updateSpellingWord(wordKey, showWord = true) {
        // 清理形状差异模式的容器
        const mismatchContainer = this.elements.characterDisplay.querySelector('.mismatch-container');
        if (mismatchContainer) {
            mismatchContainer.remove();
        }

        this.elements.characterDisplay.textContent = '';
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');
        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'none';

        // 获取单词数据
        const wordData = CONFIG.modes.spelling.getWordData(wordKey);
        if (!wordData) return;

        const { word, emoji, zh } = wordData;
        const displayWord = showWord ? word : '_ '.repeat(word.length).trim();

        // 创建拼写容器
        let container = this.elements.characterDisplay.querySelector('.spelling-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'spelling-container';
            this.elements.characterDisplay.appendChild(container);
        }
        container.innerHTML = '';

        // 创建图片显示区域
        const imageDisplay = document.createElement('div');
        imageDisplay.className = 'spelling-image';
        imageDisplay.textContent = emoji;
        container.appendChild(imageDisplay);

        // 显示中文翻译（作为提示）
        const translationEl = document.createElement('div');
        translationEl.className = 'spelling-translation';
        translationEl.textContent = zh;
        container.appendChild(translationEl);

        // 创建字母容器 - 显示完整单词供参考（标题格式，只有首字母大写）
        const wordDisplay = document.createElement('div');
        wordDisplay.className = 'spelling-word-display';
        wordDisplay.textContent = displayWord;
        container.appendChild(wordDisplay);

        // 创建输入字母容器 - 显示小写字母作为提示
        const inputContainer = document.createElement('div');
        inputContainer.className = 'spelling-input-container';
        word.toLowerCase().split('').forEach((char, index) => {
            const charEl = document.createElement('div');
            charEl.className = 'spelling-char-slot';
            charEl.dataset.index = index;
            charEl.dataset.expected = char;
            inputContainer.appendChild(charEl);
        });
        container.appendChild(inputContainer);
    }

    updateSpellingInput(word, currentInput) {
        const container = this.elements.characterDisplay.querySelector('.spelling-container');
        if (!container) return;

        const charEls = container.querySelectorAll('.spelling-char-slot');
        charEls.forEach((el, index) => {
            const char = word[index];
            const inputChar = currentInput[index];

            if (inputChar) {
                el.textContent = inputChar;
                el.classList.add('filled');
                el.classList.remove('current');

                // 检查是否正确
                if (inputChar.toUpperCase() === char) {
                    el.classList.add('correct');
                    el.classList.remove('incorrect');
                } else {
                    el.classList.add('incorrect');
                    el.classList.remove('correct');
                }
            } else if (index === currentInput.length) {
                el.textContent = '';
                el.classList.remove('filled', 'correct', 'incorrect');
                el.classList.add('current');
            } else {
                el.textContent = '';
                el.classList.remove('filled', 'current', 'correct', 'incorrect');
            }
        });
    }

    updateHint(char) {
        const isLower = char.length === 1 && char >= 'a' && char <= 'z';
        if (isLower) {
            this.elements.hintBadge.textContent = char.toUpperCase();
            this.elements.hintBadge.classList.add('show');
        } else {
            this.elements.hintBadge.classList.remove('show');
        }
    }

    updateMismatchDisplay(pair, isUppercaseTarget) {
        this.elements.characterDisplay.textContent = '';
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');
        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'none';

        // 隐藏提示徽章 - 形状差异模式不需要它
        this.elements.hintBadge.classList.remove('show');

        let container = this.elements.characterDisplay.querySelector('.mismatch-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'mismatch-container';
            this.elements.characterDisplay.appendChild(container);
        }
        container.innerHTML = '';

        // 大写字母卡片
        const upperCard = document.createElement('div');
        upperCard.className = `mismatch-card ${isUppercaseTarget ? 'target' : 'reference'}`;
        upperCard.innerHTML = `
            <div class="mismatch-label">大写</div>
            <div class="mismatch-char-display">${pair.upper}</div>
            <div class="mismatch-target-indicator">${isUppercaseTarget ? '👈 请输入这个' : '参考'}</div>
        `;
        container.appendChild(upperCard);

        // VS 分隔符
        const vsDiv = document.createElement('div');
        vsDiv.className = 'mismatch-vs';
        vsDiv.innerHTML = 'VS';
        container.appendChild(vsDiv);

        // 小写字母卡片
        const lowerCard = document.createElement('div');
        lowerCard.className = `mismatch-card ${!isUppercaseTarget ? 'target' : 'reference'}`;
        lowerCard.innerHTML = `
            <div class="mismatch-label">小写</div>
            <div class="mismatch-char-display">${pair.lower}</div>
            <div class="mismatch-target-indicator">${!isUppercaseTarget ? '👈 请输入这个' : '参考'}</div>
        `;
        container.appendChild(lowerCard);

        this.elements.characterDisplay.style.animation = 'none';
        setTimeout(() => {
            this.elements.characterDisplay.style.animation = 'character-entrance 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 10);
    }

    drawWritingAnimation(char) {
        const paths = CONFIG.strokeData[char];
        if (!paths || !Array.isArray(paths) || paths.length === 0) {
            return;
        }

        if (!this.elements.writingSvg || !this.elements.characterDisplay) {
            return;
        }

        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'block';
        this.elements.characterDisplay.classList.add('dimmed');

        const STROKE_DURATION = 800;
        const STROKE_PAUSE = 200;

        paths.forEach((pathData, index) => {
            if (!pathData || typeof pathData !== 'string') return;

            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pathData);
            path.setAttribute("class", "stroke-path");

            const delay = index * (STROKE_DURATION + STROKE_PAUSE);
            path.style.animationDelay = `${delay}ms`;
            path.style.animationDuration = `${STROKE_DURATION}ms`;

            this.elements.writingSvg.appendChild(path);

            setTimeout(() => {
                path.classList.add('animate');
            }, 10);
        });

        const totalDuration = paths.length * (STROKE_DURATION + STROKE_PAUSE) + 500;
        setTimeout(() => {
            if (this.elements.characterDisplay) {
                this.elements.characterDisplay.classList.remove('dimmed');
            }
            if (this.elements.writingSvg) {
                this.elements.writingSvg.style.display = 'none';
            }
        }, totalDuration);
    }

    updateStats(state) {
        this.elements.scoreValue.textContent = state.score;
        this.elements.streakValue.textContent = state.streak;
        this.elements.accuracyValue.textContent = `${state.accuracy}%`;
    }

    updateStars(count) {
        const slots = this.elements.starsContainer.querySelectorAll('.star-slot');
        slots.forEach((slot, index) => {
            if (index < count) {
                slot.classList.add('filled');
            } else {
                slot.classList.remove('filled');
            }
        });
    }

    showFeedback(isCorrect, message) {
        this.elements.feedbackArea.className = 'feedback-area';
        this.elements.feedbackText.textContent = message;

        setTimeout(() => {
            this.elements.feedbackArea.classList.add(isCorrect ? 'correct' : 'incorrect');
        }, 10);

        if (isCorrect) {
            this.elements.displayCard.classList.add('correct-animation');
        } else {
            this.elements.displayCard.classList.add('incorrect-animation');
        }

        setTimeout(() => {
            this.elements.displayCard.classList.remove('correct-animation', 'incorrect-animation');
        }, 600);
    }

    createParticles(x, y, emoji) {
        const particleCount = 15;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = emoji;
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.animationDelay = `${i * 0.05}s`;

            // 随机方向
            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = 100 + Math.random() * 100;
            particle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
            particle.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);

            this.elements.particlesContainer.appendChild(particle);

            setTimeout(() => particle.remove(), 2000);
        }
    }

    showAchievement(text) {
        this.elements.achievementText.textContent = text;
        this.elements.achievementPopup.classList.add('show');

        setTimeout(() => {
            this.elements.achievementPopup.classList.remove('show');
        }, 3000);
    }

    triggerSuccessEffect() {
        const rect = this.elements.displayCard.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        const emojis = ['⭐', '🌟', '✨', '💫', '🎉'];
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        this.createParticles(x, y, emoji);
    }

    setRainbowMode(enabled) {
        if (enabled) {
            document.querySelector('.game-area').classList.add('rainbow-mode');
        } else {
            document.querySelector('.game-area').classList.remove('rainbow-mode');
        }
    }

    showLevelUp(level) {
        const overlay = document.createElement('div');
        overlay.className = 'level-up-overlay';
        overlay.innerHTML = `
            <h2 class="level-up-title">LEVEL UP! 🎊</h2>
            <p class="achievement-text">你已经到达第 ${level} 级了!</p>
        `;
        document.querySelector('.game-area').appendChild(overlay);

        setTimeout(() => {
            overlay.style.transition = 'opacity 1s';
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 1000);
        }, 2000);
    }
}

// ===== 主游戏控制器 =====
class Game {
    constructor() {
        this.state = new GameState();
        this.audio = new AudioManager();
        this.speech = new SpeechManager();
        this.ui = new UIManager();
        this.spelling = new SpellingMode(this);
        this.shiftPressed = false;
        this.capsLockOn = false;
        this.cachedElements = {
            soundToggle: null,
            speedControl: null,
            keyboardToggle: null,
            spellingModeToggle: null,
            keyboardHint: null,
            welcomeOverlay: null,
            speakBtn: null,
            startBtn: null,
            shiftIndicator: null,
            capslockIndicator: null
        };

        this.cachedElements = {
            soundToggle: null,
            speedControl: null,
            keyboardToggle: null,
            spellingModeToggle: null,
            keyboardHint: null,
            welcomeOverlay: null
        };

        this.init();
    }

    init() {
        this.checkBrowserCompatibility();
        this.cacheElements();
        this.setupEventListeners();
        this.loadVoices();
        this.setupTouchEvents();
        this.setupOrientationDetection();
        this.detectCapsLockOnStart();

        console.log('Game initialized', {
            hasStartBtn: !!this.cachedElements.startBtn,
            hasWelcomeOverlay: !!this.cachedElements.welcomeOverlay,
            browser: navigator.userAgent.split(' ')[0]
        });
    }

    checkBrowserCompatibility() {
        const features = {
            audio: !!(window.AudioContext || window.webkitAudioContext),
            speech: 'speechSynthesis' in window,
            localStorage: 'localStorage' in window,
            es6: 'Promise' in window && 'Array' in window && 'from' in Array
        };

        const missing = Object.entries(features)
            .filter(([_, supported]) => !supported)
            .map(([name]) => name);

        if (missing.length > 0) {
            console.warn('Missing browser features:', missing);
            this.browserCompatibility = 'partial';
        } else {
            this.browserCompatibility = 'full';
        }

        window.gameFeatures = features;
    }

    cacheElements() {
        this.cachedElements.soundToggle = document.getElementById('soundToggle');
        this.cachedElements.speedControl = document.getElementById('speedControl');
        this.cachedElements.keyboardToggle = document.getElementById('keyboardToggle');
        this.cachedElements.spellingModeToggle = document.getElementById('spellingModeToggle');
        this.cachedElements.keyboardHint = document.getElementById('keyboardHint');
        this.cachedElements.welcomeOverlay = document.getElementById('welcomeOverlay');
        this.cachedElements.speakBtn = document.getElementById('speakBtn');
        this.cachedElements.startBtn = document.getElementById('startBtn');
        this.cachedElements.shiftIndicator = document.getElementById('shiftIndicator');
        this.cachedElements.capsLockState = document.getElementById('capsLockState');
    }

    loadVoices() {
        // 等待语音加载
        if (this.speech.synthesis) {
            this.speech.synthesis.onvoiceschanged = () => {
                console.log('Voices loaded');
            };
        }
    }

    setupEventListeners() {
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.changeMode(e.target.dataset.mode);
            });
        });

        const soundToggle = this.cachedElements.soundToggle || document.getElementById('soundToggle');
        if (soundToggle) {
            soundToggle.addEventListener('click', () => this.toggleSound());
        }

        const speedControl = this.cachedElements.speedControl || document.getElementById('speedControl');
        if (speedControl) {
            speedControl.addEventListener('click', () => this.cycleSpeed());
        }

        const speakBtn = this.cachedElements.speakBtn || document.getElementById('speakBtn');
        if (speakBtn) {
            speakBtn.addEventListener('click', () => this.speakCurrentCharacter());
        }

        const keyboardToggle = this.cachedElements.keyboardToggle || document.getElementById('keyboardToggle');
        if (keyboardToggle) {
            keyboardToggle.addEventListener('click', () => this.toggleKeyboardHint());
        }

        const spellingModeToggle = this.cachedElements.spellingModeToggle || document.getElementById('spellingModeToggle');
        if (spellingModeToggle) {
            spellingModeToggle.addEventListener('click', () => this.spelling.toggleWordDisplay());
        }

        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        const startBtn = this.cachedElements.startBtn || document.getElementById('startBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startGame());
            console.log('Start button event listener added');
        } else {
            console.error('Start button not found!');
        }
    }

    setupTouchEvents() {
        const keyboardHint = this.cachedElements.keyboardHint;
        if (!keyboardHint) return;

        keyboardHint.addEventListener('touchstart', (e) => {
            if (e.target.classList.contains('mac-key') || e.target.classList.contains('key')) {
                e.preventDefault();
            }
        }, { passive: false });

        keyboardHint.addEventListener('click', (e) => {
            const key = e.target.closest('.mac-key, .key');
            if (key) {
                e.preventDefault();
                const keyChar = key.dataset.key;

                if (keyChar === 'shift') {
                    this.shiftPressed = !this.shiftPressed;
                    this.updateShiftIndicator();
                    return;
                }

                if (keyChar === 'capslock') {
                    this.capsLockOn = !this.capsLockOn;
                    this.updateCapsLockIndicator();
                    return;
                }

                this.handleKeyPress({
                    key: keyChar,
                    shiftKey: this.shiftPressed || false,
                    preventDefault: () => {}
                });

                key.classList.add('active');
                setTimeout(() => key.classList.remove('active'), 150);
            }
        });
    }

    setupOrientationDetection() {
        const checkOrientation = () => {
            const isLandscape = window.innerWidth > window.innerHeight;
            const isMobile = window.innerWidth < 768;

            if (isLandscape && isMobile) {
                this.showOrientationHint();
            } else {
                this.hideOrientationHint();
            }
        };

        window.addEventListener('resize', checkOrientation);
        window.addEventListener('orientationchange', () => {
            setTimeout(checkOrientation, 100);
        });

        // 初始检查
        checkOrientation();
    }

    showOrientationHint() {
        let hint = document.querySelector('.orientation-hint');
        if (!hint) {
            hint = document.createElement('div');
            hint.className = 'orientation-hint';
            hint.innerHTML = '💡 竖屏使用体验更好哦';
            document.body.appendChild(hint);
        }
        hint.style.display = 'flex';
    }

    hideOrientationHint() {
        const hint = document.querySelector('.orientation-hint');
        if (hint) {
            hint.style.display = 'none';
        }
    }

    toggleKeyboardHint() {
        this.state.keyboardHintEnabled = !this.state.keyboardHintEnabled;
        const keyboardHint = this.cachedElements.keyboardHint;
        const btn = this.cachedElements.keyboardToggle;

        if (this.state.keyboardHintEnabled) {
            keyboardHint?.classList.add('visible');
            if (btn) {
                btn.textContent = '⌨️';
                btn.classList.add('active');
            }
            this.highlightKey(this.state.currentCharacter);
        } else {
            keyboardHint?.classList.remove('visible');
            if (btn) {
                btn.textContent = '⌨️';
                btn.classList.remove('active');
            }
            this.clearKeyHighlights();
        }
    }

    highlightKey(char) {
        if (!this.state.keyboardHintEnabled) return;

        this.clearKeyHighlights();

        // 清除之前的高亮
        document.querySelectorAll('.key').forEach(key => {
            key.classList.remove('highlight', 'correct', 'incorrect');
        });

        // 获取对应的按键
        const keyChar = char.toLowerCase();
        const keyElement = document.querySelector(`.key[data-key="${keyChar}"]`);
        if (keyElement) {
            keyElement.classList.add('highlight');
        }
    }

    clearKeyHighlights() {
        document.querySelectorAll('.key').forEach(key => {
            key.classList.remove('highlight', 'correct', 'incorrect');
        });
    }

    showKeyPressFeedback(char, isCorrect) {
        if (!this.state.keyboardHintEnabled) return;

        const keyChar = char.toLowerCase();
        const keyElement = document.querySelector(`.key[data-key="${keyChar}"]`);
        if (keyElement) {
            keyElement.classList.remove('highlight');
            keyElement.classList.add(isCorrect ? 'correct' : 'incorrect');

            setTimeout(() => {
                keyElement.classList.remove('correct', 'incorrect');
            }, 500);
        }
    }

    startGame() {
        console.log('Starting game...');

        const overlay = this.cachedElements.welcomeOverlay || document.getElementById('welcomeOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
        } else {
            console.warn('Welcome overlay not found');
        }

        this.audio.initAudioContext();
        this.nextCharacter();

        console.log('Game started, current mode:', this.state.currentMode);
    }

    changeMode(mode) {
        this.state.currentMode = mode;

        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        const activeBtn = document.querySelector(`[data-mode="${mode}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            activeBtn.setAttribute('aria-pressed', 'true');
        }

        const spellingToggle = this.cachedElements.spellingModeToggle;
        if (mode === 'spelling') {
            if (spellingToggle) {
                spellingToggle.style.display = 'flex';
                spellingToggle.classList.add('active');
            }
        } else {
            if (spellingToggle) {
                spellingToggle.style.display = 'none';
                spellingToggle.classList.remove('active');
            }
        }

        this.nextCharacter();
    }

    toggleSound() {
        this.state.soundEnabled = !this.state.soundEnabled;
        const btn = this.cachedElements.soundToggle;
        if (btn) {
            btn.textContent = this.state.soundEnabled ? '🔊' : '🔇';
            btn.classList.toggle('muted');
        }
    }

    cycleSpeed() {
        const speeds = [0.6, 0.8, 1.0];
        const speedEmojis = ['🐢', '🚶', '🏃'];
        const currentIndex = speeds.indexOf(this.state.speechRate);
        const nextIndex = (currentIndex + 1) % speeds.length;

        this.state.speechRate = speeds[nextIndex];
        this.speech.setRate(speeds[nextIndex]);

        const btn = this.cachedElements.speedControl;
        if (btn) {
            btn.textContent = speedEmojis[nextIndex];
        }
    }

    nextCharacter() {
        if (this.state.currentMode !== 'spelling' && this.spelling.isActive) {
            this.spelling.cleanup();
        }

        if (this.state.currentMode === 'spelling') {
            this.spelling.start();
            return;
        }

        if (this.state.currentMode === 'shapeMismatch') {
            const items = CONFIG.modes.shapeMismatch.items;
            const randomIndex = Math.floor(Math.random() * items.length);
            this.state.mismatchPair = items[randomIndex];
            this.state.isUppercaseTarget = Math.random() > 0.5;
            this.state.currentCharacter = this.state.isUppercaseTarget
                ? this.state.mismatchPair.upper
                : this.state.mismatchPair.lower;

            this.ui.updateMismatchDisplay(this.state.mismatchPair, this.state.isUppercaseTarget);
            this.highlightKey(this.state.currentCharacter);

            setTimeout(() => {
                this.ui.drawWritingAnimation(this.state.currentCharacter);
            }, 800);

            this.speakCurrentCharacter();
            return;
        }

        const items = CONFIG.modes[this.state.currentMode].items;
        const randomIndex = Math.floor(Math.random() * items.length);
        this.state.currentCharacter = items[randomIndex];

        this.ui.updateCharacter(this.state.currentCharacter);
        this.ui.updateHint(this.state.currentCharacter);

        // 高亮键盘提示
        this.highlightKey(this.state.currentCharacter);

        // 延迟显示书写动画,让入口动画先完成
        setTimeout(() => {
            this.ui.drawWritingAnimation(this.state.currentCharacter);
        }, 800);

        this.speakCurrentCharacter();
    }

    speakCurrentCharacter() {
        if (this.state.soundEnabled) {
            if (this.state.currentMode === 'spelling') {
                // 拼写模式：重新朗读当前单词
                this.spelling.speakNewWord();
            } else if (this.state.currentMode === 'shapeMismatch') {
                // 形状差异模式：朗读对比
                const pair = this.state.mismatchPair;
                const targetUpper = this.state.isUppercaseTarget;
                const targetChar = targetUpper ? pair.upper : pair.lower;
                const otherChar = targetUpper ? pair.lower : pair.upper;

                // 先读目标字母
                const prefix = targetUpper ? '大写字母' : '小写字母';
                this.speech.speak(`${prefix} ${targetChar}`, 'zh-CN');
                // 再读对应的另一个字母
                const otherPrefix = targetUpper ? '对应小写' : '对应大写';
                setTimeout(() => {
                    this.speech.speak(`${otherPrefix} ${otherChar}`, 'zh-CN');
                }, 800);
            } else {
                this.speech.speakCharacter(this.state.currentCharacter);
            }
        }
    }

    handleKeyPress(e) {
        if (e.ctrlKey || e.altKey || e.metaKey) {
            return;
        }

        const input = e.key;

        if (e.key === 'Shift') {
            this.shiftPressed = e.type === 'keydown';
            this.updateShiftIndicator();
            return;
        }

        if (e.key === 'CapsLock') {
            this.capsLockOn = !this.capsLockOn;
            this.updateCapsLockIndicator();
            return;
        }

        if (input.length > 1) {
            return;
        }

        if (this.state.currentMode === 'spelling') {
            this.spelling.handleInput(input);
            return;
        }

        const isUppercaseMode = this.state.currentMode === 'letters' ||
                               (this.state.currentMode === 'shapeMismatch' && this.state.isUppercaseTarget);

        const isLetter = /^[a-zA-Z]$/.test(input);

        // 检查是否真的输入了大写字母（Shift 或 Caps Lock）
        const isActuallyUppercase = input >= 'A' && input <= 'Z';
        const hasShiftOrCapsLock = e.shiftKey || this.capsLockOn;

        if (isUppercaseMode && !hasShiftOrCapsLock && isLetter) {
            if (this.state.soundEnabled) {
                this.audio.initAudioContext();
                this.audio.playErrorSound();
                this.speech.speak('请按住Shift键或开启大写锁定输入大写字母', 'zh-CN');
            }
            this.highlightErrorKey('.shift-key, .capslock-key');
            return;
        }

        const isLowercaseMode = this.state.currentMode === 'lowercase' ||
                               (this.state.currentMode === 'shapeMismatch' && !this.state.isUppercaseTarget);

        if (isLowercaseMode && hasShiftOrCapsLock && isLetter && isActuallyUppercase) {
            if (this.state.soundEnabled) {
                this.audio.initAudioContext();
                this.audio.playErrorSound();
                this.speech.speak('小写字母不需要按Shift或大写锁定', 'zh-CN');
            }
            return;
        }

        const expected = this.state.currentCharacter.toLowerCase();

        if (input.toLowerCase() === expected) {
            this.handleCorrectAnswer();
        } else {
            this.handleIncorrectAnswer(input);
        }
    }

    updateShiftIndicator() {
        const shiftKeyEls = document.querySelectorAll('.key-shift, .key-shift-right, .shift-key');
        const indicator = this.cachedElements.shiftIndicator;

        shiftKeyEls.forEach(el => {
            el.classList.toggle('active', this.shiftPressed);
        });

        if (indicator) {
            indicator.classList.toggle('active', this.shiftPressed);
        }

        this.updateKeyboardLetters();
    }

    updateCapsLockIndicator() {
        const capsKeyEls = document.querySelectorAll('.key-capslock, .capslock-key');
        const stateEl = this.cachedElements.capsLockState;

        capsKeyEls.forEach(el => {
            el.classList.toggle('active', this.capsLockOn);
        });

        if (stateEl) {
            stateEl.classList.toggle('active', this.capsLockOn);
        }

        this.updateKeyboardLetters();

        if (this.capsLockOn && this.state.soundEnabled) {
            this.audio.initAudioContext();
            this.audio.playSuccessSound();
        }
    }

    updateKeyboardLetters() {
        const shouldShowUppercase = this.shiftPressed || this.capsLockOn;
        const letterKeys = document.querySelectorAll('.mac-key[data-key], .key[data-key]');

        letterKeys.forEach(key => {
            const keyChar = key.dataset.key;
            if (keyChar.length === 1 && keyChar >= 'a' && keyChar <= 'z') {
                const originalChar = key.getAttribute('data-original-key') || keyChar;
                if (!key.getAttribute('data-original-key')) {
                    key.setAttribute('data-original-key', keyChar);
                }
                key.textContent = shouldShowUppercase ? originalChar.toUpperCase() : originalChar.toUpperCase();

                if (shouldShowUppercase) {
                    key.classList.add('uppercase-active');
                } else {
                    key.classList.remove('uppercase-active');
                }
            }
        });
    }

    highlightErrorKey(selector) {
        const keys = document.querySelectorAll(selector);
        keys.forEach(key => {
            key.classList.add('highlight-error');
            setTimeout(() => key.classList.remove('highlight-error'), 500);
        });
    }

    highlightKey(char) {
        if (!this.state.keyboardHintEnabled) return;

        this.clearKeyHighlights();

        document.querySelectorAll('.mac-key, .key').forEach(key => {
            key.classList.remove('highlight', 'correct', 'incorrect');
        });

        const keyChar = char.toLowerCase();
        const keyElement = document.querySelector(`.mac-key[data-key="${keyChar}"], .key[data-key="${keyChar}"]`);
        if (keyElement) {
            keyElement.classList.add('highlight');
        }
    }

    clearKeyHighlights() {
        document.querySelectorAll('.mac-key, .key').forEach(key => {
            key.classList.remove('highlight', 'correct', 'incorrect');
        });
    }

    showKeyPressFeedback(char, isCorrect) {
        if (!this.state.keyboardHintEnabled) return;

        const keyChar = char.toLowerCase();
        const keyElement = document.querySelector(`.mac-key[data-key="${keyChar}"], .key[data-key="${keyChar}"]`);
        if (keyElement) {
            keyElement.classList.remove('highlight');
            keyElement.classList.add(isCorrect ? 'correct' : 'incorrect');

            setTimeout(() => {
                keyElement.classList.remove('correct', 'incorrect');
            }, 500);
        }
    }

    handleCorrectAnswer() {
        this.state.incrementScore();

        this.showKeyPressFeedback(this.state.currentCharacter, true);

        if (this.state.soundEnabled) {
            this.audio.initAudioContext();
            this.audio.playSuccessSound();
        }

        // 显示反馈
        const messages = [
            '太棒了! 🎉',
            '答对了! ⭐',
            '真聪明! 🌟',
            '你真厉害! 💪',
            '完美! ✨',
            '继续加油! 🚀'
        ];
        const message = messages[Math.floor(Math.random() * messages.length)];
        this.ui.showFeedback(true, message);

        // 视觉效果
        this.ui.triggerSuccessEffect();

        // 添加星星
        if (this.state.addStar()) {
            this.ui.updateStars(this.state.starsCollected);
        }

        // 检查成就
        if (this.state.score > 0 && this.state.score % CONFIG.achievements.milestone === 0) {
            this.showAchievement();
        }

        // 更新统计
        this.ui.updateStats(this.state);

        // 检查彩虹模式
        if (this.state.streak >= 5) {
            this.ui.setRainbowMode(true);
        }

        // 检查等级提升
        if (this.state.checkLevelUp()) {
            this.ui.showLevelUp(this.state.level);
            if (this.state.soundEnabled) {
                this.audio.playAchievementSound();
            }
        }

        // 下一题
        setTimeout(() => {
            this.nextCharacter();
        }, 1500);
    }

    handleIncorrectAnswer(input) {
        this.state.resetStreak();
        this.ui.setRainbowMode(false);

        this.showKeyPressFeedback(input, false);

        if (this.state.soundEnabled) {
            this.audio.initAudioContext();
            this.audio.playErrorSound();
        }

        // 显示反馈
        const messages = [
            `再试试看! 💡`,
            `不对哦,是 ${this.state.currentCharacter} 🤔`,
            `加油!正确答案是 ${this.state.currentCharacter} 💪`,
            `没关系,再来一次! 😊`
        ];
        const message = messages[Math.floor(Math.random() * messages.length)];
        this.ui.showFeedback(false, message);

        // 更新统计
        this.ui.updateStats(this.state);

        // 重新朗读
        setTimeout(() => {
            this.speakCurrentCharacter();
        }, 1000);
    }

    showAchievement() {
        if (this.state.soundEnabled) {
            this.audio.initAudioContext();
            this.audio.playAchievementSound();
        }

        const achievements = [
            `🏆 太厉害了!已经答对 ${this.state.score} 题了!`,
            `🌟 你是学习小天才!`,
            `🎯 完美连击!继续保持!`,
            `⭐ 你真是太棒了!`
        ];
        const text = achievements[Math.floor(Math.random() * achievements.length)];
        this.ui.showAchievement(text);

        this.state.resetStars();
        this.ui.updateStars(0);
    }
}

// ===== 初始化游戏 =====
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});

// ===== 拼写模式 =====
class SpellingMode {
    constructor(game) {
        this.game = game;
        this.currentWordKey = '';
        this.currentWordData = null;
        this.currentInput = '';
        this.showWord = true;
        this.nextWordTimer = null;
        this.isActive = false;
    }

    cleanup() {
        if (this.nextWordTimer) {
            clearInterval(this.nextWordTimer);
            this.nextWordTimer = null;
        }
        const nextBtn = document.querySelector('.next-word-btn');
        if (nextBtn) {
            nextBtn.remove();
        }
        this.isActive = false;
    }

    start() {
        this.isActive = true;
        this.nextWord();
    }

    nextWord() {
        // 随机选择一个单词
        const wordKeys = Object.keys(CONFIG.modes.spelling.words);
        this.currentWordKey = wordKeys[Math.floor(Math.random() * wordKeys.length)];
        this.currentWordData = CONFIG.modes.spelling.words[this.currentWordKey];
        this.currentInput = '';

        // 显示单词、图片和拼写框
        this.game.ui.updateSpellingWord(this.currentWordKey, this.showWord);
        this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);

        // 新单词出现时朗读：先中文，再英文
        this.speakNewWord();
    }

    async speakNewWord() {
        if (!this.game.state.soundEnabled) return;

        const { word, zh } = this.currentWordData;
        const delays = CONFIG.modes.spelling.delays?.speakDelay || 500;

        // 先读中文翻译
        await this.game.speech.speak(zh, 'zh-CN', true);
        await this.delay(delays);

        // 再读英文单词
        await this.game.speech.speak(word, 'en-US', false);
        await this.delay(delays);

        // 最后拼读字母
        const letters = word.split('').join(', ');
        await this.game.speech.speak(letters, 'en-US', false);
    }

    speakWord() {
        if (this.game.state.soundEnabled) {
            const { word } = this.currentWordData;
            this.game.speech.speak(word, 'en-US', true);
        }
    }

    toggleWordDisplay() {
        this.showWord = !this.showWord;
        this.game.ui.updateSpellingWord(this.currentWordKey, this.showWord);
        this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);
    }

    handleInput(char) {
        if (!this.currentWordData || !this.currentWordData.word) {
            console.warn('No active word for spelling input');
            return;
        }

        if (char === 'Backspace' || char === 'Delete') {
            if (this.currentInput.length > 0) {
                this.currentInput = this.currentInput.slice(0, -1);
                this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);
            }
            return;
        }

        if (!/^[a-zA-Z]$/.test(char)) {
            return;
        }

        const expectedChar = this.currentWordData.word[this.currentInput.length]?.toLowerCase();

        if (!expectedChar) {
            console.warn('No expected character at position:', this.currentInput.length);
            return;
        }

        if (char.toLowerCase() === expectedChar) {
            this.currentInput += char.toLowerCase();
            this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);

            if (this.game.state.soundEnabled) {
                this.game.audio.playSuccessSound();
                this.game.speech.speak(char.toUpperCase(), 'en-US', false);
            }

            if (this.currentInput.length === this.currentWordData.word.length) {
                this.handleWordComplete();
            }
        } else {
            this.handleIncorrectInput();
        }
    }

    async handleWordComplete() {
        this.game.state.incrementScore(5); // 单词奖励更多分
        this.game.ui.updateStats(this.game.state);
        this.game.ui.triggerSuccessEffect();

        const { word, zh } = this.currentWordData;
        const messages = [
            `做得好! ${zh}!`,
            `拼写正确! ${word} ⭐`,
            '太棒了! 🌟',
            '你真聪明! 🎉'
        ];
        this.game.ui.showFeedback(true, messages[Math.floor(Math.random() * messages.length)]);

        // 完成时巩固朗读：先英文单词，再中文
        if (this.game.state.soundEnabled) {
            await this.game.speech.speak(word, 'en-US', true);
            await this.delay(400);
            await this.game.speech.speak(zh, 'zh-CN', false);
        }

        // 显示"下一个"按钮并开始倒计时
        this.showNextButton();
    }

    showNextButton() {
        const container = this.game.ui.elements.characterDisplay.querySelector('.spelling-container');
        if (!container) return;

        let btn = container.querySelector('.next-word-btn');
        if (!btn) {
            btn = document.createElement('button');
            btn.className = 'next-word-btn';
            container.appendChild(btn);
        }

        const delays = CONFIG.modes.spelling.delays?.afterComplete || 5000;
        let countdown = Math.floor(delays / 1000);
        btn.textContent = `下一个 (${countdown}s) ➡️`;

        // 清除之前的定时器
        if (this.nextWordTimer) {
            clearInterval(this.nextWordTimer);
            this.nextWordTimer = null;
        }

        // 倒计时并自动切换
        this.nextWordTimer = setInterval(() => {
            countdown--;
            if (countdown <= 0) {
                clearInterval(this.nextWordTimer);
                this.nextWordTimer = null;
                // 移除按钮再切换
                btn.remove();
                this.nextWord();
            } else {
                btn.textContent = `下一个 (${countdown}s) ➡️`;
            }
        }, 1000);

        // 点击按钮立即切换
        btn.onclick = () => {
            clearInterval(this.nextWordTimer);
            this.nextWordTimer = null;
            btn.remove();
            this.nextWord();
        };
    }

    handleIncorrectInput() {
        this.game.ui.updateStats(this.game.state);

        if (this.game.state.soundEnabled) {
            this.game.audio.playErrorSound();
        }

        const expectedChar = this.currentWordData.word[this.currentInput.length];
        this.game.ui.showFeedback(false, `下一个字母是 ${expectedChar}`);

        // 朗读正确的字母
        if (this.game.state.soundEnabled) {
            this.game.speech.speak(expectedChar, 'en-US', false);
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
