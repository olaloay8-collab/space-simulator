// Custom Cursor Logic
const cursorDot = document.getElementById('cursor-dot');
const cursorCircle = document.getElementById('cursor-circle');

window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    
    // Slight delay for circle
    setTimeout(() => {
        cursorCircle.style.left = e.clientX + 'px';
        cursorCircle.style.top = e.clientY + 'px';
    }, 50);
});

document.querySelectorAll('button, select, .planet-card, .quiz-option').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorCircle.style.width = '60px';
        cursorCircle.style.height = '60px';
        cursorCircle.style.borderColor = 'var(--cyan)';
        cursorCircle.style.boxShadow = '0 0 15px var(--cyan) inset, 0 0 15px var(--cyan)';
    });
    el.addEventListener('mouseleave', () => {
        cursorCircle.style.width = '40px';
        cursorCircle.style.height = '40px';
        cursorCircle.style.borderColor = 'var(--purple)';
        cursorCircle.style.boxShadow = '0 0 10px var(--purple) inset, 0 0 10px var(--purple)';
    });
});

// Tab Navigation
const tabs = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('main section');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
    });
});

// --- Data ---
const planetsData = [
    { id: 'mercury', name: 'عطارد', nameEn: 'Mercury', diameter: 4879, moons: 0, temp: '167', gravity: '3.7', period: '88', color: '#a8a8a8', fact: 'عطارد هو أصغر كوكب في المجموعة الشمسية.', distance: 58, speed: 0.04, radius: 4 },
    { id: 'venus', name: 'الزهرة', nameEn: 'Venus', diameter: 12104, moons: 0, temp: '464', gravity: '8.87', period: '225', color: '#e0c59e', fact: 'الزهرة هو أسخن كوكب بسبب الغلاف الجوي الكثيف.', distance: 108, speed: 0.015, radius: 8 },
    { id: 'earth', name: 'الأرض', nameEn: 'Earth', diameter: 12742, moons: 1, temp: '15', gravity: '9.8', period: '365', color: '#00d4ff', fact: 'الكوكب الوحيد المعروف الذي توجد به حياة.', distance: 150, speed: 0.01, radius: 9 },
    { id: 'mars', name: 'المريخ', nameEn: 'Mars', diameter: 6779, moons: 2, temp: '-65', gravity: '3.71', period: '687', color: '#ff5733', fact: 'يُعرف بالكوكب الأحمر بسبب أكسيد الحديد.', distance: 228, speed: 0.008, radius: 5 },
    { id: 'jupiter', name: 'المشتري', nameEn: 'Jupiter', diameter: 139820, moons: 95, temp: '-110', gravity: '24.79', period: '4333', color: '#d39c7e', fact: 'أكبر كوكب في المجموعة الشمسية.', distance: 778, speed: 0.002, radius: 20 },
    { id: 'saturn', name: 'زحل', nameEn: 'Saturn', diameter: 116460, moons: 146, temp: '-140', gravity: '10.44', period: '10759', color: '#ead6b8', fact: 'يمتلك نظام حلقات مذهل من الجليد والصخور.', distance: 1427, speed: 0.0009, radius: 17, hasRings: true },
    { id: 'uranus', name: 'أورانوس', nameEn: 'Uranus', diameter: 50724, moons: 28, temp: '-195', gravity: '8.69', period: '30687', color: '#82b3d1', fact: 'يدور على جانبه بسب تصادم هائل في الماضي.', distance: 2871, speed: 0.0004, radius: 12 },
    { id: 'neptune', name: 'نبتون', nameEn: 'Neptune', diameter: 49244, moons: 16, temp: '-200', gravity: '11.15', period: '60190', color: '#3e66f9', fact: 'أبعد كوكب وأكثرها رياحاً.', distance: 4495, speed: 0.0001, radius: 11 }
];

// --- 1. Solar System Canvas ---
const canvas = document.getElementById('solarCanvas');
const ctx = canvas.getContext('2d');
const infoPanel = document.getElementById('planet-info');

let width, height, cx, cy;
let planetsRender = [];

function initCanvas() {
    width = canvas.parentElement.clientWidth;
    height = canvas.parentElement.clientHeight;
    canvas.width = width;
    canvas.height = height;
    cx = width / 2;
    cy = height / 2;

    // Map data to canvas properties
    const canvasMaxR = Math.min(width, height) / 2 - 30;

    planetsRender = planetsData.map((p, index) => {
        const distScale = 40 + (index * ((canvasMaxR - 40) / 7));
        return {
            ...p,
            angle: Math.random() * Math.PI * 2,
            distPx: distScale
        };
    });
}

window.addEventListener('resize', initCanvas);
initCanvas();

