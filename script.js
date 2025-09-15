// script.js
// 创建飘落的树叶动画
function createFallingLeaves() {
    const symbols = ['🍃', '🍂', '🍀', '🌿', '🌳', '🌲'];
    const container = document.body;
    
    setInterval(() => {
        const leaf = document.createElement('div');
        leaf.className = 'tree-animation';
        leaf.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        
        // 随机位置和大小
        leaf.style.left = Math.random() * 100 + 'vw';
        leaf.style.fontSize = (Math.random() * 20 + 15) + 'px';
        leaf.style.opacity = Math.random() * 0.5 + 0.3;
        
        // 随机下落时间
        leaf.style.animationDuration = (Math.random() * 5 + 5) + 's';
        
        container.appendChild(leaf);
        
        // 移除元素以避免内存泄漏
        setTimeout(() => {
            leaf.remove();
        }, 10000);
    }, 300);
}

// 音频控制相关变量
let forestAudio, forestSoundButton, volumeSlider, audioStatus;

// 初始化音频控制
function initAudioControls() {
    forestAudio = document.getElementById('forestAudio');
    forestSoundButton = document.getElementById('forestSound');
    volumeSlider = document.getElementById('volumeSlider');
    audioStatus = document.getElementById('audioStatus');
    
    if (forestAudio && forestSoundButton) {
        // 设置初始音量
        forestAudio.volume = volumeSlider ? volumeSlider.value : 0.7;

        // 音量控制
        if (volumeSlider) {
            volumeSlider.addEventListener('input', function() {
                forestAudio.volume = this.value;
                if (audioStatus) {
                    audioStatus.textContent = `音量已设置为: ${Math.round(this.value * 100)}%`;
                }
            });
        }

        // 森林音效按钮功能
        forestSoundButton.addEventListener('click', function() {
            if (forestAudio.paused) {
                forestAudio.play()
                    .then(() => {
                        forestSoundButton.textContent = '⏹ 停止森林音效';
                        if (audioStatus) {
                            audioStatus.textContent = '正在播放森林音效...';
                        }
                        forestSoundButton.style.background = '#388e3c';
                    })
                    .catch(error => {
                        if (audioStatus) {
                            audioStatus.textContent = '播放失败: ' + error.message;
                        }
                        console.error('播放失败:', error);
                    });
            } else {
                forestAudio.pause();
                forestSoundButton.textContent = '▶️ 播放森林音效';
                if (audioStatus) {
                    audioStatus.textContent = '已停止播放';
                }
                forestSoundButton.style.background = '#4caf50';
            }
        });
    }
}

// 树木卡片点击效果
function initTreeCardEffects() {
    document.querySelectorAll('.tree-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // 添加高亮效果
            this.style.boxShadow = '0 0 20px #4caf50';
            setTimeout(() => {
                this.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }, 1000);
        });
    });
}

// 页面加载完成后开始动画
window.addEventListener('load', function() {
    createFallingLeaves();
    
    // 添加页面加载动画
    const header = document.querySelector('.forest-header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            header.style.transition = 'all 1s ease';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // 初始化音频控制
    initAudioControls();
    
    // 初始化树木卡片效果
    initTreeCardEffects();
});

// 添加视差滚动效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.forest-header');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.backgroundPositionY = speed + 'px';
    }
});