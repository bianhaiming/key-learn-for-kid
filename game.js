// ===== 游戏配置 =====
const CONFIG = {
    letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
    numbers: '0123456789'.split(''),
    modes: {
        // 先学小写：儿童接触的绘本与环境文字绝大多数是小写
        lowercase: { name: '小写字母', items: 'abcdefghijklmnopqrstuvwxyz'.split('') },
        letters: { name: '大写字母', items: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('') },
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
            getWordData(word) {
                if (!word || typeof word !== 'string') return null;
                const key = word.toLowerCase();
                return this.words[key] || null;
            },
            delays: {
                afterComplete: 5000,
                speakDelay: 500
            },
            song: {
                tempo: 0.32,   // 每个音符时长（秒）
                gain: 0.22,    // 旋律音量
                // 小星星 / 字母歌拆成四个乐句，与歌词逐句交替
                phrases: [
                    [261.6, 261.6, 392.0, 392.0],  // C C G G
                    [440.0, 440.0, 392.0],         // A A G
                    [349.2, 349.2, 329.6, 329.6],  // F F E E
                    [293.7, 293.7, 261.6]          // D D C
                ],
                // 歌词按单词类别选用童谣句式；未列出的词归入 thing
                categories: {
                    animal: ['cat', 'dog', 'fish', 'giraffe', 'lion', 'panda', 'rabbit', 'tiger', 'whale', 'zebra'],
                    food: ['apple', 'banana', 'egg', 'orange', 'milk', 'water', 'bread', 'cake', 'pizza', 'grape', 'pear'],
                    color: ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'black', 'white'],
                    action: ['jump']
                },
                // w = 单词（Cat），l = 小写（cat）
                templates: {
                    animal: (w, l) => [`${w}, ${l}, where are you?`, `Here I am, how do you do?`],
                    food: (w, l) => [`${w}, ${l}, yummy yummy!`, `I like ${l}, in my tummy!`],
                    color: (w, l) => [`${w}, ${l}, what do you see?`, `I see ${l}, looking at me!`],
                    action: (w, l) => [`${w}, ${l}, ${l} with me!`, `Up and down, one, two, three!`],
                    thing: (w, l) => [`${w}, ${l}, one, two, three!`, `${w}, ${l}, come with me!`]
                }
            }
        }
    },
    // 字母音（phonics）：sound 是给语音合成用的近似拼法，word 是首音锚定词
    phonics: {
        'a': { sound: 'ah', word: 'apple', emoji: '🍎' },
        'b': { sound: 'buh', word: 'ball', emoji: '⚽' },
        'c': { sound: 'kuh', word: 'cat', emoji: '🐱' },
        'd': { sound: 'duh', word: 'dog', emoji: '🐕' },
        'e': { sound: 'eh', word: 'egg', emoji: '🥚' },
        'f': { sound: 'fff', word: 'fish', emoji: '🐟' },
        'g': { sound: 'guh', word: 'grape', emoji: '🍇' },
        'h': { sound: 'huh', word: 'house', emoji: '🏠' },
        'i': { sound: 'ih', word: 'igloo', emoji: '🧊' },
        'j': { sound: 'juh', word: 'jump', emoji: '🦘' },
        'k': { sound: 'kuh', word: 'kite', emoji: '🪁' },
        'l': { sound: 'lll', word: 'lion', emoji: '🦁' },
        'm': { sound: 'mmm', word: 'moon', emoji: '🌙' },
        'n': { sound: 'nnn', word: 'nest', emoji: '🪺' },
        'o': { sound: 'aw', word: 'orange', emoji: '🍊' },
        'p': { sound: 'puh', word: 'panda', emoji: '🐼' },
        'q': { sound: 'kwuh', word: 'queen', emoji: '👸' },
        'r': { sound: 'rrr', word: 'rabbit', emoji: '🐰' },
        's': { sound: 'sss', word: 'sun', emoji: '☀️' },
        't': { sound: 'tuh', word: 'tiger', emoji: '🐯' },
        'u': { sound: 'uh', word: 'umbrella', emoji: '☂️' },
        'v': { sound: 'vvv', word: 'van', emoji: '🚐' },
        'w': { sound: 'wuh', word: 'water', emoji: '💧' },
        'x': { sound: 'ks', word: 'box', emoji: '📦' },
        'y': { sound: 'yuh', word: 'yacht', emoji: '⛵' },
        'z': { sound: 'zzz', word: 'zebra', emoji: '🦓' }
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
        // 先学小写：儿童接触的绘本与环境文字绝大多数是小写
        this.currentMode = 'lowercase';
        this.currentCharacter = '';
        this.score = 0;
        this.streak = 0;
        this.totalAttempts = 0;
        this.correctAttempts = 0;
        this.starsCollected = 0;
        this.soundEnabled = true;
        this.speechRate = 0.8;
        this.phonicsEnabled = true;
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
        // 还没作答时不要显示 100%，否则按错键返回的“只提示不判题”看起来像满分
        return this.totalAttempts === 0
            ? null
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

// ===== 掌握度跟踪 =====
// 记录每个字符/单词的练习情况，让还没掌握的、刚答错的内容优先复现。
// 纯本地存储（localStorage 不可用时降级为内存），不上传任何数据。
class MasteryTracker {
    constructor(storageKey = 'keyLearnForKid.mastery.v1') {
        this.storageKey = storageKey;
        this.data = this.load();
        this.reviewQueue = []; // { key, dueIn }：答错后排队复现
    }

    load() {
        try {
            const raw = window.localStorage.getItem(this.storageKey);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    save() {
        try {
            window.localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) {
            // 隐私模式或 file:// 下不可用，降级为仅内存记录
        }
    }

    record(key, isCorrect) {
        if (!key) return;

        const item = this.data[key] || { seen: 0, correct: 0, wrong: 0 };
        item.seen++;
        if (isCorrect) {
            item.correct++;
        } else {
            item.wrong++;
            // 错题在后续题目中尽快复现（dueIn 为还需要几题）
            this.reviewQueue = this.reviewQueue.filter(q => q.key !== key);
            this.reviewQueue.push({ key, dueIn: 1 });
        }
        this.data[key] = item;
        this.save();
    }

    isMastered(key) {
        const item = this.data[key];
        if (!item || item.seen === 0) return false;
        return item.correct >= 3 && item.correct / item.seen >= 0.75;
    }

    // 加权抽取：到期复习项 > 没见过的 > 没掌握的 > 已掌握的
    pickItem(items, keyOf = (item) => item) {
        if (!Array.isArray(items) || items.length === 0) return null;

        const key = this.takeDueKey(items, keyOf);
        if (key) {
            const due = items.find(item => keyOf(item) === key);
            if (due) return due;
        }

        const weights = items.map(item => {
            const k = keyOf(item);
            const rec = this.data[k];
            if (!rec || rec.seen === 0) return 4;
            if (this.isMastered(k)) return 1;
            return 3;
        });

        const total = weights.reduce((sum, w) => sum + w, 0);
        let roll = Math.random() * total;
        for (let i = 0; i < items.length; i++) {
            roll -= weights[i];
            if (roll <= 0) return items[i];
        }
        return items[items.length - 1];
    }

    // 每抽一题，复习队列的等待计数减一；返回到期的 key
    takeDueKey(items, keyOf) {
        this.reviewQueue.forEach(q => { q.dueIn--; });

        const index = this.reviewQueue.findIndex(q => q.dueIn <= 0);
        if (index === -1) return null;

        const [due] = this.reviewQueue.splice(index, 1);
        return items.some(item => keyOf(item) === due.key) ? due.key : null;
    }

    masteredCount(keys) {
        return keys.filter(key => this.isMastered(key)).length;
    }
}

// ===== 音频管理器 =====
class AudioManager {
    constructor() {
        this.audioContext = null;
        this.initialized = false;
        this.melody = null;
    }

    initAudioContext() {
        if (this.initialized) return;

        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API not supported', e);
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

    playMelody(notes, { tempo = 0.32, type = 'triangle', gain = 0.15 } = {}) {
        this.initAudioContext();

        const ctx = this.audioContext;
        if (!ctx || !Array.isArray(notes) || notes.length === 0) return 0;

        // iOS 要求在用户手势中恢复音频上下文
        if (ctx.state === 'suspended' && ctx.resume) {
            ctx.resume();
        }

        this.stopMelody();

        try {
            const master = ctx.createGain();
            master.gain.value = gain;
            master.connect(ctx.destination);

            const nodes = [];
            const startTime = ctx.currentTime + 0.05;

            notes.forEach((freq, index) => {
                const oscillator = ctx.createOscillator();
                const gainNode = ctx.createGain();
                const at = startTime + index * tempo;

                oscillator.type = type;
                oscillator.frequency.setValueAtTime(freq, at);
                oscillator.connect(gainNode);
                gainNode.connect(master);

                gainNode.gain.setValueAtTime(0.0001, at);
                gainNode.gain.exponentialRampToValueAtTime(1, at + 0.02);
                gainNode.gain.exponentialRampToValueAtTime(0.0001, at + tempo * 0.9);

                oscillator.start(at);
                oscillator.stop(at + tempo);

                nodes.push(oscillator, gainNode);
            });

            const duration = notes.length * tempo * 1000 + 200;
            this.melody = {
                master,
                nodes,
                timer: setTimeout(() => this.stopMelody(), duration)
            };
            return duration;
        } catch (e) {
            console.warn('Error playing melody:', e);
            return 0;
        }
    }

    stopMelody() {
        if (!this.melody) return;

        clearTimeout(this.melody.timer);
        this.melody.nodes.forEach(node => {
            try {
                if (node.stop) node.stop();
            } catch (e) {
                // 已停止的节点会抛错，忽略
            }
            try {
                node.disconnect();
            } catch (e) {
                // 已断开的节点会抛错，忽略
            }
        });

        try {
            this.melody.master.disconnect();
        } catch (e) {
            // 已断开的节点会抛错，忽略
        }

        this.melody = null;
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

    speak(text, lang = 'zh-CN', cancelCurrent = false, rate = null, pitch = null) {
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
            utterance.rate = rate || this.rate;
            utterance.pitch = pitch || 1.2;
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

    async speakCharacter(char, withPhonics = true) {
        if (this.isSpeaking) {
            this.synthesis.cancel();
            await new Promise(r => setTimeout(r, 100));
        }

        this.isSpeaking = true;
        const gap = (ms) => new Promise(r => setTimeout(r, ms));

        try {
            if (char.length === 1 && char >= 'A' && char <= 'Z') {
                await this.speak(`大写字母 ${char}`, 'zh-CN');
                await gap(150);
                await this.speak(char, 'en-US');
                await this.speakPhonics(char, withPhonics, gap);
            } else if (char.length === 1 && char >= 'a' && char <= 'z') {
                await this.speak(`小写字母 ${char}`, 'zh-CN');
                await gap(150);
                await this.speak(char, 'en-US');
                await this.speakPhonics(char, withPhonics, gap);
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

    // 字母名之后补上字母音与首音锚定词：A → "ah" → apple
    async speakPhonics(char, withPhonics, gap) {
        if (!withPhonics) return;

        const data = CONFIG.phonics[char.toLowerCase()];
        if (!data) return;

        // 音要念得慢一点、清楚一点
        const soundRate = Math.max(0.5, this.rate * 0.7);
        await gap(150);
        await this.speak(data.sound, 'en-US', false, soundRate);
        await gap(150);
        await this.speak(data.word, 'en-US');
    }

    // 拼读时读字母音而不是字母名：cat → "kuh, ah, tuh"
    phonicsSpelling(word, withPhonics = true) {
        const letters = word.toLowerCase().split('');
        if (!withPhonics) return letters.join(', ');
        return letters.map(char => (CONFIG.phonics[char] || {}).sound || char).join(', ');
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
    constructor(game) {
        this.game = game;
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
            hintBadge: document.getElementById('hintBadge'),
            phonicsHint: document.getElementById('phonicsHint')
        };
        this.writingTimer = null;
        this.hintTimer = null;
    }

    clearWritingAnimation() {
        if (this.writingTimer) {
            clearTimeout(this.writingTimer);
            this.writingTimer = null;
        }
        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'none';
        this.elements.characterDisplay.classList.remove('dimmed');
    }


    updateCharacter(char) {
        const mismatchContainer = this.elements.characterDisplay.querySelector('.mismatch-container');
        if (mismatchContainer) {
            mismatchContainer.remove();
        }

        this.elements.characterDisplay.textContent = char;
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');
        this.updatePhonicsHint(char);

        if (char.length === 1 && char >= 'a' && char <= 'z') {
            this.elements.characterDisplay.classList.add('lowercase');
        }

        this.elements.characterDisplay.style.animation = 'none';

        this.clearWritingAnimation();

        setTimeout(() => {
            this.elements.characterDisplay.style.animation = 'character-entrance 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 10);
    }

    // 默认只显示前几个字母，其余用下划线，让孩子先回忆而不是照抄
    maskWord(word, revealCount = 1) {
        const shown = Math.max(0, Math.min(revealCount, word.length));
        return word.split('').map((char, index) => (index < shown ? char : '_')).join(' ');
    }

    updateSpellingWord(wordKey, showWord = false, revealCount = 1) {
        // 清理形状差异模式的容器
        const mismatchContainer = this.elements.characterDisplay.querySelector('.mismatch-container');
        if (mismatchContainer) {
            mismatchContainer.remove();
        }

        this.elements.characterDisplay.textContent = '';
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');
        this.clearWritingAnimation();

        // 拼写模式不需要大小写提示徽章
        this.hideHint();
        this.updatePhonicsHint('');

        // 获取单词数据
        const wordData = CONFIG.modes.spelling.getWordData(wordKey);
        if (!wordData) return;

        const { word, emoji, zh } = wordData;
        const displayWord = showWord ? word : this.maskWord(word, revealCount);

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
        // 单词与歌曲按钮同一行
        const wordRow = document.createElement('div');
        wordRow.className = 'spelling-word-row';

        const wordDisplay = document.createElement('div');
        wordDisplay.className = 'spelling-word-display';
        wordDisplay.textContent = displayWord;
        wordRow.appendChild(wordDisplay);

        const songBtn = document.createElement('button');
        songBtn.type = 'button';
        songBtn.className = 'song-btn';
        songBtn.textContent = '🎵';
        songBtn.setAttribute('aria-label', '播放单词儿歌');
        songBtn.title = '听这个单词的儿歌';
        songBtn.onclick = () => this.game.spelling.toggleSong();
        wordRow.appendChild(songBtn);

        container.appendChild(wordRow);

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

        // DOM 重建后同步歌曲按钮状态（如切换显示/隐藏单词）
        this.game.songPlayer.syncButton();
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

                // 检查是否正确（word 与 currentInput 均为小写，需同态比较）
                if (inputChar.toLowerCase() === char.toLowerCase()) {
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

    // 首音-单词联结：A 下面显示 🍎 apple
    updatePhonicsHint(char) {
        const el = this.elements.phonicsHint;
        if (!el) return;

        const data = (char && char.length === 1 && this.game.state.phonicsEnabled)
            ? CONFIG.phonics[char.toLowerCase()]
            : null;

        if (!data) {
            el.textContent = '';
            el.classList.remove('show');
            return;
        }

        el.textContent = `${data.emoji} ${data.word}`;
        el.classList.add('show');
    }

    updateHint(char, delay = 0) {
        this.hideHint();

        const showHint = () => {
            this.hintTimer = null;
            const isLower = char.length === 1 && char >= 'a' && char <= 'z';
            if (isLower) {
                this.elements.hintBadge.textContent = char.toUpperCase();
                this.elements.hintBadge.classList.add('show');
            } else {
                this.elements.hintBadge.classList.remove('show');
            }
        };

        // 分阶段呈现：先只显示目标字符，等笔画动画结束后再出现大小写对照提示
        if (delay > 0) {
            this.hintTimer = setTimeout(showHint, delay);
        } else {
            showHint();
        }
    }

    hideHint() {
        if (this.hintTimer) {
            clearTimeout(this.hintTimer);
            this.hintTimer = null;
        }
        this.elements.hintBadge.classList.remove('show');
    }

    updateMismatchDisplay(pair, isUppercaseTarget) {
        this.elements.characterDisplay.textContent = '';
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');
        this.clearWritingAnimation();

        // 隐藏提示徽章 - 形状差异模式不需要它
        this.hideHint();
        this.updatePhonicsHint('');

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

        // 取消上一题遗留的收尾定时器，避免它把本次动画提前隐藏
        this.clearWritingAnimation();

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
        this.writingTimer = setTimeout(() => {
            this.writingTimer = null;
            this.elements.characterDisplay.classList.remove('dimmed');
            this.elements.writingSvg.style.display = 'none';
        }, totalDuration);
    }

    updateStats(state) {
        this.elements.scoreValue.textContent = state.score;
        this.elements.streakValue.textContent = state.streak;
        this.elements.accuracyValue.textContent =
            state.accuracy === null ? '—' : `${state.accuracy}%`;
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
        this.ui = new UIManager(this);
        this.spelling = new SpellingMode(this);
        this.songPlayer = new SongPlayer(this);
        this.mastery = new MasteryTracker();
        this.shiftPressed = false;
        this.capsLockOn = false;
        this.gameStarted = false;
        this.answered = false;              // 答对后锁定到下一题，防止重复计分
        this.nextCharacterTimer = null;     // 答对后自动跳下一题的定时器
        this.incorrectSpeakTimer = null;    // 答错后重读当前字符的定时器
        this.lowercaseReminderShown = false; // 每个 Shift/CapsLock “episode”只提醒一次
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
            capsLockState: null,
            phonicsToggle: null
        };

        this.init();
    }

    init() {
        this.cacheElements();
        this.setupEventListeners();
        this.loadVoices();
        this.setupTouchEvents();
        this.setupOrientationDetection();

        // 启动时就按当前默认模式同步按钮与键盘字母，避免 HTML 初始态和逻辑态不一致
        this.syncModeButtons();
        this.updateKeyboardLetters();
        this.ui.updateStats(this.state);

        console.log('Game initialized', {
            hasStartBtn: !!this.cachedElements.startBtn,
            hasWelcomeOverlay: !!this.cachedElements.welcomeOverlay
        });
    }

    cacheElements() {
        this.cachedElements.soundToggle = document.getElementById('soundToggle');
        this.cachedElements.speedControl = document.getElementById('speedControl');
        this.cachedElements.keyboardToggle = document.getElementById('keyboardToggle');
        this.cachedElements.spellingModeToggle = document.getElementById('spellingModeToggle');
        this.cachedElements.keyboardHint = document.getElementById('keyboardHint');
        this.cachedElements.welcomeOverlay = document.getElementById('welcomeOverlay');
        this.cachedElements.speakBtn = document.getElementById('speakBtn');
        this.cachedElements.phonicsToggle = document.getElementById('phonicsToggle');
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
                this.changeMode(e.currentTarget.dataset.mode);
                // 鼠标点击后移走焦点，避免之后按 Space/Enter 又把按钮“点”一次
                if (e.detail > 0) e.currentTarget.blur();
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

        const phonicsToggle = this.cachedElements.phonicsToggle || document.getElementById('phonicsToggle');
        if (phonicsToggle) {
            phonicsToggle.addEventListener('click', () => this.togglePhonics());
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

        // Shift 松手必须复位，否则会一直停留在“已按下”状态
        document.addEventListener('keyup', (e) => {
            if (e.key === 'Shift' && this.shiftPressed) {
                this.shiftPressed = false;
                this.updateShiftIndicator();
            }
        });

        const startBtn = this.cachedElements.startBtn || document.getElementById('startBtn');
        if (startBtn) {
            startBtn.addEventListener('click', (e) => {
                this.startGame();
                // 开始后按钮仍在 DOM 里，主动失焦，防止 Space 再次触发开始
                e.currentTarget.blur();
            });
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

                // 屏幕键盘也要模拟 CapsLock 与 Shift 的 XOR 关系，否则大写模式永远打不出大写
                const isLetterKey = /^[a-z]$/.test(keyChar);
                const producedKey = isLetterKey && (this.shiftPressed !== this.capsLockOn)
                    ? keyChar.toUpperCase()
                    : keyChar;

                this.handleKeyPress({
                    key: producedKey,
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

        // 显示/隐藏时都按当前 Shift/CapsLock 状态刷新键帽大小写
        this.updateKeyboardLetters();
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
        this.gameStarted = true;
        this.lowercaseReminderShown = false;
        this.nextCharacter();

        console.log('Game started, current mode:', this.state.currentMode);
    }

    // 按钮高亮和 aria-pressed 都从 state.currentMode 推导，避免默认值/UI 两处漂移
    syncModeButtons() {
        document.querySelectorAll('.mode-btn').forEach(btn => {
            const isActive = btn.dataset.mode === this.state.currentMode;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });
    }

    changeMode(mode) {
        this.state.currentMode = mode;
        this.lowercaseReminderShown = false;
        this.syncModeButtons();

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
        if (!this.state.soundEnabled) {
            this.songPlayer.stop();
        }
        const btn = this.cachedElements.soundToggle;
        if (btn) {
            btn.textContent = this.state.soundEnabled ? '🔊' : '🔇';
            btn.classList.toggle('muted');
        }
    }

    // 字母音（phonics）开关：开启时会读字母音并给出首音锚定词
    togglePhonics() {
        this.state.phonicsEnabled = !this.state.phonicsEnabled;
        const btn = this.cachedElements.phonicsToggle;
        if (btn) {
            btn.textContent = this.state.phonicsEnabled ? '🗣️' : '🔤';
            btn.classList.toggle('active', this.state.phonicsEnabled);
            btn.title = this.state.phonicsEnabled ? '已开启字母音（点此只念字母名）' : '只念字母名（点此开启字母音）';
        }
        this.ui.updatePhonicsHint(this.state.currentCharacter);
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
        // 清掉上一题遗留的定时器，避免切模式或连续答题时跳过多题
        if (this.nextCharacterTimer) {
            clearTimeout(this.nextCharacterTimer);
            this.nextCharacterTimer = null;
        }
        if (this.incorrectSpeakTimer) {
            clearTimeout(this.incorrectSpeakTimer);
            this.incorrectSpeakTimer = null;
        }
        this.answered = false;

        if (this.state.currentMode !== 'spelling' && this.spelling.isActive) {
            this.spelling.cleanup();
        }

        if (this.state.currentMode === 'spelling') {
            this.spelling.start();
            return;
        }

        if (this.state.currentMode === 'shapeMismatch') {
            const items = CONFIG.modes.shapeMismatch.items;
            const keyOf = (pair) => `mismatch:${pair.upper}`;
            this.state.mismatchPair = this.mastery.pickItem(items, keyOf) || items[0];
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
        const keyOf = (char) => `${this.state.currentMode}:${char}`;
        this.state.currentCharacter = this.mastery.pickItem(items, keyOf) || items[0];

        this.ui.updateCharacter(this.state.currentCharacter);

        // 等笔画动画播完再显示大小写对照，避免目标字符和提示同时出现造成干扰
        const strokeCount = (CONFIG.strokeData[this.state.currentCharacter] || []).length;
        const hintDelay = strokeCount > 0 ? 800 + strokeCount * 1000 + 800 : 2600;
        this.ui.updateHint(this.state.currentCharacter, hintDelay);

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
                this.speech.speakCharacter(this.state.currentCharacter, this.state.phonicsEnabled);
            }
        }
    }

    handleKeyPress(e) {
        if (e.ctrlKey || e.altKey || e.metaKey) {
            return;
        }

        // 长按会重复触发 keydown，一次答题只处理第一次
        if (e.repeat) {
            return;
        }

        const input = e.key;

        // 以浏览器真实的修饰键状态为准，避免自行取反导致状态漂移
        if (e.getModifierState) {
            const capsLockOn = e.getModifierState('CapsLock');
            if (capsLockOn !== this.capsLockOn) {
                this.capsLockOn = capsLockOn;
                this.updateCapsLockIndicator();
            }
        }

        if (e.key === 'Shift') {
            this.shiftPressed = true;
            this.updateShiftIndicator();
            return;
        }

        if (input.length > 1) {
            return;
        }

        // 焦点在按钮/表单控件上时把 Space 留给浏览器，避免一边判题一边触发按钮
        const target = e.target;
        if (input === ' ' && target && target.closest &&
            target.closest('button, a[href], input, select, textarea, [contenteditable="true"]')) {
            return;
        }

        if (!this.gameStarted) {
            return;
        }

        if (this.state.currentMode === 'spelling') {
            this.spelling.handleInput(input);
            return;
        }

        // 答对后到下一题之间的 1.5 秒里不再接受输入，防止重复计分/叠加计时器
        if (this.answered) {
            return;
        }

        const mode = this.state.currentMode;
        const isUppercaseMode = mode === 'letters' ||
                               (mode === 'shapeMismatch' && this.state.isUppercaseTarget);
        const isLetter = /^[a-zA-Z]$/.test(input);
        const isDigit = /^[0-9]$/.test(input);
        // 检查是否真的输入了大写字母（Shift 或 Caps Lock）
        const isActuallyUppercase = input >= 'A' && input <= 'Z';

        // 只把当前模式相关的字符当作答案；空格、标点等探索性按键不计错
        if (mode === 'numbers') {
            if (!isDigit) return;
        } else if (mode === 'mixed') {
            if (!isLetter && !isDigit) return;
        } else if (!isLetter) {
            // letters / lowercase / shapeMismatch
            return;
        }

        // 大写目标必须真的产出大写字符；CapsLock+Shift 产出的是小写，不能只看修饰键
        if (isUppercaseMode && !isActuallyUppercase) {
            if (this.state.soundEnabled) {
                this.audio.initAudioContext();
                this.audio.playErrorSound();
                this.speech.speak('请按住Shift键或开启大写锁定输入大写字母', 'zh-CN');
            }
            this.highlightErrorKey('.key-shift, .key-shift-right, .key-capslock');
            return;
        }

        const targetChar = this.state.currentCharacter;

        // 形状差异模式和大写模式都要求大小写完全一致
        if (mode === 'shapeMismatch' || mode === 'letters') {
            if (input === targetChar) {
                this.handleCorrectAnswer();
            } else {
                this.handleIncorrectAnswer(input);
            }
            return;
        }

        // 小写模式：大小写都接受（避免 CapsLock 一开就卡死），但错大小写不计入掌握度
        const wrongCaseInLowercase = mode === 'lowercase' && isActuallyUppercase;
        if (input.toLowerCase() === targetChar.toLowerCase()) {
            const showReminder = wrongCaseInLowercase && !this.lowercaseReminderShown;
            if (showReminder) {
                this.lowercaseReminderShown = true;
            }
            this.handleCorrectAnswer(
                showReminder ? (this.capsLockOn ? 'capslock' : 'shift') : null,
                !wrongCaseInLowercase
            );
        } else {
            // 答错时也顺带指出修饰键问题，但不改变判题结果
            const caseHint = wrongCaseInLowercase && !this.lowercaseReminderShown
                ? (this.capsLockOn ? 'capslock' : 'shift')
                : null;
            if (caseHint) {
                this.lowercaseReminderShown = true;
            }
            this.handleIncorrectAnswer(input, caseHint);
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

        // Shift 松开后算新的“修饰键 episode”，下次再按可以再次提醒
        if (!this.shiftPressed && !this.capsLockOn) {
            this.lowercaseReminderShown = false;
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

        // 不在这里放成功音效：CapsLock 开着正是小写模式要避免的状态
        if (!this.capsLockOn && !this.shiftPressed) {
            this.lowercaseReminderShown = false;
        }
    }

    updateKeyboardLetters() {
        // CapsLock 与 Shift 同时开启时实际产出小写（XOR），键帽也要跟着显示小写
        const shouldShowUppercase = this.shiftPressed !== this.capsLockOn;
        const letterKeys = document.querySelectorAll('.mac-key[data-key], .key[data-key]');

        letterKeys.forEach(key => {
            const keyChar = key.dataset.key;
            if (keyChar.length === 1 && keyChar >= 'a' && keyChar <= 'z') {
                const originalChar = key.getAttribute('data-original-key') || keyChar;
                if (!key.getAttribute('data-original-key')) {
                    key.setAttribute('data-original-key', keyChar);
                }
                key.textContent = shouldShowUppercase ? originalChar.toUpperCase() : originalChar.toLowerCase();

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

    // 掌握度按「模式 + 字符」记录，形状差异模式单独一组
    masteryKey() {
        if (this.state.currentMode === 'shapeMismatch' && this.state.mismatchPair) {
            return `mismatch:${this.state.mismatchPair.upper}`;
        }
        return `${this.state.currentMode}:${this.state.currentCharacter}`;
    }

    handleCorrectAnswer(reminderCause = null, countForMastery = true) {
        this.answered = true;
        // 上一次答错排队的“重读”不能在新一轮里突然出声
        clearTimeout(this.incorrectSpeakTimer);
        this.incorrectSpeakTimer = null;
        this.state.incrementScore();
        // 小写模式下误按 Shift/CapsLock 仍算答对（避免卡死），但不能算“掌握小写”
        this.mastery.record(this.masteryKey(), countForMastery);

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
        let message;
        let spokenReminder = '';
        if (reminderCause === 'capslock') {
            message = '答对了! 大写锁定开着，按 Caps Lock 关掉就能打小写哦 💡';
            spokenReminder = '答对了。大写锁定开着，按 Caps Lock 关掉就能打小写哦';
        } else if (reminderCause === 'shift') {
            message = '答对了! 小写字母不用按 Shift 哦 💡';
            spokenReminder = '答对了。小写字母不用按 Shift 哦';
        } else {
            message = messages[Math.floor(Math.random() * messages.length)];
        }
        this.ui.showFeedback(true, message);

        // 不识字的孩子也要能听到提醒；每个 episode 只提醒一次，避免盖住后面的表扬
        if (spokenReminder && this.state.soundEnabled) {
            this.speech.speak(spokenReminder, 'zh-CN', true);
        }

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

        // 下一题（带提醒时多留一点时间把话说完）
        clearTimeout(this.nextCharacterTimer);
        this.nextCharacterTimer = setTimeout(() => {
            this.nextCharacterTimer = null;
            this.nextCharacter();
        }, reminderCause ? 2600 : 1500);
    }

    handleIncorrectAnswer(input, caseHint = null) {
        this.state.resetStreak();
        this.mastery.record(this.masteryKey(), false);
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
        let message = messages[Math.floor(Math.random() * messages.length)];
        let spokenHint = '';
        if (caseHint === 'capslock') {
            message += ' 大写锁定开着哦';
            spokenHint = '大写锁定开着哦';
        } else if (caseHint === 'shift') {
            message += ' 小写不用按 Shift 哦';
            spokenHint = '小写不用按 Shift 哦';
        }
        this.ui.showFeedback(false, message);

        // 更新统计
        this.ui.updateStats(this.state);

        // 重新朗读；有修饰键提示时先播提示，再读字符，避免被 speakCharacter 的 cancel 吞掉
        clearTimeout(this.incorrectSpeakTimer);
        this.incorrectSpeakTimer = setTimeout(() => {
            this.incorrectSpeakTimer = null;
            if (spokenHint && this.state.soundEnabled) {
                this.speech.speak(spokenHint, 'zh-CN', true);
                this.incorrectSpeakTimer = setTimeout(() => {
                    this.incorrectSpeakTimer = null;
                    this.speakCurrentCharacter();
                }, 2000);
            } else {
                this.speakCurrentCharacter();
            }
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

// ===== 单词歌曲播放器 =====
// 用 Web Audio 合成童谣旋律做伴奏，同时用语音逐句念出歌词
class SongPlayer {
    constructor(game) {
        this.game = game;
        this.isPlaying = false;
        this.token = 0; // 每次播放递增，用于让被打断的旧播放自行退出
    }

    get config() {
        return CONFIG.modes.spelling.song;
    }

    toggle() {
        if (this.isPlaying) {
            this.stop();
        } else {
            this.play();
        }
    }

    // 按单词类别生成讲这个单词的童谣歌词，最后一句是中文释义
    buildLyrics(wordData) {
        const { word, zh } = wordData;
        const key = word.toLowerCase();
        const { categories, templates } = this.config;

        const category = Object.keys(categories).find(name => categories[name].includes(key)) || 'thing';
        const template = templates[category] || templates.thing;
        const lower = word.toLowerCase();

        return [
            ...template(word, lower).map(text => ({ text, lang: 'en-US' })),
            { text: zh, lang: 'zh-CN' }
        ];
    }

    async play() {
        if (!this.game.state.soundEnabled) {
            this.game.ui.showFeedback(false, '先打开 🔊 声音，才能听歌曲哦');
            return;
        }

        const wordData = this.game.spelling.currentWordData;
        if (!wordData) return;

        this.stop();
        const token = ++this.token;
        this.isPlaying = true;
        this.syncButton();

        const { tempo, gain, phrases } = this.config;
        const lines = this.buildLyrics(wordData);
        // 唱得更慢、音调更高，听起来更像在唱
        const songRate = Math.max(0.5, this.game.speech.rate * 0.8);
        const songPitch = 1.5;

        try {
            // 旋律句与歌词句交替：弹一句调子 → 唱一句词
            for (let i = 0; i < lines.length; i++) {
                const phrase = phrases[i % phrases.length];
                const duration = this.game.audio.playMelody(phrase, { tempo, gain });
                if (duration) {
                    await this.delay(duration * 0.85);
                }
                if (token !== this.token) return; // 已被 stop 打断

                await this.game.speech.speak(lines[i].text, lines[i].lang, false, songRate, songPitch);
                if (token !== this.token) return;

                await this.delay(150);
                if (token !== this.token) return;
            }

            // 尾声：再弹一句旋律收尾
            const outro = this.game.audio.playMelody(phrases[0], { tempo, gain });
            if (outro) {
                await this.delay(outro);
            }
        } finally {
            if (token === this.token) {
                this.stop();
            }
        }
    }

    stop() {
        this.token++;
        this.game.audio.stopMelody();
        if (this.game.speech.synthesis) {
            this.game.speech.synthesis.cancel();
        }
        this.isPlaying = false;
        this.syncButton();
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    syncButton() {
        const btn = document.querySelector('.song-btn');
        if (!btn) return;

        btn.textContent = this.isPlaying ? '⏹️' : '🎵';
        btn.classList.toggle('playing', this.isPlaying);
        btn.setAttribute('aria-label', this.isPlaying ? '停止单词儿歌' : '播放单词儿歌');
    }
}

// ===== 拼写模式 =====
class SpellingMode {
    constructor(game) {
        this.game = game;
        this.currentWordKey = '';
        this.currentWordData = null;
        this.currentInput = '';
        this.showWord = false;   // 默认隐藏，先让孩子回忆
        this.revealCount = 1;    // 已揭示的字母数（答错逐步增加）
        this.wrongCount = 0;
        this.nextWordTimer = null;
        this.isActive = false;
    }

    cleanup() {
        this.game.songPlayer.stop();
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

    // 按掌握情况选词：优先复现答错过的词，并按已掌握数量逐步解锁更难的等级
    pickWordKey() {
        const words = CONFIG.modes.spelling.words;
        const allKeys = Object.keys(words);

        const masteredCount = this.game.mastery.masteredCount(allKeys);
        const unlockedLevel = masteredCount >= 18 ? 3 : (masteredCount >= 8 ? 2 : 1);

        const pool = allKeys.filter(key => (words[key].level || 1) <= unlockedLevel);
        return this.game.mastery.pickItem(pool.length ? pool : allKeys);
    }

    nextWord() {
        // 切词时停止上一首歌
        this.game.songPlayer.stop();

        this.currentWordKey = this.pickWordKey();
        this.currentWordData = CONFIG.modes.spelling.words[this.currentWordKey];
        this.currentInput = '';
        this.wrongCount = 0;
        this.revealCount = 1;

        // 显示单词、图片和拼写框
        this.game.ui.updateSpellingWord(this.currentWordKey, this.showWord, this.revealCount);
        this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);

        // 新单词出现时朗读：先中文，再英文
        this.speakNewWord();
    }

    async speakNewWord() {
        // 朗读新单词会打断正在播放的歌曲
        this.game.songPlayer.stop();

        if (!this.game.state.soundEnabled) return;

        const { word, zh } = this.currentWordData;
        const delays = CONFIG.modes.spelling.delays?.speakDelay || 500;

        // 先读中文翻译
        await this.game.speech.speak(zh, 'zh-CN', true);
        await this.delay(delays);

        // 再读英文单词
        await this.game.speech.speak(word, 'en-US', false);
        await this.delay(delays);

        // 最后拼读：开启字母音时读字母音，孩子能顺着音拼出单词
        const spellings = this.game.speech.phonicsSpelling(word, this.game.state.phonicsEnabled);
        await this.game.speech.speak(spellings, 'en-US', false);
        await this.delay(delays);

        // 再读一遍完整单词，示范把音连起来
        await this.game.speech.speak(word, 'en-US', false);
    }

    speakWord() {
        if (this.game.state.soundEnabled) {
            const { word } = this.currentWordData;
            this.game.speech.speak(word, 'en-US', true);
        }
    }

    toggleWordDisplay() {
        this.showWord = !this.showWord;
        this.game.ui.updateSpellingWord(this.currentWordKey, this.showWord, this.revealCount);
        this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);
    }

    toggleSong() {
        this.game.songPlayer.toggle();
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
        this.game.mastery.record(this.currentWordKey, true);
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

    // 三级支架：先看键盘 → 多揭示一个字母 → 给完整答案并入复练队列
    handleIncorrectInput() {
        this.wrongCount++;
        // 计入一次尝试并中断连击，否则正确率会一直显示 100%
        this.game.state.resetStreak();
        this.game.ui.updateStats(this.game.state);

        if (this.game.state.soundEnabled) {
            this.game.audio.playErrorSound();
        }

        const word = this.currentWordData.word;
        const expectedChar = word[this.currentInput.length];

        if (this.wrongCount === 1) {
            // 第一层：只引导孩子自己找键位，不直接给答案
            this.game.highlightKey(expectedChar);
            this.game.ui.showFeedback(false, '再看看键盘，是哪个字母呢? 💡');
            return;
        }

        if (this.wrongCount === 2) {
            // 第二层：多揭示一个字母
            this.revealCount = Math.min(2, word.length);
            this.refreshWordDisplay();
            this.game.ui.showFeedback(false, `前两个字母是 ${word.slice(0, 2)} 🤔`);
            if (this.game.state.soundEnabled) {
                this.game.speech.speak(word.slice(0, 2).split('').join(', '), 'en-US', false);
            }
            return;
        }

        // 第三层：给出完整答案，并标记为需要复练
        this.revealCount = word.length;
        this.refreshWordDisplay();
        this.game.mastery.record(this.currentWordKey, false);
        this.game.ui.showFeedback(false, `没关系，是 ${word}，等下再练一次 💪`);
        if (this.game.state.soundEnabled) {
            this.game.speech.speak(word, 'en-US', false);
        }
    }

    refreshWordDisplay() {
        this.game.ui.updateSpellingWord(this.currentWordKey, this.showWord, this.revealCount);
        this.game.ui.updateSpellingInput(this.currentWordData.word.toLowerCase(), this.currentInput);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
