// ==================== 配置数据 ====================

// 香调详细介绍配置
const FRAGRANCE_INFO = {
    'color1.png': {
        name: '茉莉花',
        top: '前调：晨露沾湿青草岸',
        mid: '中调：素白茉莉风中颤',
        base: '后调：檀香一缕入骨软'
    },
    'color2.png': {
        name: '雪松',
        top: '前调：橘皮辛辣破晓寒',
        mid: '中调：孤木挺立云崖畔',
        base: '后调：琥珀沉静大地宽'
    },
    'color3.png': {
        name: '桃子',
        top: '前调：柠檬与露珠共欢',
        mid: '中调：蜜桃果肉融春山',
        base: '后调：麝香暖甜绕指缠'
    },
    'color4.png': {
        name: '苹果',
        top: '前调：青皮冰脆溅齿凉',
        mid: '中调：红玉甘汁满喉香',
        base: '后调：雪松余烬藏清朗'
    },
    'color5.png': {
        name: '小苍兰',
        top: '前调：梨与柠檬酿微光',
        mid: '中调：苍兰摇曳白云乡',
        base: '后调：鸢尾麝月贴肤藏'
    }
};

const CONFIG = {
    themes: {
        artifact: [
            { 
                id: 'pipa', 
                name: '敦煌琵琶', 
                desc: '唐代乐器',
                carrier: 'scarf',
                image: 'assets/patterns/artifact-pipa.png'
            },
            { 
                id: 'beast', 
                name: '镇墓兽', 
                desc: '守护神兽',
                carrier: 'vase',
                image: 'assets/patterns/artifact-beast.png'
            },
            { 
                id: 'dream', 
                name: '《解梦图册页》', 
                desc: '古代绘画',
                carrier: 'phone',
                image: 'assets/patterns/artifact-dream.png'
            },
            { 
                id: 'god', 
                name: '神兽', 
                desc: '壁画神兽',
                carrier: 'perfume',
                image: 'assets/patterns/artifact-god.png'
            }
        ],
        pattern: [
            { 
                id: 'caisson', 
                name: '藻井纹', 
                desc: '洞窟顶部装饰',
                carrier: 'scarf',
                image: 'assets/patterns/pattern-caisson.png'
            },
            { 
                id: 'grass', 
                name: '卷草纹', 
                desc: '植物纹样',
                carrier: 'vase',
                image: 'assets/patterns/pattern-grass.png'
            },
            { 
                id: 'flower', 
                name: '宝相花纹', 
                desc: '莲花纹样',
                carrier: 'phone',
                image: 'assets/patterns/pattern-flower.png'
            },
            { 
                id: 'cloud', 
                name: '云气纹', 
                desc: '祥云纹样',
                carrier: 'perfume',
                image: 'assets/patterns/pattern-cloud.png'
            }
        ]
    },
    
    carriers: {
        scarf: {
            name: '丝巾',
            background: 'assets/carriers/carrier-scarf.png',
            colors: ['color1.png', 'color2.png', 'color3.png', 'color4.png', 'color5.png'],
            elements: ['elem1.png', 'elem2.png', 'elem3.png', 'elem4.png', 'elem5.png', 'elem6.png', 'elem7.png', 'elem8.png'],
            elementSymmetry: {
                elem1: false,
                elem2: true,
                elem3: true,
                elem4: false,
                elem5: false,
                elem6: false,
                elem7: true,
                elem8: false
            },
            canvasSize: { width: 600, height: 600 }
        },
        vase: {
            name: '花瓶',
            background: 'assets/carriers/carrier-vase.png',
            colors: ['color1.png', 'color2.png', 'color3.png', 'color4.png', 'color5.png'],
            elements: ['elem1.png', 'elem2.png', 'elem3.png', 'elem4.png', 'elem5.png', 'elem6.png', 'elem7.png', 'elem8.png'],
            elementSymmetry: {
                elem1: false,
                elem2: false,
                elem3: true,
                elem4: true,
                elem5: false,
                elem6: true,
                elem7: false,
                elem8: false
            },
            canvasSize: { width: 400, height: 600 }
        },
        phone: {
            name: '手机壳',
            background: 'assets/carriers/carrier-phone.png',
            colors: ['color1.png', 'color2.png', 'color3.png', 'color4.png', 'color5.png'],
            elements: ['elem1.png', 'elem2.png', 'elem3.png', 'elem4.png', 'elem5.png', 'elem6.png', 'elem7.png', 'elem8.png'],
            elementSymmetry: {
                elem1: false,
                elem2: false,
                elem3: false,
                elem4: false,
                elem5: false,
                elem6: true,
                elem7: false,
                elem8: false
            },
            canvasSize: { width: 400, height: 700 }
        },
        perfume: {
            name: '香水',
            background: 'assets/carriers/carrier-perfume.png',
            colors: ['color1.png', 'color2.png', 'color3.png', 'color4.png', 'color5.png'],
            elements: ['elem1.png', 'elem2.png', 'elem3.png', 'elem4.png', 'elem5.png', 'elem6.png', 'elem7.png', 'elem8.png'],
            elementSymmetry: {
                elem1: false,
                elem2: false,
                elem3: false,
                elem4: false,
                elem5: false,
                elem6: false,
                elem7: false,
                elem8: false
            },
            canvasSize: { width: 400, height: 600 }
        }
    }
};