function drawSystem() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw Sun
    ctx.beginPath();
    ctx.arc(cx, cy, 25, 0, Math.PI * 2);
    ctx.fillStyle = '#ffcc00';
    ctx.shadowBlur = 40;
    ctx.shadowColor = '#ffcc00';
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    // Draw Planets
    planetsRender.forEach(p => {
        // Orbit path
        ctx.beginPath();
        ctx.arc(cx, cy, p.distPx, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Planet position
        p.angle += p.speed;
        const x = cx + Math.cos(p.angle) * p.distPx;
        const y = cy + Math.sin(p.angle) * p.distPx;
        p.currentX = x;
        p.currentY = y;

        // Rings (Saturn)
        if (p.hasRings) {
            ctx.beginPath();
            ctx.ellipse(x, y, p.radius * 2.2, p.radius * 0.8, p.angle, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(234, 214, 184, 0.6)';
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        // Planet body
        ctx.beginPath();
        ctx.arc(x, y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    });

    requestAnimationFrame(drawSystem);
}
drawSystem();

// Canvas Click detection
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let clicked = false;
    for (let p of planetsRender) {
        const dx = mouseX - p.currentX;
        const dy = mouseY - p.currentY;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < p.radius + 10) { 
            showPlanetInfo(p);
            clicked = true;
            break;
        }
    }
    if (!clicked) infoPanel.style.display = 'none';
});

function showPlanetInfo(p) {
    document.getElementById('info-name').innerText = p.name;
    document.getElementById('info-name').style.color = p.color;
    document.getElementById('info-name').style.borderBottomColor = p.color;
    infoPanel.style.borderColor = p.color;
    infoPanel.style.boxShadow = `0 0 15px ${p.color}`;
    
    document.getElementById('info-diameter').innerText = p.diameter.toLocaleString();
    document.getElementById('info-moons').innerText = p.moons;
    document.getElementById('info-temp').innerText = p.temp;
    document.getElementById('info-gravity').innerText = p.gravity;
    document.getElementById('info-period').innerText = p.period;
    document.getElementById('info-fact').innerText = p.fact;
    
    infoPanel.style.display = 'block';
}

// --- 2. Journey Simulator ---
const journeyData = {
    'moon': { name: 'القمر', distance: 384400, temp: '-232 إلى 123', fact: 'القمر هو القمر الطبيعي الوحيد للأرض.' },
    'mars': { name: 'المريخ', distance: 225000000, temp: '-65', fact: 'جبل أوليمبوس على المريخ هو أكبر بركان في النظام الشمسي.' },
    'jupiter': { name: 'المشتري', distance: 778000000, temp: '-110', fact: 'البقعة الحمراء العظيمة هي عاصفة ضخمة مستمرة منذ مئات السنين.' },
    'saturn': { name: 'زحل', distance: 1427000000, temp: '-140', fact: 'زحل خفيف جداً لدرجة أنه يمكن أن يطفو في الماء!' },
    'uranus': { name: 'أورانوس', distance: 2871000000, temp: '-195', fact: 'غلاف أورانوس الجوي يحتوي على جليد وماء وميثان.' },
    'neptune': { name: 'نبتون', distance: 4495000000, temp: '-200', fact: 'سرعة الرياح في نبتون تصل إلى 2,100 كم/ساعة!' }
};

const launchBtn = document.getElementById('launchBtn');
const rocket = document.getElementById('rocket');
const resultsDiv = document.getElementById('journey-results');

launchBtn.addEventListener('click', () => {
    const destKey = document.getElementById('destination').value;
    if (!destKey) {
        alert('الرجاء اختيار وجهة أولاً!');
        return;
    }

    // Animation
    rocket.classList.remove('fly');
    resultsDiv.style.display = 'none';
    
    // trigger reflow
    void rocket.offsetWidth; 
    rocket.classList.add('fly');

    setTimeout(() => {
        showJourneyResults(destKey);
    }, 1000); // show results while flying
});

function showJourneyResults(key) {
    const d = journeyData[key];
    const speedKmH = 28000;
    const lightSpeedKmS = 299792;

    const timeHours = d.distance / speedKmH;
    const timeDays = timeHours / 24;
    const timeYears = timeDays / 365.25;

    let timeStr = '';
    if (timeYears >= 1) {
        timeStr = timeYears.toFixed(1) + ' سنة';
    } else {
        timeStr = timeDays.toFixed(1) + ' يوم';
    }

    const lightSeconds = d.distance / lightSpeedKmS;
    const lightMinutes = lightSeconds / 60;
    let lightStr = lightMinutes.toFixed(1) + ' دقيقة';
    if (lightMinutes > 60) lightStr = (lightMinutes/60).toFixed(1) + ' ساعة';
    if (lightSeconds < 60) lightStr = lightSeconds.toFixed(1) + ' ثانية';

    document.getElementById('res-distance').innerText = d.distance.toLocaleString() + ' كم';
    document.getElementById('res-time').innerText = timeStr;
    document.getElementById('res-light').innerText = lightStr;
    document.getElementById('res-temp').innerText = d.temp + ' مئوية';
    document.getElementById('res-fact').innerText = d.fact;

    resultsDiv.style.display = 'grid';
}

// --- 3. Planet Comparison ---
const grid = document.getElementById('planet-grid');
const chartArea = document.getElementById('chart-area');
let selectedPlanets = new Set();

