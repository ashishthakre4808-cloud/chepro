/* ============================================================
   ZERO WASTE CITIES — script.js
   ============================================================ */

'use strict';

/* 1. NAVBAR */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const allNavLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.id;
  });
  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* 2. REVEAL ON SCROLL */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* 3. HERO COUNTER */
function animateHeroCounters() {
  document.querySelectorAll('.hstat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    };
    setTimeout(() => requestAnimationFrame(step), 600);
  });
}
window.addEventListener('load', animateHeroCounters);

/* 4. SECTION COUNTERS */
const countUpObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCountUp(entry.target);
      countUpObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.count-up').forEach(el => countUpObserver.observe(el));

function animateCountUp(el) {
  const target = parseInt(el.dataset.target, 10);
  let start = 0;
  const duration = 2200;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}

/* 5. PROGRESS BARS */
const progObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.prog-fill').forEach(fill => {
        const w = fill.dataset.width;
        setTimeout(() => { fill.style.width = w + '%'; }, 300);
      });
      progObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.progress-section').forEach(el => progObserver.observe(el));

/* 6. CHART.JS */
const chartEl = document.getElementById('wasteChart');
if (chartEl) {
  const ctx = chartEl.getContext('2d');
  const makeGradient = (ctx, color1, color2) => {
    const g = ctx.createLinearGradient(0, 0, 0, 350);
    g.addColorStop(0, color1); g.addColorStop(1, color2); return g;
  };
  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Kamikatsu\n(Japan)', 'Stockholm\n(Sweden)', 'Seoul\n(S.Korea)', 'Singapore', 'Indore\n(India)', 'Delhi\n(India)', 'Mumbai\n(India)', 'National\nAvg (India)'],
            datasets: [{
              label: 'Recycling Rate (%)',
              data: [80, 99, 59, 60, 48, 28, 25, 30],
              backgroundColor: [
                makeGradient(ctx,'#a8e063','#56ab2f'), makeGradient(ctx,'#a8e063','#56ab2f'),
                makeGradient(ctx,'#56ab2f','#2ecc71'), makeGradient(ctx,'#2ecc71','#27ae60'),
                makeGradient(ctx,'#27ae60','#1e8449'), makeGradient(ctx,'#f7971e','#f44336'),
                makeGradient(ctx,'#f7971e','#f44336'), makeGradient(ctx,'#f44336','#c62828'),
              ],
              borderRadius: 8, borderSkipped: false,
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: true,
            plugins: {
              legend: { display: false },
              tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.y}% recycled` }, backgroundColor: '#192519', titleColor: '#a8e063', bodyColor: '#ffffff', padding: 12, cornerRadius: 8 }
            },
            scales: {
              x: { ticks: { color: 'rgba(255,255,255,0.6)', font: { size: 11 } }, grid: { display: false } },
              y: { beginAtZero: true, max: 100, ticks: { color: 'rgba(255,255,255,0.6)', callback: v => v + '%' }, grid: { color: 'rgba(255,255,255,0.06)' } }
            },
            animation: { duration: 1500, easing: 'easeOutQuart' }
          }
        });
        chartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  chartObserver.observe(chartEl);
}

/* 7. QUIZ */
const quizData = [
  { question: "What percentage of India's solid waste is currently recycled?", options: ["About 10%","About 30%","About 60%","About 80%"], answer: 1, explanation: "Currently only about 30% of India's solid waste is recycled. The rest goes to landfills or open dumping sites." },
  { question: "How many tons of solid waste does India generate per day?", options: ["50,000 tons","100,000 tons","160,000 tons","250,000 tons"], answer: 2, explanation: "India generates approximately 160,000 tons of solid waste every day, making waste management a critical urban challenge." },
  { question: "Which bin should food waste (wet waste) go into?", options: ["Blue bin (dry waste)","Green bin (wet waste)","Red bin (hazardous)","Black bin (mixed)"], answer: 1, explanation: "Green bins are for wet/biodegradable waste like food scraps, vegetable peels, and garden waste which can be composted." },
  { question: "How many years can plastic take to fully decompose?", options: ["10–50 years","50–100 years","100–500 years","It never decomposes"], answer: 2, explanation: "Plastic waste can take anywhere from 100 to 500 years to decompose, posing a long-term threat to ecosystems." },
  { question: "Recycling one ton of paper saves approximately how many trees?", options: ["5 trees","10 trees","17 trees","25 trees"], answer: 2, explanation: "Recycling just one ton of paper saves approximately 17 trees, conserves water, and reduces greenhouse gas emissions." },
  { question: "What is the goal of a Zero Waste City?", options: ["Burn all waste for energy","Send all waste to a single mega landfill","Reuse, recycle or compost most waste, minimizing landfill","Export waste to other countries"], answer: 2, explanation: "Zero Waste Cities aim to reuse, recycle, or compost nearly all waste so that very little or nothing ends up in landfills." },
  { question: "Composting organic waste can reduce landfill load by up to:", options: ["10%","25%","50%","75%"], answer: 2, explanation: "Composting diverts organic waste from landfills and can reduce total landfill load by up to 50%, while producing nutrient-rich compost." },
  { question: "Which city in Japan sorts waste into 45 categories to achieve ~80% recycling?", options: ["Tokyo","Osaka","Kamikatsu","Kyoto"], answer: 2, explanation: "Kamikatsu, a small town in Japan, became famous for its radical 45-category waste sorting system, achieving nearly 80% recycling rate." }
];

let currentQ = 0, score = 0, answered = false;

function renderQuiz() {
  const container = document.getElementById('quizContent');
  const fill = document.getElementById('quizProgressFill');
  if (!container) return;
  if (currentQ >= quizData.length) { renderResult(container); return; }
  const q = quizData[currentQ];
  const letters = ['A','B','C','D'];
  fill.style.width = ((currentQ / quizData.length) * 100) + '%';
  answered = false;
  container.innerHTML = `
    <div class="quiz-num">Question ${currentQ + 1} of ${quizData.length}</div>
    <div class="quiz-q">${q.question}</div>
    <div class="quiz-options" id="quizOpts">
      ${q.options.map((opt, i) => `<div class="quiz-opt" data-idx="${i}" onclick="selectAnswer(${i})"><span class="quiz-opt-letter">${letters[i]}</span><span>${opt}</span></div>`).join('')}
    </div>
    <div id="quizFeedback" class="hidden"></div>
    <button class="quiz-next hidden" id="quizNextBtn" onclick="nextQuestion()">${currentQ < quizData.length - 1 ? 'Next Question →' : 'See Results 🎉'}</button>
  `;
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  const q = quizData[currentQ];
  const opts = document.querySelectorAll('.quiz-opt');
  const feedback = document.getElementById('quizFeedback');
  const nextBtn = document.getElementById('quizNextBtn');
  opts.forEach(o => o.classList.add('disabled'));
  if (idx === q.answer) { opts[idx].classList.add('correct'); score++; feedback.className = 'quiz-feedback correct'; feedback.textContent = '✅ Correct! ' + q.explanation; }
  else { opts[idx].classList.add('wrong'); opts[q.answer].classList.add('correct'); feedback.className = 'quiz-feedback wrong'; feedback.textContent = '❌ Not quite. ' + q.explanation; }
  feedback.classList.remove('hidden');
  nextBtn.classList.remove('hidden');
}

function nextQuestion() { currentQ++; renderQuiz(); }

function renderResult(container) {
  const pct = Math.round((score / quizData.length) * 100);
  document.getElementById('quizProgressFill').style.width = '100%';
  let grade = pct >= 80 ? '🌟 Excellent! You\'re a Waste Management Expert!' : pct >= 60 ? '👍 Good Job! Keep learning about sustainability.' : '📚 Keep Reading! Every bit of learning helps our planet.';
  container.innerHTML = `<div class="quiz-result"><h3>Quiz Complete!</h3><div class="quiz-score-circle">${score}/${quizData.length}</div><p><strong>${pct}% Score</strong></p><p>${grade}</p><button class="quiz-next" onclick="restartQuiz()">🔄 Try Again</button></div>`;
}

function restartQuiz() { currentQ = 0; score = 0; answered = false; document.getElementById('quizProgressFill').style.width = '0%'; renderQuiz(); }

document.addEventListener('DOMContentLoaded', renderQuiz);

/* 8. WASTE CALCULATOR */
function calculateWaste() {
  const daily = parseFloat(document.getElementById('dailyWaste').value) || 0.5;
  const hh    = parseInt(document.getElementById('hhSize').value, 10) || 4;
  const result = document.getElementById('calcResult');
  const dailyTotal = daily * hh, weeklyTotal = dailyTotal * 7, yearlyTotal = dailyTotal * 365;
  const yearlyPlastic = (yearlyTotal * 0.09).toFixed(1), yearlyOrganic = (yearlyTotal * 0.56).toFixed(1), yearlyPaper = (yearlyTotal * 0.07).toFixed(1);
  const compostSaved = (yearlyOrganic * 0.5).toFixed(1), treesSaved = Math.round(yearlyPaper / 1000 * 17);
  result.classList.remove('hidden');
  result.innerHTML = `<h4>📊 Your Household Waste Estimate</h4>
    <div class="calc-stat"><span>Daily waste:</span><strong>${dailyTotal.toFixed(2)} kg</strong></div>
    <div class="calc-stat"><span>Weekly waste:</span><strong>${weeklyTotal.toFixed(1)} kg</strong></div>
    <div class="calc-stat"><span>Yearly waste:</span><strong>${yearlyTotal.toFixed(0)} kg (${(yearlyTotal/1000).toFixed(2)} tonnes)</strong></div>
    <hr style="border:none;border-top:1px solid #c8e6c9;margin:12px 0;" />
    <div class="calc-stat"><span>🧴 Plastic (9%):</span><strong>${yearlyPlastic} kg/yr</strong></div>
    <div class="calc-stat"><span>🥦 Organic (56%):</span><strong>${yearlyOrganic} kg/yr</strong></div>
    <div class="calc-stat"><span>📄 Paper (7%):</span><strong>${yearlyPaper} kg/yr</strong></div>
    <hr style="border:none;border-top:1px solid #c8e6c9;margin:12px 0;" />
    <div class="calc-stat"><span>🌱 Compost potential:</span><strong>${compostSaved} kg saved from landfill</strong></div>
    ${treesSaved > 0 ? `<div class="calc-stat"><span>🌳 Trees saved via recycling paper:</span><strong>~${treesSaved} tree${treesSaved!==1?'s':''}</strong></div>` : ''}
    <p style="font-size:0.8rem;color:#5a7060;margin-top:12px;">💡 Segregating and composting your organic waste can make a significant difference!</p>`;
}

/* 9. SHARE */
function shareWebsite() {
  if (navigator.share) { navigator.share({ title: 'Zero Waste Cities', text: 'Learn about sustainable waste management.', url: window.location.href }).catch(() => copyToClipboard()); }
  else copyToClipboard();
}
function copyToClipboard() {
  navigator.clipboard.writeText(window.location.href).then(() => showToast('🔗 Link copied to clipboard!')).catch(() => showToast('Share this page to spread awareness! 🌍'));
}
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.style.cssText = `position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(80px);background:#192519;color:#fff;padding:14px 28px;border-radius:50px;font-family:'DM Sans',sans-serif;font-size:0.95rem;z-index:9999;box-shadow:0 8px 32px rgba(0,0,0,0.3);border:1px solid rgba(46,204,113,0.3);transition:transform 0.4s cubic-bezier(0.22,0.61,0.36,1),opacity 0.4s ease;opacity:0;pointer-events:none;`; document.body.appendChild(toast); }
  toast.textContent = msg;
  setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(0)'; toast.style.opacity = '1'; }, 10);
  setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(80px)'; toast.style.opacity = '0'; }, 3000);
}

/* 10. STAGGER REVEAL */
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      Array.from(entry.target.children).forEach((child, i) => { child.style.transitionDelay = (i * 0.08) + 's'; child.classList.add('visible'); });
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

['.benefits-grid','.cities-grid','.counter-grid','.method-cards','.ref-grid','.waste-types-grid'].forEach(sel => {
  document.querySelectorAll(sel).forEach(el => { Array.from(el.children).forEach(child => child.classList.add('reveal')); staggerObserver.observe(el); });
});