// ==================== 全局应用状态 ====================
const APP = {
    currentPage: 'page-loading',
    currentTheme: null,
    currentPattern: null,
    currentCarrier: null,
    backgroundImage: null,
    elements: [],
    selectedElement: null,
    canvas: null,
    ctx: null,
    isDragging: false,
    lastTouch: { x: 0, y: 0 },
    initialDistance: 0,
    initialRotation: 0
};

// ==================== 页面加载初始化 ====================
window.addEventListener('load', function() {
    // 预加载资源
    setTimeout(() => {
        showPage('page-home');
        initCarousel();
        initBGM();
    }, 2000);
});

// ==================== 背景音乐控制 ====================
function initBGM() {
    const bgm = document.getElementById('bgm');
    bgm.volume = 0.3;
    
    // 用户交互后自动播放
    document.addEventListener('touchstart', function playBGM() {
        bgm.play().catch(err => console.log('音乐播放需要用户交互'));
        document.removeEventListener('touchstart', playBGM);
    }, { once: true });
}

// ==================== 页面跳转管理 ====================
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    APP.currentPage = pageId;
}

function goBack() {
    const backMap = {
        'page-theme': 'page-home',
        'page-pattern': 'page-theme',
        'page-edit': 'page-pattern',
        'page-result': 'page-edit'
    };
    if (backMap[APP.currentPage]) {
        showPage(backMap[APP.currentPage]);
    }
}

// ==================== 首页轮播图 ====================
function initCarousel() {
    const wrapper = document.getElementById('carouselWrapper');
    let currentIndex = 0;
    const totalImages = 4;
    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalImages;
        wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    }, 3000);
}

// ==================== 主题选择 ====================
function goToThemeSelect() {
    showPage('page-theme');
}

function selectTheme(themeType) {
    APP.currentTheme = themeType;
    showPage('page-pattern');
    initPatternList();
}

