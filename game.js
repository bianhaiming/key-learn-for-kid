// ===== 游戏配置 =====
const CONFIG = {
    letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
    numbers: '0123456789'.split(''),
    modes: {
        letters: { name: '大写字母', items: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('') },
        lowercase: { name: '小写字母', items: 'abcdefghijklmnopqrstuvwxyz'.split('') },
        numbers: { name: '数字', items: '0123456789'.split('') },
        mixed: { name: '混合', items: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.split('') },
        spelling: {
            name: '拼写', items: [
                'APPLE', 'BANANA', 'CAT', 'DOG', 'EGG', 'FISH', 'GIRAFFE', 'HOUSE', 'ICE', 'JUMP', 'KITE', 'LION', 'MOON', 'NEST', 'ORANGE', 'PANDA', 'QUEEN', 'RABBIT', 'SUN', 'TIGER', 'UMBRELLA', 'VAN', 'WHALE', 'XYLOPHONE', 'YACHT', 'ZEBRA',
                'RED', 'BLUE', 'GREEN', 'YELLOW', 'PINK', 'PURPLE', 'BLACK', 'WHITE',
                'MILK', 'WATER', 'BREAD', 'CAKE', 'PIZZA', 'APPLE', 'GRAPE', 'PEAR'
            ]
        }
    },
    sounds: {
        enabled: true,
        speechRate: 0.8 // 语速: 0.5(慢) - 1.0(正常) - 2.0(快)
    },
    achievements: {
        milestone: 10 // 每10个正确答案显示成就
    },
    // 简化的笔画路径数据 (0-100 坐标系)
    strokeData: {
        'A': ['M 50 10 L 20 90', 'M 50 10 L 80 90', 'M 35 55 L 65 55'],
        'B': ['M 30 10 L 30 90', 'M 30 10 C 70 10, 70 50, 30 50', 'M 30 50 C 75 50, 75 90, 30 90'],
        'C': ['M 70 20 C 30 20, 30 80, 70 80'],
        'D': ['M 30 10 L 30 90', 'M 30 10 C 80 10, 80 90, 30 90'],
        'E': ['M 30 10 L 30 90', 'M 30 10 L 70 10', 'M 30 50 L 60 50', 'M 30 90 L 70 90'],
        'F': ['M 30 10 L 30 90', 'M 30 10 L 70 10', 'M 30 50 L 60 50'],
        'G': ['M 70 20 C 30 20, 30 80, 70 80 L 70 50 L 50 50'],
        'H': ['M 30 10 L 30 90', 'M 70 10 L 70 90', 'M 30 50 L 70 50'],
        'I': ['M 50 10 L 50 90', 'M 30 10 L 70 10', 'M 30 90 L 70 90'],
        'J': ['M 30 10 L 70 10', 'M 50 10 L 50 80 C 50 95, 20 95, 20 80'],
        'K': ['M 30 10 L 30 90', 'M 70 10 L 30 50', 'M 30 50 L 70 90'],
        'L': ['M 30 10 L 30 90 L 70 90'],
        'M': ['M 20 90 L 20 10 L 50 50 L 80 10 L 80 90'],
        'N': ['M 30 90 L 30 10 L 70 90 L 70 10'],
        'O': ['M 50 10 C 15 10, 15 90, 50 90 C 85 90, 85 10, 50 10'],
        'P': ['M 30 10 L 30 90', 'M 30 10 C 70 10, 70 50, 30 50'],
        'Q': ['M 50 10 C 15 10, 15 90, 50 90 C 85 90, 85 10, 50 10', 'M 60 70 L 80 90'],
        'R': ['M 30 10 L 30 90', 'M 30 10 C 70 10, 70 50, 30 50', 'M 30 50 L 70 90'],
        'S': ['M 70 20 C 30 20, 30 50, 50 50 C 70 50, 70 80, 30 80'],
        'T': ['M 50 10 L 50 90', 'M 20 10 L 80 10'],
        'U': ['M 30 10 L 30 70 C 30 95, 70 95, 70 70 L 70 10'],
        'V': ['M 20 10 L 50 90 L 80 10'],
        'W': ['M 10 10 L 30 90 L 50 40 L 70 90 L 90 10'],
        'X': ['M 30 10 L 70 90', 'M 70 10 L 30 90'],
        'Y': ['M 20 10 L 50 50 L 80 10', 'M 50 50 L 50 90'],
        'Z': ['M 20 20 L 80 20 L 20 80 L 80 80'],
        '0': ['M 50 10 C 20 10, 20 90, 50 90 C 80 90, 80 10, 50 10'],
        '1': ['M 40 20 L 50 10 L 50 90', 'M 30 90 L 70 90'],
        '2': ['M 30 30 C 30 10, 70 10, 70 40 L 30 90 L 70 90'],
        '3': ['M 30 20 C 70 20, 70 45, 45 45 C 75 45, 75 80, 30 80'],
        '4': ['M 60 10 L 20 60 L 80 60', 'M 60 10 L 60 90'],
        '5': ['M 70 10 L 30 10 L 30 50 C 70 50, 70 90, 30 90'],
        '6': ['M 70 20 C 30 20, 30 90, 50 90 C 70 90, 70 55, 30 55'],
        '7': ['M 20 10 L 80 10 L 40 90'],
        '8': ['M 50 50 C 15 50, 15 10, 50 10 C 85 10, 85 50, 50 50 C 15 50, 15 90, 50 90 C 85 90, 85 50, 50 50'],
        '9': ['M 30 80 C 70 80, 70 10, 50 10 C 30 10, 30 45, 70 45'],
        'a': ['M 70 40 C 70 20, 30 20, 30 50 C 30 80, 70 80, 70 60', 'M 70 40 L 70 90'],
        'b': ['M 30 10 L 30 90', 'M 30 50 C 70 50, 70 90, 30 90'],
        'c': ['M 70 50 C 30 50, 30 90, 70 90'],
        'd': ['M 70 10 L 70 90', 'M 70 50 C 30 50, 30 90, 70 90'],
        'e': ['M 30 70 L 75 70 C 75 40, 30 40, 30 70 C 30 95, 75 95, 75 85'],
        'f': ['M 70 15 C 70 5, 40 5, 40 20 L 40 90', 'M 25 45 L 60 45'],
        'g': ['M 70 50 C 70 30, 30 30, 30 55 C 30 80, 70 80, 70 50', 'M 70 50 L 70 95 C 70 110, 30 110, 30 100'],
        'h': ['M 30 10 L 30 90', 'M 30 50 C 70 50, 70 90, 70 90 L 70 90'],
        'i': ['M 50 35 L 50 90', 'M 48 15 A 2 2 0 1 1 52 15 A 2 2 0 1 1 48 15'],
        'j': ['M 60 35 L 60 90 C 60 110, 25 110, 25 100', 'M 58 15 A 2 2 0 1 1 62 15 A 2 2 0 1 1 58 15'],
        'k': ['M 30 10 L 30 90', 'M 65 40 L 30 65', 'M 40 65 L 65 90'],
        'l': ['M 50 10 L 50 90'],
        'm': ['M 20 40 L 20 90', 'M 20 50 C 45 40, 45 90, 45 90', 'M 45 50 C 75 40, 75 90, 75 90'],
        'n': ['M 30 40 L 30 90', 'M 30 50 C 70 40, 70 90, 70 90'],
        'o': ['M 50 50 C 25 50, 25 90, 50 90 C 75 90, 75 50, 50 50'],
        'p': ['M 30 40 L 30 110', 'M 30 55 C 70 50, 70 90, 30 95'],
        'q': ['M 70 40 L 70 110', 'M 70 55 C 30 50, 30 90, 70 95'],
        'r': ['M 30 40 L 30 90', 'M 30 60 C 50 40, 70 50, 70 50'],
        's': ['M 65 50 C 35 45, 35 65, 50 70 C 65 75, 65 95, 35 90'],
        't': ['M 45 15 L 45 80 C 45 95, 70 95, 70 85', 'M 25 40 L 65 40'],
        'u': ['M 30 40 L 30 80 C 30 95, 65 95, 65 80 L 65 40', 'M 65 70 L 65 90'],
        'v': ['M 25 40 L 50 90 L 75 40'],
        'w': ['M 15 40 L 30 90 L 50 50 L 70 90 L 85 40'],
        'x': ['M 30 45 L 70 85', 'M 70 45 L 30 85'],
        'y': ['M 30 40 L 50 90 L 70 40', 'M 50 90 L 35 110'],
        'z': ['M 30 45 L 70 45 L 30 85 L 70 85']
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
        this.initAudioContext();
    }

    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported', e);
        }
    }

    // 播放成功音效
    playSuccessSound() {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // 欢快的上升音调
        oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2); // G5

        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.4);
    }

    // 播放错误音效
    playErrorSound() {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // 柔和的提示音
        oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
        oscillator.frequency.setValueAtTime(250, this.audioContext.currentTime + 0.1);

        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }

    // 播放成就音效
    playAchievementSound() {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // 胜利音效
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        let time = this.audioContext.currentTime;

        notes.forEach((freq, index) => {
            oscillator.frequency.setValueAtTime(freq, time + index * 0.15);
        });

        oscillator.type = 'square';
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.8);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.8);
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

    /**
     * 朗读文本
     * @param {string} text 朗读内容
     * @param {string} lang 语言 ('zh-CN' 或 'en-US')
     * @param {boolean} cancelCurrent 是否取消当前正在播放的
     * @returns {Promise} 播放完成时 resolve
     */
    speak(text, lang = 'zh-CN', cancelCurrent = false) {
        return new Promise((resolve) => {
            if (!this.synthesis) {
                resolve();
                return;
            }

            if (cancelCurrent) {
                this.synthesis.cancel();
            }

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = this.rate;
            utterance.pitch = 1.2;
            utterance.volume = 1.0;

            // 根据语言选择最合适的语音
            const matchedVoices = this.voices.filter(v => v.lang.replace('_', '-').includes(lang));
            if (matchedVoices.length > 0) {
                const localVoice = matchedVoices.find(v => v.localService) || matchedVoices[0];
                utterance.voice = localVoice;
            }

            // 防止垃圾回收
            this.utteranceQueue.push(utterance);
            if (this.utteranceQueue.length > 10) this.utteranceQueue.shift();

            const timer = setTimeout(() => {
                console.warn('Speech timeout for:', text);
                resolve();
            }, 5000); // 5秒安全超时

            utterance.onstart = () => {
                console.log('Speech started:', text);
            };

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
            // 等待一小会儿让系统完全停止
            await new Promise(r => setTimeout(r, 100));
        }

        this.isSpeaking = true;

        try {
            if (/[a-zA-Z]/.test(char)) {
                const isLower = char === char.toLowerCase() && char !== char.toUpperCase();
                const prefix = isLower ? '小写字母' : '大写字母';

                await this.speak(`${prefix} ${char}`, 'zh-CN');
                // 增加一个小停顿，让两个语种之间更有层次感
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
        this.elements.characterDisplay.textContent = char;
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');

        // 如果是小写字母,添加类以便调整大小
        if (char === char.toLowerCase() && char !== char.toUpperCase()) {
            this.elements.characterDisplay.classList.add('lowercase');
        }

        this.elements.characterDisplay.style.animation = 'none';

        // 清空并隐藏 SVG
        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'none';

        setTimeout(() => {
            this.elements.characterDisplay.style.animation = 'character-entrance 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 10);
    }

    updateSpellingWord(word) {
        this.elements.characterDisplay.textContent = '';
        this.elements.characterDisplay.classList.remove('dimmed', 'lowercase');
        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'none';

        // 创建拼写容器
        let container = this.elements.characterDisplay.querySelector('.spelling-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'spelling-container';
            this.elements.characterDisplay.appendChild(container);
        }
        container.innerHTML = '';

        word.split('').forEach((char, index) => {
            const charEl = document.createElement('div');
            charEl.className = 'spelling-char';
            charEl.dataset.index = index;
            container.appendChild(charEl);
        });
    }

    updateSpellingInput(word, currentInput) {
        const container = this.elements.characterDisplay.querySelector('.spelling-container');
        if (!container) return;

        const charEls = container.querySelectorAll('.spelling-char');
        charEls.forEach((el, index) => {
            const char = word[index];
            const inputChar = currentInput[index];

            if (inputChar) {
                el.textContent = inputChar;
                el.classList.add('filled');
                el.classList.remove('current');
            } else if (index === currentInput.length) {
                el.textContent = '';
                el.classList.remove('filled');
                el.classList.add('current');
            } else {
                el.textContent = '';
                el.classList.remove('filled', 'current');
            }
        });
    }

    updateHint(char) {
        const isLower = char === char.toLowerCase() && char !== char.toUpperCase();
        if (isLower) {
            this.elements.hintBadge.textContent = char.toUpperCase();
            this.elements.hintBadge.classList.add('show');
        } else {
            this.elements.hintBadge.classList.remove('show');
        }
    }

    drawWritingAnimation(char) {
        const paths = CONFIG.strokeData[char];
        if (!paths) return;

        this.elements.writingSvg.innerHTML = '';
        this.elements.writingSvg.style.display = 'block';
        this.elements.characterDisplay.classList.add('dimmed');

        paths.forEach((pathData, index) => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pathData);
            path.setAttribute("class", "stroke-path");

            // 计算路径长度以便进行精确动画 (虽然 CSS 1000 也能工作)
            // 这里我们设置一个大概的延迟,让笔画一个接一个出现
            path.style.animationDelay = `${index * 1.5}s`;

            this.elements.writingSvg.appendChild(path);

            // 触发动画
            setTimeout(() => {
                path.classList.add('animate');
            }, 50);
        });

        // 动画结束后几秒恢复
        const totalDuration = paths.length * 1500 + 1000;
        setTimeout(() => {
            this.elements.characterDisplay.classList.remove('dimmed');
            this.elements.writingSvg.style.display = 'none';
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

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadVoices();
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
        // 模式切换
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.changeMode(e.target.dataset.mode);
            });
        });

        // 音效开关
        document.getElementById('soundToggle').addEventListener('click', () => {
            this.toggleSound();
        });

        // 语速控制
        document.getElementById('speedControl').addEventListener('click', () => {
            this.cycleSpeed();
        });

        // 重复播放
        document.getElementById('speakBtn').addEventListener('click', () => {
            this.speakCurrentCharacter();
        });

        // 键盘输入
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });

        // 开始按钮
        document.getElementById('startBtn').addEventListener('click', () => {
            this.startGame();
        });
    }

    startGame() {
        document.getElementById('welcomeOverlay').classList.add('hidden');
        this.nextCharacter();
    }

    changeMode(mode) {
        this.state.currentMode = mode;

        // 更新按钮状态
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

        this.nextCharacter();
    }

    toggleSound() {
        this.state.soundEnabled = !this.state.soundEnabled;
        const btn = document.getElementById('soundToggle');
        btn.textContent = this.state.soundEnabled ? '🔊' : '🔇';
        btn.classList.toggle('muted');
    }

    cycleSpeed() {
        const speeds = [0.6, 0.8, 1.0];
        const speedEmojis = ['🐢', '🚶', '🏃'];
        const currentIndex = speeds.indexOf(this.state.speechRate);
        const nextIndex = (currentIndex + 1) % speeds.length;

        this.state.speechRate = speeds[nextIndex];
        this.speech.setRate(speeds[nextIndex]);

        document.getElementById('speedControl').textContent = speedEmojis[nextIndex];
    }

    nextCharacter() {
        if (this.state.currentMode === 'spelling') {
            this.spelling.start();
            return;
        }

        const items = CONFIG.modes[this.state.currentMode].items;
        const randomIndex = Math.floor(Math.random() * items.length);
        this.state.currentCharacter = items[randomIndex];

        this.ui.updateCharacter(this.state.currentCharacter);
        this.ui.updateHint(this.state.currentCharacter);

        // 延迟显示书写动画,让入口动画先完成
        setTimeout(() => {
            this.ui.drawWritingAnimation(this.state.currentCharacter);
        }, 800);

        this.speakCurrentCharacter();
    }

    speakCurrentCharacter() {
        if (this.state.soundEnabled) {
            if (this.state.currentMode === 'spelling') {
                this.spelling.speakWord();
            } else {
                this.speech.speakCharacter(this.state.currentCharacter);
            }
        }
    }

    handleKeyPress(e) {
        // 忽略特殊键
        if (e.ctrlKey || e.altKey || e.metaKey || e.key.length > 1) {
            return;
        }

        const input = e.key;

        if (this.state.currentMode === 'spelling') {
            this.spelling.handleInput(input);
            return;
        }

        const expected = this.state.currentCharacter.toLowerCase();

        if (input.toLowerCase() === expected) {
            this.handleCorrectAnswer();
        } else {
            this.handleIncorrectAnswer(input);
        }
    }

    handleCorrectAnswer() {
        this.state.incrementScore();

        // 播放音效
        if (this.state.soundEnabled) {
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

        // 播放音效
        if (this.state.soundEnabled) {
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

        // 重置星星
        this.state.resetStars();
        this.ui.updateStars(0);
    }
}

// ===== 初始化游戏 =====
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});

