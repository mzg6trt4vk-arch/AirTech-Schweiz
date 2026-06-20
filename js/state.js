/* ============================================================================
   AirTech Schweiz – State & Gamification (localStorage)
   ========================================================================== */
const STORE_KEY = 'airtech_v1';

const DEFAULT_STATE = {
  theme: null,                 // 'dark' | 'light' | null(=system)
  theoryRead: [],              // chapter ids gelesen
  badges: [],                  // erworbene Abzeichen (ids)
  quizPassed: [],              // chapter ids mit bestandenem Quiz
  stats: { quizCorrect:0, quizTotal:0, calcRuns:0, sessions:0 },
  hearts: { date:'', count:5 },
  lastVisit: '',
  bannerDismissed: false,
};

function todayStr(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }

function loadState(){
  let s;
  try { s = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch(e){ s = {}; }
  s = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), s);
  // Herzen täglich neu generieren (5 Herzen pro Tag)
  if (s.hearts.date !== todayStr()) { s.hearts = { date: todayStr(), count: 5 }; }
  return s;
}

let STATE = loadState();
function saveState(){ localStorage.setItem(STORE_KEY, JSON.stringify(STATE)); }

/* ---- Theme ---- */
function effectiveTheme(){
  if (STATE.theme) return STATE.theme;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyTheme(){
  document.documentElement.classList.toggle('dark', effectiveTheme()==='dark');
}
function toggleTheme(){
  STATE.theme = effectiveTheme()==='dark' ? 'light' : 'dark';
  saveState(); applyTheme();
}

/* ---- Fortschritt Theorie ---- */
function markChapterRead(id){
  if(!STATE.theoryRead.includes(id)){
    STATE.theoryRead.push(id);
    awardBadge('theorie:'+id);
    saveState();
  }
}
function theoryProgress(){
  return Math.round(100 * STATE.theoryRead.length / ALL_CHAPTERS.length);
}

/* ---- Abzeichen ---- */
function awardBadge(id){
  if(!STATE.badges.includes(id)){ STATE.badges.push(id); saveState(); return true; }
  return false;
}

/* ---- Quiz / Herzen ---- */
function hearts(){ if(STATE.hearts.date!==todayStr()) STATE.hearts={date:todayStr(),count:5}; return STATE.hearts.count; }
function spendHeart(){
  if(hearts()<=0) return false;
  STATE.hearts.count--; saveState(); return true;
}
function recordQuiz(correct){
  STATE.stats.quizTotal++; if(correct) STATE.stats.quizCorrect++; saveState();
}
function passQuizTopic(chap){
  if(!STATE.quizPassed.includes(chap)){ STATE.quizPassed.push(chap); awardBadge('quiz:'+chap); saveState(); }
}

window.STATE = STATE; window.saveState = saveState;
window.applyTheme = applyTheme; window.toggleTheme = toggleTheme; window.effectiveTheme = effectiveTheme;
window.markChapterRead = markChapterRead; window.theoryProgress = theoryProgress;
window.awardBadge = awardBadge; window.hearts = hearts; window.spendHeart = spendHeart;
window.recordQuiz = recordQuiz; window.passQuizTopic = passQuizTopic; window.todayStr = todayStr;