function initComparison() {
    planetsData.forEach(p => {
        const card = document.createElement('div');
        card.className = 'planet-card';
        card.innerHTML = `
            <div class="planet-dot" style="background-color: ${p.color}; box-shadow: 0 0 10px ${p.color}"></div>
            <p style="font-weight:bold;">${p.name}</p>
        `;
        card.addEventListener('click', () => {
            if (selectedPlanets.has(p.id)) {
                selectedPlanets.delete(p.id);
                card.classList.remove('selected');
            } else {
                selectedPlanets.add(p.id);
                card.classList.add('selected');
            }
            updateChart();
        });
        grid.appendChild(card);
    });
}
initComparison();

function updateChart() {
    if (selectedPlanets.size === 0) {
        chartArea.innerHTML = '<p style="text-align: center; color: var(--text-muted);">اختر الكواكب من الأعلى للمقارنة</p>';
        return;
    }

    const selected = planetsData.filter(p => selectedPlanets.has(p.id));
    const maxDiameter = Math.max(...selected.map(p => p.diameter));

    chartArea.innerHTML = '';
    selected.forEach(p => {
        const widthPercent = (p.diameter / maxDiameter) * 100;
        
        const row = document.createElement('div');
        row.className = 'chart-row';
        
        row.innerHTML = `
            <div class="chart-label">${p.name}</div>
            <div class="chart-bar-wrapper">
                <div class="chart-bar" style="background-color: ${p.color}; width: 0%;">
                    ${p.diameter.toLocaleString()}
                </div>
            </div>
        `;
        chartArea.appendChild(row);

        // Trigger animation after append
        setTimeout(() => {
            row.querySelector('.chart-bar').style.width = Math.max(widthPercent, 5) + '%';
        }, 50);
    });
}

// --- 4. Space Quiz ---
const quizData = [
    { q: "ما هو أكبر كوكب في مجموعتنا الشمسية؟", options: ["الأرض", "زحل", "المشتري", "المريخ"], answer: 2 },
    { q: "أي كوكب يعرف بالكوكب الأحمر؟", options: ["الزهرة", "المريخ", "عطارد", "نبتون"], answer: 1 },
    { q: "كم عدد أقمار كوكب الأرض؟", options: ["1", "2", "0", "4"], answer: 0 },
    { q: "ما هو الكوكب الأقرب للشمس؟", options: ["الزهرة", "الأرض", "المريخ", "عطارد"], answer: 3 },
    { q: "أي كوكب يمتلك أوضح نظام حلقات؟", options: ["زحل", "أورانوس", "المشتري", "نبتون"], answer: 0 },
    { q: "ما هو أسخن كوكب في المجموعة الشمسية؟", options: ["عطارد", "الزهرة", "المريخ", "الأرض"], answer: 1 },
    { q: "ما الكوكب الذي يدور على جانبه؟", options: ["أورانوس", "نبتون", "زحل", "عطارد"], answer: 0 },
    { q: "كم يبلغ الزمن التقريبي لوصول ضوء الشمس إلى الأرض؟", options: ["8 ثواني", "8 دقائق", "ساعة", "يوم واحد"], answer: 1 }
];

let currentQuestion = 0;
let score = 0;

const qText = document.getElementById('q-text');
const qOptions = document.getElementById('q-options');
const qNumber = document.getElementById('q-number');
const qProgress = document.getElementById('q-progress');
const quizActive = document.getElementById('quiz-active');
const quizResult = document.getElementById('quiz-result');

function loadQuestion() {
    const data = quizData[currentQuestion];
    qText.innerText = data.q;
    qNumber.innerText = `سؤال ${currentQuestion + 1} من ${quizData.length}`;
    qProgress.style.width = `${((currentQuestion) / quizData.length) * 100}%`;
    
    qOptions.innerHTML = '';
    data.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(idx, btn);
        qOptions.appendChild(btn);
    });
}

function checkAnswer(selectedIdx, btn) {
    const correctIdx = quizData[currentQuestion].answer;
    const buttons = document.querySelectorAll('.quiz-option');
    
    buttons.forEach(b => b.disabled = true);

    if (selectedIdx === correctIdx) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        buttons[correctIdx].classList.add('correct');
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showQuizResult();
        }
    }, 1500);
}

function showQuizResult() {
    quizActive.style.display = 'none';
    qProgress.style.width = '100%';
    
    document.getElementById('final-score').innerText = `${score} / ${quizData.length}`;
    
    let msg = '';
    if(score === quizData.length) msg = 'رائد فضاء خبير! 🚀';
    else if(score >= quizData.length / 2) msg = 'عمل جيد! استمر في التعلم 🌟';
    else msg = 'تحتاج المزيد من التدريب المستكشف الصغير 🌍';
    
    document.getElementById('final-msg').innerText = msg;
    quizResult.style.display = 'block';
}

document.getElementById('restartBtn').addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    quizResult.style.display = 'none';
    quizActive.style.display = 'block';
    loadQuestion();
});

// Initialize quiz
loadQuestion();