// ===== 扩展接口:为未来的拼读功能预留 =====
class SpellingMode {
    constructor(game) {
        this.game = game;
        this.currentWord = '';
        this.currentInput = '';
    }

    start() {
        this.nextWord();
    }

    nextWord() {
        const items = CONFIG.modes.spelling.items;
        this.currentWord = items[Math.floor(Math.random() * items.length)];
        this.currentInput = '';

        this.game.ui.updateSpellingWord(this.currentWord);
        this.game.ui.updateSpellingInput(this.currentWord, this.currentInput);
        this.speakWord();
    }

    speakWord() {
        if (this.game.state.soundEnabled) {
            this.game.speech.speakWord(this.currentWord);
        }
    }

    handleInput(char) {
        const expectedChar = this.currentWord[this.currentInput.length].toLowerCase();

        if (char.toLowerCase() === expectedChar) {
            this.currentInput += this.currentWord[this.currentInput.length];
            this.game.ui.updateSpellingInput(this.currentWord, this.currentInput);

            if (this.game.state.soundEnabled) {
                this.game.audio.playSuccessSound();
            }

            if (this.currentInput.length === this.currentWord.length) {
                this.handleWordComplete();
            }
        } else {
            this.handleIncorrectInput();
        }
    }

    handleWordComplete() {
        this.game.state.incrementScore(5); // 单词奖励更多分
        this.game.ui.updateStats(this.game.state);
        this.game.ui.triggerSuccessEffect();

        const messages = ['做得好!', '拼写正确!', '太棒了!', '你真聪明!'];
        this.game.ui.showFeedback(true, messages[Math.floor(Math.random() * messages.length)]);

        setTimeout(() => {
            this.nextWord();
        }, 2000);
    }

    handleIncorrectInput() {
        this.game.state.resetStreak();
        this.game.ui.updateStats(this.game.state);

        if (this.game.state.soundEnabled) {
            this.game.audio.playErrorSound();
        }

        this.game.ui.showFeedback(false, `不对哦, 下一个字母是 ${this.currentWord[this.currentInput.length]}`);

        setTimeout(() => {
            this.speakWord();
        }, 1000);
    }
}