// ==================== 图案选择 ====================
function initPatternList() {
    const patterns = CONFIG.themes[APP.currentTheme];
    const list = document.getElementById('patternList');
    const preview = document.getElementById('patternPreviewImg');
    const desc = document.getElementById('patternDesc');
    
    list.innerHTML = '';
    
    // 默认选中第一个
    APP.currentPattern = patterns[0];
    APP.currentCarrier = patterns[0].carrier;
    preview.src = patterns[0].image;
    desc.textContent = `${patterns[0].name} - ${patterns[0].desc}`;
    
    patterns.forEach((pattern, index) => {
        const item = document.createElement('div');
        item.className = 'pattern-item' + (index === 0 ? ' active' : '');
        item.innerHTML = `<img src="${pattern.image}" alt="${pattern.name}">`;
        item.onclick = () => {
            document.querySelectorAll('.pattern-item').forEach(el => {
                el.classList.remove('active');
            });
            item.classList.add('active');
            
            APP.currentPattern = pattern;
            APP.currentCarrier = pattern.carrier;
            preview.src = pattern.image;
            desc.textContent = `${pattern.name} - ${pattern.desc}`;
        };
        list.appendChild(item);
    });
}

// ==================== 开始DIY ====================
function startDIY() {
    showPage('page-edit');
    initEditPage();
}

function initEditPage() {
    const carrierConfig = CONFIG.carriers[APP.currentCarrier];
    const canvas = document.getElementById('editCanvas');
    const ctx = canvas.getContext('2d');
    
    // 设置画布尺寸
    canvas.width = carrierConfig.canvasSize.width;
    canvas.height = carrierConfig.canvasSize.height;
    
    APP.canvas = canvas;
    APP.ctx = ctx;
    APP.elements = [];
    
    // 加载承载物背景
    const bg = new Image();
    bg.src = carrierConfig.background;
    bg.onload = () => drawCanvas();
    
    // 自动添加初始图案
    const initialPattern = new Image();
    initialPattern.src = APP.currentPattern.image;
    initialPattern.onload = () => {
        const element = {
            id: Date.now(),
            elemId: 'initial',
            image: initialPattern,
            x: canvas.width / 2,
            y: canvas.height / 2,
            width: 150,
            height: 150,
            rotation: 0,
            scale: 1
        };
        APP.elements.push(element);
        drawCanvas();
    };
    
    // 初始化元素列表和底色列表
    initElementList();
    initColorList();
    
    // 初始化触摸控制
    initTouchControls();
    
    // 香水场景：修改tab文字
    const colorTab = document.getElementById('colorTab');
    if (APP.currentCarrier === 'perfume') {
        colorTab.textContent = '选香调';
    } else {
        colorTab.textContent = '选底色';
    }
}

// ==================== 初始化元素列表 ====================
function initElementList() {
    const list = document.getElementById('elementList');
    const carrierConfig = CONFIG.carriers[APP.currentCarrier];
    list.innerHTML = '';
    
    carrierConfig.elements.forEach((elemFile, index) => {
        const item = document.createElement('div');
        item.className = 'element-item';
        item.innerHTML = `<img src="assets/elements/${APP.currentCarrier}/${elemFile}" alt="元素${index+1}">`;
        item.onclick = () => addElement(elemFile, `elem${index+1}`);
        list.appendChild(item);
    });
}

// ==================== 初始化底色列表 ====================
function initColorList() {
    const list = document.getElementById('colorList');
    const carrierConfig = CONFIG.carriers[APP.currentCarrier];
    list.innerHTML = '';
    
    carrierConfig.colors.forEach((colorFile, index) => {
        const item = document.createElement('div');
        item.className = 'color-item' + (index === 0 ? ' active' : '');
        item.innerHTML = `<img src="assets/backgrounds/${APP.currentCarrier}/${colorFile}" alt="底色${index+1}">`;
        item.onclick = () => changeBackgroundColor(colorFile, item);
        list.appendChild(item);
    });
}

// ==================== 切换选项卡 ====================
function switchTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    event.target.classList.add('active');
    document.getElementById(tabName + 'Content').classList.add('active');
}

