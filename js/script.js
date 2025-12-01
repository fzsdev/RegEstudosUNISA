const STORAGE_KEY = 'study_records_v1';

const form = document.getElementById('study-form');
const subjectEl = document.getElementById('subject');
const hoursEl = document.getElementById('hours');
const noteEl = document.getElementById('note');
const recordsList = document.getElementById('records');
const summaryEl = document.getElementById('summary');
const clearBtn = document.getElementById('clear-btn');
const themeToggle = document.getElementById('theme-toggle');
const THEME_KEY = 'study_theme_v1';
const themeLabel = document.getElementById('theme-label');

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Erro ao ler localStorage', e);
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function render() {
  const records = loadRecords();
  recordsList.innerHTML = '';

  if (records.length === 0) {
    recordsList.innerHTML = '<li class="small">Nenhum registro ainda.</li>';
    summaryEl.textContent = '';
    return;
  }

  const totals = records.reduce((acc, r) => {
    acc[r.subject] = (acc[r.subject] || 0) + Number(r.hours);
    return acc;
  }, {});

  const totalGeral = Object.values(totals).reduce((a, b) => a + b, 0);
  summaryEl.innerHTML = `<strong>Total de estudo:</strong> ${totalGeral.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} h`;

  records.sort((a, b) => new Date(b.date) - new Date(a.date));

  records.forEach(r => {
    const li = document.createElement('li');
    li.className = 'record-item';

    const left = document.createElement('div');
    left.className = 'record-left';
    const subj = document.createElement('div');
    subj.className = 'record-subject';
    subj.textContent = r.subject;
    const hours = document.createElement('div');
    hours.className = 'record-hours';
    hours.textContent = `${Number(r.hours).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} h — ${new Date(r.date).toLocaleString()}`;
    const note = document.createElement('div');
    note.className = 'small';
    note.textContent = r.note || '';

    left.appendChild(subj);
    left.appendChild(hours);
    if (r.note) left.appendChild(note);

    const actions = document.createElement('div');
    actions.className = 'record-actions';

    const del = document.createElement('button');
    del.textContent = 'Apagar';
    del.className = 'secondary';
    del.addEventListener('click', () => {
      if (confirm('Apagar este registro?')) {
        deleteRecord(r.id);
      }
    });

    actions.appendChild(del);

    li.appendChild(left);
    li.appendChild(actions);

    recordsList.appendChild(li);
  });
}

function addRecord(subject, hours, note) {
  const records = loadRecords();
  const rec = { id: genId(), subject, hours: Number(hours), note: note || '', date: new Date().toISOString() };
  records.push(rec);
  saveRecords(records);
  render();
}

function deleteRecord(id) {
  const records = loadRecords().filter(r => r.id !== id);
  saveRecords(records);
  render();
}

function clearAll() {
  if (confirm('Limpar todos os registros?')) {
    localStorage.removeItem(STORAGE_KEY);
    render();
  }
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const subject = subjectEl.value.trim();
  const hours = hoursEl.value;
  const note = noteEl.value.trim();

  if (!subject || !hours) return;
  const h = Number(hours);
  if (isNaN(h) || h <= 0) {
    alert('Informe uma quantidade de horas válida.');
    return;
  }
  addRecord(subject, h, note);
  hoursEl.value = '';
  noteEl.value = '';
});

clearBtn.addEventListener('click', clearAll);

function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    if (themeToggle) { themeToggle.textContent = 'Modo claro'; themeToggle.setAttribute('aria-pressed', 'true'); }
  } else {
    document.body.classList.remove('dark');
    if (themeToggle) { themeToggle.textContent = 'Modo escuro'; themeToggle.setAttribute('aria-pressed', 'false'); }
  }
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light';
  } catch (e) { return 'light' }
}

function saveTheme(t) {
  try { localStorage.setItem(THEME_KEY, t); } catch (e) { }
}

function bindThemeToggle() {
  if (!themeToggle) return;
  const initial = loadTheme();
  themeToggle.checked = initial === 'dark';
  if (themeLabel) themeLabel.textContent = `Dark mode: ${themeToggle.checked ? 'on' : 'off'}`;
  themeToggle.addEventListener('change', (e) => {
    const next = e.target.checked ? 'dark' : 'light';
    applyTheme(next);
    saveTheme(next);
    if (themeLabel) themeLabel.textContent = `Dark mode: ${e.target.checked ? 'on' : 'off'}`;
  });
}

bindThemeToggle();
applyTheme(loadTheme());
render();
