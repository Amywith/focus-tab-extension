// ── Quotes ──────────────────────────────────────────────────────────────────
const QUOTES = [
  "The secret of getting ahead is getting started.",
  "Focus on being productive instead of busy.",
  "One task at a time. Do it well.",
  "Deep work is the superpower of the 21st century.",
  "Clarity about what matters provides clarity about what does not.",
  "You don't have to be great to start, but you have to start to be great.",
  "Small steps every day.",
  "Eliminate the unnecessary so the necessary may speak.",
];

// ── Clock ────────────────────────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `${h}:${m}:${s}`;

  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  document.getElementById('date').textContent =
    `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}
setInterval(updateClock, 1000);
updateClock();

// ── Quote ────────────────────────────────────────────────────────────────────
document.getElementById('quote').textContent =
  QUOTES[Math.floor(Math.random() * QUOTES.length)];

// ── Goal ─────────────────────────────────────────────────────────────────────
const goalText  = document.getElementById('goal-text');
const goalInput = document.getElementById('goal-input');

chrome.storage.local.get('dailyGoal', ({ dailyGoal }) => {
  const today = new Date().toDateString();
  if (dailyGoal && dailyGoal.date === today && dailyGoal.text) {
    goalText.textContent = dailyGoal.text;
  }
});

goalText.addEventListener('click', () => {
  goalInput.value = goalText.textContent === 'Click to set your goal for today'
    ? '' : goalText.textContent;
  goalText.style.display = 'none';
  goalInput.style.display = 'block';
  goalInput.focus();
});

function saveGoal() {
  const val = goalInput.value.trim();
  goalText.textContent = val || 'Click to set your goal for today';
  goalInput.style.display = 'none';
  goalText.style.display = 'block';
  if (val) {
    chrome.storage.local.set({ dailyGoal: { text: val, date: new Date().toDateString() } });
  }
}

goalInput.addEventListener('blur', saveGoal);
goalInput.addEventListener('keydown', e => { if (e.key === 'Enter') goalInput.blur(); });

// ── Pomodoro Timer ────────────────────────────────────────────────────────────
const MODES = [
  { label: 'FOCUS',       seconds: 25 * 60, cls: 'running' },
  { label: 'SHORT BREAK', seconds:  5 * 60, cls: 'break'   },
  { label: 'FOCUS',       seconds: 25 * 60, cls: 'running' },
  { label: 'SHORT BREAK', seconds:  5 * 60, cls: 'break'   },
  { label: 'FOCUS',       seconds: 25 * 60, cls: 'running' },
  { label: 'SHORT BREAK', seconds:  5 * 60, cls: 'break'   },
  { label: 'FOCUS',       seconds: 25 * 60, cls: 'running' },
  { label: 'LONG BREAK',  seconds: 15 * 60, cls: 'break'   },
];

let modeIdx    = 0;
let remaining  = MODES[0].seconds;
let running    = false;
let interval   = null;
let sessionsCompleted = 0;

const display  = document.getElementById('timer-display');
const modeEl   = document.getElementById('timer-mode');
const btnStart = document.getElementById('btn-start');
const btnReset = document.getElementById('btn-reset');
const btnSkip  = document.getElementById('btn-skip');

function fmt(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function renderTimer() {
  const mode = MODES[modeIdx];
  display.textContent = fmt(remaining);
  display.className   = running ? mode.cls : '';
  modeEl.textContent  = `${mode.label} · ${fmt(mode.seconds)}`;
  btnStart.textContent = running ? 'PAUSE' : 'START';
  btnStart.className   = running ? '' : 'primary';

  // update session dots (every 2 mode steps = 1 focus session)
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`d${i}`).className =
      'dot' + (i <= sessionsCompleted ? ' done' : '');
  }
}

function tick() {
  if (remaining > 0) {
    remaining--;
    renderTimer();
  } else {
    clearInterval(interval);
    running = false;
    // count completed focus sessions
    if (MODES[modeIdx].label === 'FOCUS') {
      sessionsCompleted = Math.min(sessionsCompleted + 1, 4);
    }
    modeIdx = (modeIdx + 1) % MODES.length;
    remaining = MODES[modeIdx].seconds;
    renderTimer();
    // auto-notify
    if (Notification.permission === 'granted') {
      new Notification('Focus Tab', {
        body: `Time for ${MODES[modeIdx].label.toLowerCase()}!`,
        silent: false,
      });
    }
  }
}

btnStart.addEventListener('click', () => {
  if (running) {
    clearInterval(interval);
    running = false;
  } else {
    if (Notification.permission === 'default') Notification.requestPermission();
    running = true;
    interval = setInterval(tick, 1000);
  }
  renderTimer();
});

btnReset.addEventListener('click', () => {
  clearInterval(interval);
  running = false;
  remaining = MODES[modeIdx].seconds;
  renderTimer();
});

btnSkip.addEventListener('click', () => {
  clearInterval(interval);
  running = false;
  if (MODES[modeIdx].label === 'FOCUS') {
    sessionsCompleted = Math.min(sessionsCompleted + 1, 4);
  }
  modeIdx = (modeIdx + 1) % MODES.length;
  remaining = MODES[modeIdx].seconds;
  renderTimer();
});

renderTimer();