// ==================== 添加元素 ====================
function addElement(elemFile, elemId) {
    const img = new Image();
    img.src = `assets/elements/${APP.currentCarrier}/${elemFile}`;
    img.onload = () => {
        const carrierConfig = CONFIG.carriers[APP.currentCarrier];
        const isSymmetric = carrierConfig.elementSymmetry[elemId];
        
        // 添加主元素
        const element = {
            id: Date.now(),
            elemId: elemId,
            image: img,
            x: APP.canvas.width / 2,
            y: APP.canvas.height / 2,
            width: 100,
            height: 100,
            rotation: 0,
            scale: 1,
            isMain: true
        };
        APP.elements.push(element);
        
        // 如果是对称元素，添加镜像元素
        if (isSymmetric) {
            const mirrorElement = {
                id: Date.now() + 1,
                elemId: elemId,
                image: img,
                x: APP.canvas.width / 2,
                y: APP.canvas.height / 2,
                width: 100,
                height: 100,
                rotation: 0,
                scale: 1,
                isMain: false,
                mainId: element.id
            };
            APP.elements.push(mirrorElement);
        }
        
        drawCanvas();
    };
}

// ==================== 更换底色/香调 ====================
function changeBackgroundColor(colorFile, itemEl) {
    document.querySelectorAll('.color-item').forEach(el => {
        el.classList.remove('active');
    });
    itemEl.classList.add('active');
    
    // 加载底色/香调图片
    const bgImage = new Image();
    bgImage.src = `assets/backgrounds/${APP.currentCarrier}/${colorFile}`;
    bgImage.onload = () => {
        APP.backgroundImage = bgImage;
        drawCanvas();
        
        // 如果是香水场景，显示香调介绍
        if (APP.currentCarrier === 'perfume') {
            const fragranceDesc = document.getElementById('fragranceDesc');
            const info = FRAGRANCE_INFO[colorFile];
            
            if (info) {
                fragranceDesc.innerHTML = `
                    <div class="fragrance-name">${info.name}</div>
                    <div class="fragrance-notes">
                        <div>${info.top}</div>
                        <div>${info.mid}</div>
                        <div>${info.base}</div>
                    </div>
                `;
                fragranceDesc.style.display = 'block';
                setTimeout(() => {
                    fragranceDesc.style.opacity = '1';
                }, 50);
            }
        }
    };
}

// ==================== 绘制画布 ====================
function drawCanvas() {
    const ctx = APP.ctx;
    const canvas = APP.canvas;
    const carrierConfig = CONFIG.carriers[APP.currentCarrier];
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 1. 绘制底色图片（如果有）
    if (APP.backgroundImage && APP.backgroundImage.complete) {
        ctx.drawImage(APP.backgroundImage, 0, 0, canvas.width, canvas.height);
    }
    
    // 2. 绘制承载物背景
    const bg = new Image();
    bg.src = carrierConfig.background;
    if (bg.complete) {
        ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
    }
    
    // 3. 绘制所有元素
    APP.elements.forEach(element => {
        ctx.save();
        ctx.translate(element.x, element.y);
        ctx.rotate(element.rotation * Math.PI / 180);
        ctx.scale(element.scale, element.scale);
        
        // 镜像元素水平翻转
        if (!element.isMain) {
            ctx.scale(-1, 1);
        }
        
        ctx.drawImage(
            element.image,
            -element.width / 2,
            -element.height / 2,
            element.width,
            element.height
        );
        
        // 选中状态显示边框
        if (APP.selectedElement && APP.selectedElement.id === element.id) {
            ctx.strokeStyle = '#D4AF37';
            ctx.lineWidth = 3;
            ctx.strokeRect(
                -element.width / 2,
                -element.height / 2,
                element.width,
                element.height
            );
        }
        
        ctx.restore();
    });
}

// ==================== 触摸控制 ====================
function initTouchControls() {
    const canvas = APP.canvas;
    
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('touchend', handleTouchEnd);
}

function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = APP.canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    
    // 检测点击的元素
    APP.selectedElement = null;
    for (let i = APP.elements.length - 1; i >= 0; i--) {
        const elem = APP.elements[i];
        if (isPointInElement(x, y, elem)) {
            APP.selectedElement = elem;
            APP.isDragging = true;
            APP.lastTouch = { x, y };
            break;
        }
    }
    
    // 双指操作
    if (e.touches.length === 2 && APP.selectedElement) {
        const touch1 = e.touches[0];
        const touch2 = e.touches[1];
        APP.initialDistance = getDistance(touch1, touch2);
        APP.initialRotation = getAngle(touch1, touch2);
    }
    
    drawCanvas();
}

function handleTouchMove(e) {
    e.preventDefault();
    if (!APP.selectedElement) return;
    
    const rect = APP.canvas.getBoundingClientRect();
    
    if (e.touches.length === 1 && APP.isDragging) {
        // 单指拖动
        const touch = e.touches[0];
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        
        const dx = x - APP.lastTouch.x;
        const dy = y - APP.lastTouch.y;
        
        APP.selectedElement.x += dx;
        APP.selectedElement.y += dy;
        
        // 同步镜像元素位置
        const mirror = APP.elements.find(e => e.mainId === APP.selectedElement.id);
        if (mirror) {
            mirror.x = APP.canvas.width - APP.selectedElement.x;
            mirror.y = APP.selectedElement.y;
        }
        
        APP.lastTouch = { x, y };
        
    } else if (e.touches.length === 2) {
        // 双指缩放和旋转
        const touch1 = e.touches[0];
        const touch2 = e.touches[1];
        
        const currentDistance = getDistance(touch1, touch2);
        const currentRotation = getAngle(touch1, touch2);
        
        const scaleChange = currentDistance / APP.initialDistance;
        const rotationChange = currentRotation - APP.initialRotation;
        
        APP.selectedElement.scale *= scaleChange;
        APP.selectedElement.rotation += rotationChange;
        
        // 同步镜像元素
        const mirror = APP.elements.find(e => e.mainId === APP.selectedElement.id);
        if (mirror) {
            mirror.scale = APP.selectedElement.scale;
            mirror.rotation = -APP.selectedElement.rotation; // 镜像旋转
        }
        
        APP.initialDistance = currentDistance;
        APP.initialRotation = currentRotation;
    }
    
    drawCanvas();
}

function handleTouchEnd(e) {
    APP.isDragging = false;
}

// ==================== 工具函数 ====================
function isPointInElement(x, y, elem) {
    const dx = x - elem.x;
    const dy = y - elem.y;
    const rotatedX = dx * Math.cos(-elem.rotation * Math.PI / 180) - dy * Math.sin(-elem.rotation * Math.PI / 180);
    const rotatedY = dx * Math.sin(-elem.rotation * Math.PI / 180) + dy * Math.cos(-elem.rotation * Math.PI / 180);
    
    return Math.abs(rotatedX) < elem.width * elem.scale / 2 && 
           Math.abs(rotatedY) < elem.height * elem.scale / 2;
}

function getDistance(touch1, touch2) {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
}

function getAngle(touch1, touch2) {
    return Math.atan2(touch2.clientY - touch1.clientY, touch2.clientX - touch1.clientX) * 180 / Math.PI;
}

// ==================== 完成DIY ====================
function finishDIY() {
    const resultCanvas = document.getElementById('resultCanvas');
    const resultCtx = resultCanvas.getContext('2d');
    
    // 复制编辑画布到结果画布
    resultCanvas.width = APP.canvas.width;
    resultCanvas.height = APP.canvas.height;
    resultCtx.drawImage(APP.canvas, 0, 0);
    
    showPage('page-result');
}

function goToEdit() {
    showPage('page-edit');
}

function goToHome() {
    APP.currentTheme = null;
    APP.currentPattern = null;
    APP.currentCarrier = null;
    APP.backgroundImage = null;
    APP.elements = [];
    APP.selectedElement = null;
    
    // 隐藏香调介绍
    const fragranceDesc = document.getElementById('fragranceDesc');
    fragranceDesc.style.display = 'none';
    fragranceDesc.style.opacity = '0';
    
    showPage('page-home');
}