const APP_VERSION = '2026.06.26.1';
const DB_KEY = 'fisiobeat_training_admin_v1';
const ADMIN_SESSION_KEY = 'fisiobeat_training_admin_password_v1';
const CLIENT_CACHE_KEY = 'fisiobeat_training_client_code_v2';
const CLIENT_LANG_KEY = 'fisiobeat_training_client_lang_v1';
const SUPABASE_URL = 'https://heiwmcznrcjbigbhffez.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_-cshZKU1ZzwVSk_MBKT1IQ_9UN2db59';
const BLOCKS = [
  { key: 'warmup', label: 'Calentamiento' },
  { key: 'strength', label: 'Fuerza' },
  { key: 'wod', label: 'WOD / Funcional' }
];
const CATEGORIES = ['Calentamiento', 'Fuerza', 'WOD', 'Movilidad', 'Halterofilia', 'Core', 'Cardio', 'Rehabilitación'];

const I18N = {
  es: {
    language: 'Idioma',
    spanish: 'Español',
    english: 'English',
    gateTitle: 'FisioBeat',
    gateText: 'Introduce tu PIN para ver tu entrenamiento.',
    pinLabel: 'PIN de acceso',
    pinPlaceholder: '1234',
    enter: 'Entrar',
    visibleInfo: 'Solo se mostrará el entrenamiento de hoy y el de ayer.',
    trainingPlan: 'Plan de entrenamiento',
    noVisibleWorkout: 'No hay entrenamiento visible para hoy ni ayer.',
    today: 'HOY',
    yesterday: 'AYER',
    completed: 'Completado',
    pending: 'Pendiente',
    noContent: 'Sin contenido.',
    blockNotesLabel: 'Indicaciones del bloque',
    perceivedEffort: 'Esfuerzo percibido',
    pain: 'Molestias',
    noteForJacobo: 'Nota para Jacobo',
    notePlaceholder: 'Ej. Me molestó la rodilla / usé 60 kg / no pude acabar...',
    markCompleted: 'Marcar completado',
    copyFeedback: 'Copiar feedback',
    copiedFeedback: 'Feedback copiado',
    wrongPin: 'PIN incorrecto o enlace no válido',
    enterPin: 'Introduce el PIN',
    completedToast: 'Entrenamiento marcado como completado',
    missingPlanTitle: 'FisioBeat',
    missingPlanText: 'No hay un cliente asociado a este enlace.',
    missingPlanHelp: 'Abre el enlace privado que te ha enviado Jacobo. Debe tener el formato client.html?client=...',
    trainerAccess: 'Acceso entrenador',
    openYoutube: 'Abrir vídeo en YouTube',
    watchVideo: 'Ver vídeo',
    feedbackTitle: 'FisioBeat - Feedback de',
    date: 'Fecha',
    yes: 'Sí',
    no: 'No',
    effort: 'Esfuerzo',
    discomfort: 'Molestias',
    note: 'Nota',
    blockWarmup: 'Calentamiento',
    blockStrength: 'Fuerza',
    blockWod: 'WOD / Funcional',
    rpeEasy: 'Fácil',
    rpeMedium: 'Medio',
    rpeHard: 'Duro',
    rpeVeryHard: 'Muy duro',
    painNone: 'Sin dolor',
    painYes: 'Con dolor'
  },
  en: {
    language: 'Language',
    spanish: 'Español',
    english: 'English',
    gateTitle: 'FisioBeat',
    gateText: 'Enter your PIN to view your training plan.',
    pinLabel: 'Access PIN',
    pinPlaceholder: '1234',
    enter: 'Enter',
    visibleInfo: 'Only today’s and yesterday’s training will be shown.',
    trainingPlan: 'Training plan',
    noVisibleWorkout: 'No training is visible for today or yesterday.',
    today: 'TODAY',
    yesterday: 'YESTERDAY',
    completed: 'Completed',
    pending: 'Pending',
    noContent: 'No content.',
    blockNotesLabel: 'Block instructions',
    perceivedEffort: 'Perceived effort',
    pain: 'Discomfort',
    noteForJacobo: 'Note for Jacobo',
    notePlaceholder: 'E.g. Knee discomfort / used 60 kg / could not finish...',
    markCompleted: 'Mark as completed',
    copyFeedback: 'Copy feedback',
    copiedFeedback: 'Feedback copied',
    wrongPin: 'Incorrect PIN or invalid link',
    enterPin: 'Enter your PIN',
    completedToast: 'Training marked as completed',
    missingPlanTitle: 'FisioBeat',
    missingPlanText: 'There is no client associated with this link.',
    missingPlanHelp: 'Open the private link sent by Jacobo. It must use the format client.html?client=...',
    trainerAccess: 'Trainer access',
    openYoutube: 'Open video on YouTube',
    watchVideo: 'Watch video',
    feedbackTitle: 'FisioBeat - Feedback from',
    date: 'Date',
    yes: 'Yes',
    no: 'No',
    effort: 'Effort',
    discomfort: 'Discomfort',
    note: 'Note',
    blockWarmup: 'Warm-up',
    blockStrength: 'Strength',
    blockWod: 'WOD / Functional',
    rpeEasy: 'Easy',
    rpeMedium: 'Medium',
    rpeHard: 'Hard',
    rpeVeryHard: 'Very hard',
    painNone: 'No pain',
    painYes: 'Pain / discomfort'
  }
};

const RPE_OPTIONS = [
  { key: 'easy', labelKey: 'rpeEasy' },
  { key: 'medium', labelKey: 'rpeMedium' },
  { key: 'hard', labelKey: 'rpeHard' },
  { key: 'very_hard', labelKey: 'rpeVeryHard' }
];
const PAIN_OPTIONS = [
  { key: 'none', labelKey: 'painNone' },
  { key: 'pain', labelKey: 'painYes' }
];

function getInitialClientLang() {
  try {
    const params = new URLSearchParams(location.search || '');
    const fromUrl = params.get('lang');
    if (fromUrl === 'en' || fromUrl === 'es') return fromUrl;
    const saved = localStorage.getItem(CLIENT_LANG_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch (error) {}
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
}

function t(key) {
  return I18N[clientLang]?.[key] || I18N.es[key] || key;
}

function setClientLang(lang) {
  if (lang !== 'es' && lang !== 'en') return;
  clientLang = lang;
  try { localStorage.setItem(CLIENT_LANG_KEY, lang); } catch (error) {}
  if (clientPayload) renderClientView();
  else renderClientGate();
}

function languageSwitchHtml() {
  return `<div class="language-switch" aria-label="${escapeHtml(t('language'))}">
    <button type="button" class="${clientLang === 'es' ? 'active' : ''}" data-client-lang="es">ES</button>
    <button type="button" class="${clientLang === 'en' ? 'active' : ''}" data-client-lang="en">EN</button>
  </div>`;
}

function attachLanguageSwitch() {
  document.querySelectorAll('[data-client-lang]').forEach(btn => {
    btn.addEventListener('click', () => setClientLang(btn.dataset.clientLang));
  });
}

function clientBlockLabel(key) {
  if (key === 'warmup') return t('blockWarmup');
  if (key === 'strength') return t('blockStrength');
  if (key === 'wod') return t('blockWod');
  return key;
}

function displayRpe(value) {
  const found = RPE_OPTIONS.find(o => o.key === value) || RPE_OPTIONS.find(o => I18N.es[o.labelKey] === value);
  return found ? t(found.labelKey) : (value || '-');
}

function displayPain(value) {
  const found = PAIN_OPTIONS.find(o => o.key === value) || PAIN_OPTIONS.find(o => I18N.es[o.labelKey] === value);
  return found ? t(found.labelKey) : (value || '-');
}


const $app = document.getElementById('app');
let state = loadState();
let currentTab = 'dashboard';
let selectedClientId = state.clients[0]?.id || '';
let selectedWorkoutDate = todayKey();
let editingWorkout = null;
let toastTimer = null;
let clientPayload = null;
let clientFeedback = {};
let clientLang = getInitialClientLang();
let adminPassword = sessionStorage.getItem(ADMIN_SESSION_KEY) || '';
let adminUnlocked = false;
let adminLoading = false;
let cloudSaveTimer = null;
let clientAccess = { code: '', pin: '' };
let selectedClientDay = 'today';
let clientFeedbackSaveTimers = {};

function id(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}

function publicCode(prefix = 'fb') {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

function cloudEnabled() {
  return SUPABASE_URL.startsWith('https://') && SUPABASE_PUBLISHABLE_KEY.startsWith('sb_');
}

async function supabaseRpc(functionName, body = {}) {
  if (!cloudEnabled()) throw new Error('Supabase no está configurado');
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${functionName}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) {
    const message = data?.message || data?.hint || text || 'Error de Supabase';
    throw new Error(message);
  }
  return data;
}

function todayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDate(dateKey, lang = 'es') {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const locale = lang === 'en' ? 'en-GB' : 'es-ES';
  return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function loadState() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return normalizeState(JSON.parse(raw));
  } catch (error) {
    console.warn('Could not load state', error);
  }
  return normalizeState(seedState());
}

function seedState() {
  return {
    version: APP_VERSION,
    clients: [],
    exercises: [
      { id: id('ex'), name: 'Sentadilla trasera', category: 'Fuerza', prescription: '5x5 · descanso 2 min · carga RPE 7', description: 'Controla la bajada, rodillas alineadas, tronco sólido. Ajusta la carga según RPE.', youtubeUrl: '' },
      { id: id('ex'), name: 'Peso muerto', category: 'Fuerza', prescription: '4x5 · descanso 2-3 min', description: 'Barra cerca del cuerpo, espalda neutra, empuja el suelo y bloquea cadera arriba.', youtubeUrl: '' },
      { id: id('ex'), name: 'Snatch', category: 'Halterofilia', prescription: 'Técnica 6x2 · carga ligera/media', description: 'Técnica antes que carga. Extensión completa, recepción estable y bloqueo activo.', youtubeUrl: '' },
      { id: id('ex'), name: 'Zancada caminando', category: 'Fuerza', prescription: '3x12 pasos · alternando piernas', description: 'Paso largo, control de rodilla, tronco estable. Alterna piernas.', youtubeUrl: '' },
      { id: id('ex'), name: 'Burpee', category: 'WOD', prescription: '10-15 repeticiones por ronda', description: 'Movimiento fluido. Baja al suelo, sube con ritmo y termina con salto o extensión.', youtubeUrl: '' },
      { id: id('ex'), name: 'Movilidad de cadera', category: 'Movilidad', prescription: '6-8 min · ritmo suave', description: 'Trabajo suave y progresivo. No forzar dolor articular.', youtubeUrl: '' }
    ],
    workouts: [],
    templates: [],
    feedbacks: [],
    settings: {}
  };
}

function normalizeState(input = {}) {
  const safe = input && typeof input === 'object' ? input : {};
  return {
    version: safe.version || APP_VERSION,
    clients: Array.isArray(safe.clients) ? safe.clients.map(normalizeClient) : [],
    exercises: Array.isArray(safe.exercises) ? safe.exercises.map(normalizeExercise) : [],
    workouts: Array.isArray(safe.workouts) ? safe.workouts.map(normalizeWorkout) : [],
    templates: Array.isArray(safe.templates) ? safe.templates.map(normalizeTemplate) : [],
    feedbacks: Array.isArray(safe.feedbacks) ? safe.feedbacks.map(normalizeFeedback) : [],
    settings: safe.settings && typeof safe.settings === 'object' ? safe.settings : {}
  };
}

function normalizeClient(client = {}) {
  return {
    id: String(client.id || id('cl')),
    name: String(client.name || '').trim(),
    email: String(client.email || ''),
    phone: String(client.phone || ''),
    pin: String(client.pin || ''),
    publicCode: String(client.publicCode || client.code || publicCode('client')),
    active: client.active !== false,
    createdAt: client.createdAt || new Date().toISOString()
  };
}

function normalizeExercise(exercise = {}) {
  const prescriptionParts = [
    exercise.series,
    exercise.reps || exercise.repetitions,
    exercise.load || exercise.carga,
    exercise.time || exercise.tiempo
  ].filter(Boolean);

  return {
    id: String(exercise.id || id('ex')),
    name: String(exercise.name || '').trim(),
    category: String(exercise.category || 'Fuerza'),
    prescription: String(exercise.prescription || exercise.details || prescriptionParts.join(' · ') || ''),
    description: String(exercise.description || exercise.instructions || ''),
    youtubeUrl: String(exercise.youtubeUrl || exercise.youtube || '')
  };
}

function normalizeBlock(block = {}) {
  const safe = block && typeof block === 'object' ? block : {};
  return {
    notes: String(safe.notes || ''),
    items: Array.isArray(safe.items) ? safe.items.map(normalizeBlockItem) : []
  };
}

function normalizeBlockItem(item = {}) {
  const normalized = normalizeExercise(item);
  return {
    ...normalized,
    uid: String(item.uid || item.itemId || id('item'))
  };
}

function normalizeBlocks(blocks = {}) {
  const safe = blocks && typeof blocks === 'object' ? blocks : {};
  return BLOCKS.reduce((acc, block) => {
    acc[block.key] = normalizeBlock(safe[block.key]);
    return acc;
  }, {});
}

function normalizeWorkout(workout = {}) {
  const now = new Date().toISOString();
  return {
    id: String(workout.id || id('wo')),
    clientId: String(workout.clientId || ''),
    date: String(workout.date || todayKey()),
    blocks: normalizeBlocks(workout.blocks),
    createdAt: workout.createdAt || now,
    updatedAt: workout.updatedAt || workout.createdAt || now
  };
}

function normalizeTemplate(template = {}) {
  return {
    id: String(template.id || id('tpl')),
    name: String(template.name || 'Plantilla sin nombre'),
    blocks: normalizeBlocks(template.blocks),
    createdAt: template.createdAt || new Date().toISOString()
  };
}

function normalizeFeedback(feedback = {}) {
  return {
    id: String(feedback.id || id('fb')),
    client_public_code: String(feedback.client_public_code || feedback.clientCode || ''),
    workout_id: String(feedback.workout_id || feedback.workoutId || ''),
    workout_date: String(feedback.workout_date || feedback.workoutDate || ''),
    client_name: String(feedback.client_name || feedback.clientName || ''),
    completed: feedback.completed === true,
    effort: String(feedback.effort || feedback.rpe || ''),
    pain: String(feedback.pain || ''),
    note: String(feedback.note || ''),
    created_at: feedback.created_at || feedback.createdAt || '',
    updated_at: feedback.updated_at || feedback.updatedAt || ''
  };
}

function saveState() {
  state.version = APP_VERSION;
  localStorage.setItem(DB_KEY, JSON.stringify(state));
  queueCloudSave();
}

function stateForCloud() {
  const clean = JSON.parse(JSON.stringify(state));
  delete clean.feedbacks;
  return normalizeState(clean);
}

function queueCloudSave() {
  if (!cloudEnabled() || !adminUnlocked || !adminPassword) return;
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(() => {
    saveCloudState().catch(error => {
      console.error(error);
      toast('No se pudo guardar en Supabase');
    });
  }, 450);
}

async function saveCloudState() {
  await supabaseRpc('admin_save_state', {
    admin_password: adminPassword,
    state_data: stateForCloud()
  });
}

async function loadCloudState(password) {
  const remoteState = await supabaseRpc('admin_get_state', { admin_password: password });
  state = normalizeState(remoteState);
  selectedClientId = state.clients[0]?.id || '';
  if (!state.clients.some(client => client.id === selectedClientId)) selectedClientId = state.clients[0]?.id || '';
  saveState();
  return state;
}

async function setupCloudAdmin(password) {
  const initialState = stateForCloud();
  const remoteState = await supabaseRpc('setup_admin', {
    admin_password: password,
    initial_state: initialState
  });
  state = normalizeState(remoteState);
  saveState();
}

function setAdminSession(password) {
  adminPassword = password;
  adminUnlocked = true;
  sessionStorage.setItem(ADMIN_SESSION_KEY, password);
}

function clearAdminSession() {
  adminPassword = '';
  adminUnlocked = false;
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

function toast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const div = document.createElement('div');
  div.className = 'toast';
  div.textContent = message;
  document.body.appendChild(div);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => div.remove(), 3200);
}

function copyText(text, label = 'Copiado') {
  navigator.clipboard?.writeText(text).then(() => toast(label)).catch(() => {
    prompt('Copia este texto:', text);
  });
}

function setHash(hash) {
  if (location.hash !== hash) location.hash = hash;
}

function parseYouTubeId(url = '') {
  const value = String(url).trim();
  if (!value) return '';
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{6,})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{6,})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{6,})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/,
    /[?&]v=([a-zA-Z0-9_-]{6,})/
  ];
  for (const pattern of patterns) {
    const match = value.match(pattern);
    if (match) return match[1];
  }
  return '';
}

function youtubeCard(url, title) {
  const vid = parseYouTubeId(url);
  if (!vid) return '';
  const safeUrl = escapeHtml(url);
  const safeTitle = escapeHtml(title || 'Ver vídeo');
  return `
    <a class="youtube-card" href="${safeUrl}" target="_blank" rel="noreferrer">
      <img src="https://img.youtube.com/vi/${vid}/hqdefault.jpg" alt="Miniatura YouTube" loading="lazy">
      <div><strong>${safeTitle}</strong><br><span>${escapeHtml(t('openYoutube'))}</span></div>
    </a>`;
}

function randomPin() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function emptyBlock() {
  return { notes: '', items: [] };
}

function emptyWorkout(clientId = selectedClientId, date = selectedWorkoutDate) {
  const now = new Date().toISOString();
  return {
    id: id('wo'),
    clientId,
    date,
    blocks: {
      warmup: emptyBlock(),
      strength: emptyBlock(),
      wod: emptyBlock()
    },
    createdAt: now,
    updatedAt: now
  };
}

function getWorkout(clientId, date) {
  return state.workouts.find(w => w.clientId === clientId && w.date === date);
}

function upsertWorkout(workout) {
  const now = new Date().toISOString();
  const next = normalizeWorkout({
    ...workout,
    createdAt: workout.createdAt || now,
    updatedAt: now
  });
  const idx = state.workouts.findIndex(w => w.clientId === next.clientId && w.date === next.date);
  if (idx >= 0) state.workouts[idx] = next;
  else state.workouts.push(next);
  saveState();
}

function isClientPage() {
  return location.pathname.toLowerCase().endsWith('/client.html') || location.pathname.toLowerCase().endsWith('client.html');
}

function getClientCodeFromLocation() {
  const params = new URLSearchParams(location.search || '');
  const queryCode = params.get('client');
  if (queryCode) return decodeURIComponent(queryCode);
  return '';
}

function getClientCache() {
  try {
    const raw = localStorage.getItem(CLIENT_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.code) return parsed;
  } catch (error) {
    console.warn('Could not load client cache', error);
  }
  return null;
}

function saveClientCode(code) {
  if (!code) return;
  try {
    localStorage.setItem(CLIENT_CACHE_KEY, JSON.stringify({ code, at: Date.now() }));
  } catch (error) {
    console.warn('Could not save client code', error);
  }
}

function clearClientCode() {
  localStorage.removeItem(CLIENT_CACHE_KEY);
}

function render() {
  if (isClientPage()) {
    const code = getClientCodeFromLocation();
    if (code) return renderClientGate(code);
    const cached = getClientCache();
    if (cached?.code) return renderClientGate(cached.code, true);
    return renderMissingClientPlan();
  }
  if (cloudEnabled() && !adminUnlocked) return renderAdminLogin();
  renderAdmin();
}

window.addEventListener('hashchange', render);
if ('caches' in window) {
  caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('fisiobeat-training-') && k !== 'fisiobeat-training-v202606261')
      .map(k => caches.delete(k))
  )).catch(() => {});
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(`./sw.js?v=${APP_VERSION}`).then(reg => reg.update()).catch(() => {});
}
render();

function renderAdminLogin() {
  $app.innerHTML = `
    <div class="client-shell">
      <div class="client-hero">
        <img src="logo.png" alt="FisioBeat logo">
        <h1>FisioBeat Admin</h1>
        <p>Conectado a Supabase. Tus datos se guardarán online.</p>
      </div>
      <section class="day-card auth-card">
        <div class="field">
          <label>Contraseña admin</label>
          <input class="input" id="admin-password" type="password" autocomplete="current-password" placeholder="Contraseña de entrenador">
        </div>
        <button type="button" class="btn primary block" id="admin-login" style="margin-top:12px">Entrar</button>
        <button type="button" class="btn block" id="admin-setup" style="margin-top:10px">Primera configuración</button>
        <p class="muted" style="font-size:13px">Si es la primera vez, usa una contraseña nueva y guárdala. No es la contraseña de la base de datos.</p>
      </section>
    </div>`;

  document.getElementById('admin-login').addEventListener('click', () => handleAdminLogin(false));
  document.getElementById('admin-setup').addEventListener('click', () => handleAdminLogin(true));
  document.getElementById('admin-password').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleAdminLogin(false);
  });
}

async function handleAdminLogin(isSetup) {
  if (adminLoading) return;
  const input = document.getElementById('admin-password');
  const password = input?.value.trim();
  if (!password || password.length < 8) return toast('Usa una contraseña admin de al menos 8 caracteres');
  adminLoading = true;
  try {
    if (isSetup) {
      await setupCloudAdmin(password);
    }
    setAdminSession(password);
    await loadCloudState(password);
    renderAdmin();
    toast(isSetup ? 'Supabase configurado' : 'Sesión admin iniciada');
  } catch (error) {
    console.error(error);
    clearAdminSession();
    toast(isSetup ? 'No se pudo configurar. Revisa si ya estaba configurado.' : 'Contraseña incorrecta o falta ejecutar el SQL');
  } finally {
    adminLoading = false;
  }
}

function renderAdmin() {
  $app.innerHTML = `
    <div class="app-shell">
      <div class="topbar">
        <div class="brand-row">
          <div class="brand">
            <img src="logo.png" alt="FisioBeat logo">
            <div class="brand-title"><strong>FISIOBEAT</strong><span>Training Admin</span></div>
          </div>
          <div class="btn-row">
            <button type="button" class="btn ghost" data-action="backup">Backup</button>
            <button type="button" class="btn ghost" data-action="logout">Salir</button>
          </div>
        </div>
      </div>
      <div class="grid">
        <aside class="sidebar">
          <h2>Panel</h2>
          ${navButton('dashboard', 'Resumen', String(state.clients.length))}
          ${navButton('clients', 'Clientes', String(state.clients.length))}
          ${navButton('planner', 'Planificar', String(state.workouts.length))}
          ${navButton('exercises', 'Biblioteca', String(state.exercises.length))}
          ${navButton('templates', 'Plantillas', String(state.templates.length))}
          ${navButton('feedback', 'Feedback', String(state.feedbacks.length))}
          ${navButton('deploy', 'Publicar gratis', 'GitHub')}
        </aside>
        <main class="main" id="main"></main>
      </div>
    </div>`;
  document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
    currentTab = btn.dataset.tab;
    renderAdmin();
  }));
  document.querySelector('[data-action="backup"]')?.addEventListener('click', showBackupModal);
  document.querySelector('[data-action="logout"]')?.addEventListener('click', () => {
    clearAdminSession();
    render();
  });
  const main = document.getElementById('main');
  if (currentTab === 'dashboard') renderDashboard(main);
  if (currentTab === 'clients') renderClients(main);
  if (currentTab === 'planner') renderPlanner(main);
  if (currentTab === 'exercises') renderExercises(main);
  if (currentTab === 'templates') renderTemplates(main);
  if (currentTab === 'feedback') renderFeedback(main);
  if (currentTab === 'deploy') renderDeploy(main);
}

function navButton(tab, label, meta) {
  return `<button type="button" class="nav-btn ${currentTab === tab ? 'active' : ''}" data-tab="${tab}"><span>${label}</span><small>${meta}</small></button>`;
}

function renderDashboard(main) {
  const todayCount = state.workouts.filter(w => w.date === todayKey()).length;
  const tomorrowCount = state.workouts.filter(w => w.date === todayKey(1)).length;
  main.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div>
          <h1>FisioBeat Training</h1>
          <p>App privada para entregar entrenamientos diarios con enlace + PIN. <span class="badge">v${APP_VERSION}</span></p>
        </div>
        <button type="button" class="btn primary" data-go="clients">Crear cliente</button>
      </div>
      <div class="form-grid three">
        ${statCard('Clientes', state.clients.length, 'Enlaces privados')}
        ${statCard('Entrenos hoy', todayCount, 'Visibles para cliente')}
        ${statCard('Mañana', tomorrowCount, 'Ya programados')}
      </div>
    </section>
    <section class="card">
      <div class="card-header"><div><h2>Flujo recomendado</h2><p>La app no usa servidores ni pagos: tus datos se guardan en este navegador y cada cliente recibe un enlace cifrado.</p></div></div>
      <div class="list">
        <div class="item"><div><div class="item-title">1. Crea cliente</div><div class="item-meta">Nombre + PIN de 4 cifras.</div></div><span class="badge orange">Privado</span></div>
        <div class="item"><div><div class="item-title">2. Crea entrenamientos</div><div class="item-meta">Calentamiento, Fuerza y WOD por fecha.</div></div><span class="badge">Hoy + ayer</span></div>
        <div class="item"><div><div class="item-title">3. Genera enlace</div><div class="item-meta">Se cifra con el PIN. El cliente solo ve hoy y ayer.</div></div><span class="badge green">Gratis</span></div>
      </div>
    </section>`;
  main.querySelector('[data-go="clients"]').addEventListener('click', () => { currentTab = 'clients'; renderAdmin(); });
}

function statCard(title, value, subtitle) {
  return `<div class="training-block"><div class="muted">${escapeHtml(title)}</div><h2 style="font-size:38px;margin:6px 0 0">${escapeHtml(value)}</h2><p class="muted">${escapeHtml(subtitle)}</p></div>`;
}

function renderClients(main) {
  main.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div><h2>Clientes</h2><p>Cada cliente tiene su PIN y su enlace cifrado.</p></div>
        <button type="button" class="btn primary" data-action="new-client">Nuevo cliente</button>
      </div>
      <div class="list">
        ${state.clients.length ? state.clients.map(clientItem).join('') : '<div class="empty">Aún no tienes clientes. Crea el primero para generar su enlace.</div>'}
      </div>
    </section>`;
  main.querySelector('[data-action="new-client"]').addEventListener('click', () => showClientModal());
  main.querySelectorAll('[data-edit-client]').forEach(btn => btn.addEventListener('click', () => showClientModal(btn.dataset.editClient)));
  main.querySelectorAll('[data-delete-client]').forEach(btn => btn.addEventListener('click', () => deleteClient(btn.dataset.deleteClient)));
  main.querySelectorAll('[data-plan-client]').forEach(btn => btn.addEventListener('click', () => {
    selectedClientId = btn.dataset.planClient;
    currentTab = 'planner';
    renderAdmin();
  }));
  main.querySelectorAll('[data-link-client]').forEach(btn => btn.addEventListener('click', () => generateClientLink(btn.dataset.linkClient)));
}

function clientItem(c) {
  const count = state.workouts.filter(w => w.clientId === c.id).length;
  return `
    <div class="item">
      <div>
        <div class="item-title">${escapeHtml(c.name)} ${c.active === false ? '<span class="badge">Inactivo</span>' : '<span class="badge green">Activo</span>'}</div>
        <div class="item-meta">PIN: <strong>${escapeHtml(c.pin || '----')}</strong> · Código: <strong>${escapeHtml(c.publicCode || '')}</strong> · ${count} entrenamientos · ${escapeHtml(c.email || 'sin email')}</div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn" data-plan-client="${c.id}">Planificar</button>
        <button type="button" class="btn primary" data-link-client="${c.id}">Generar enlace</button>
        <button type="button" class="btn" data-edit-client="${c.id}">Editar</button>
        <button type="button" class="btn danger" data-delete-client="${c.id}">Borrar</button>
      </div>
    </div>`;
}

function showClientModal(clientId = '') {
  const client = state.clients.find(c => c.id === clientId) || { id: '', name: '', email: '', phone: '', pin: randomPin(), publicCode: publicCode('client'), active: true };
  modal(`
    <div class="modal-title"><h2>${clientId ? 'Editar cliente' : 'Nuevo cliente'}</h2><button type="button" class="btn ghost" data-close>✕</button></div>
    <div class="form-grid">
      <div class="field"><label>Nombre</label><input class="input" id="client-name" value="${escapeHtml(client.name)}" placeholder="Ej. Pepe"></div>
      <div class="field"><label>PIN</label><input class="input" id="client-pin" value="${escapeHtml(client.pin)}" maxlength="8" placeholder="1234"><span class="help">Recomendado: 4 cifras.</span></div>
      <div class="field"><label>Email opcional</label><input class="input" id="client-email" value="${escapeHtml(client.email || '')}"></div>
      <div class="field"><label>Teléfono opcional</label><input class="input" id="client-phone" value="${escapeHtml(client.phone || '')}"></div>
      <div class="field"><label>Código enlace</label><input class="input" id="client-code" value="${escapeHtml(client.publicCode || publicCode('client'))}"><span class="help">Identificador estable para el enlace del cliente.</span></div>
      <div class="field"><label>Estado</label><select class="select" id="client-active"><option value="true" ${client.active !== false ? 'selected' : ''}>Activo</option><option value="false" ${client.active === false ? 'selected' : ''}>Inactivo</option></select></div>
    </div>
    <div class="btn-row" style="margin-top:16px;justify-content:flex-end">
      <button type="button" class="btn" data-close>Cancelar</button>
      <button type="button" class="btn primary" id="save-client">Guardar</button>
    </div>`);
  document.getElementById('save-client').addEventListener('click', () => {
    const name = document.getElementById('client-name').value.trim();
    const pin = document.getElementById('client-pin').value.trim();
    if (!name) return toast('Falta el nombre del cliente');
    if (!pin) return toast('Falta el PIN');
    const data = {
      id: clientId || id('cl'),
      name,
      pin,
      email: document.getElementById('client-email').value.trim(),
      phone: document.getElementById('client-phone').value.trim(),
      publicCode: document.getElementById('client-code').value.trim() || publicCode('client'),
      active: document.getElementById('client-active').value === 'true',
      createdAt: client.createdAt || new Date().toISOString()
    };
    const idx = state.clients.findIndex(c => c.id === data.id);
    if (idx >= 0) state.clients[idx] = data; else state.clients.push(data);
    selectedClientId = data.id;
    saveState();
    closeModal();
    renderAdmin();
    toast('Cliente guardado');
  });
}

function deleteClient(clientId) {
  const client = state.clients.find(c => c.id === clientId);
  if (!client) return;
  if (!confirm(`Borrar cliente ${client.name} y sus entrenamientos?`)) return;
  state.clients = state.clients.filter(c => c.id !== clientId);
  state.workouts = state.workouts.filter(w => w.clientId !== clientId);
  if (selectedClientId === clientId) selectedClientId = state.clients[0]?.id || '';
  saveState();
  renderAdmin();
  toast('Cliente borrado');
}

function renderPlanner(main, options = {}) {
  if (!state.clients.length) {
    main.innerHTML = `<section class="card"><div class="empty">Primero crea un cliente.</div></section>`;
    return;
  }
  if (!selectedClientId) selectedClientId = state.clients[0].id;
  const savedWorkout = getWorkout(selectedClientId, selectedWorkoutDate);
  const reuseDraft = options.keepDraft === true
    && editingWorkout
    && editingWorkout.clientId === selectedClientId
    && editingWorkout.date === selectedWorkoutDate;
  const workout = reuseDraft ? editingWorkout : (savedWorkout || emptyWorkout(selectedClientId, selectedWorkoutDate));
  editingWorkout = JSON.parse(JSON.stringify(workout));
  main.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div><h2>Planificador</h2><p>Crea la planificación diaria. El cliente solo verá hoy y ayer cuando abra su enlace.</p></div>
        <div class="btn-row">
          <button type="button" class="btn" id="copy-day">Duplicar día</button>
          <button type="button" class="btn" id="save-template">Guardar plantilla</button>
          <button type="button" class="btn primary" id="save-workout">Guardar entreno</button>
        </div>
      </div>
      <div class="form-grid">
        <div class="field"><label>Cliente</label><select class="select" id="planner-client">${state.clients.map(c => `<option value="${c.id}" ${c.id === selectedClientId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Fecha</label><input class="input" id="planner-date" type="date" value="${selectedWorkoutDate}"></div>
      </div>
    </section>
    <section class="card">
      <div class="block-editor">
        ${BLOCKS.map(b => blockEditor(b, editingWorkout.blocks[b.key])).join('')}
      </div>
    </section>
    <section class="card">
      <div class="card-header"><div><h2>Plantillas</h2><p>Carga una plantilla guardada en este entrenamiento.</p></div></div>
      ${state.templates.length ? `<div class="btn-row">${state.templates.map(t => `<button type="button" class="btn" data-load-template="${t.id}">${escapeHtml(t.name)}</button>`).join('')}</div>` : '<div class="empty">Aún no hay plantillas guardadas.</div>'}
    </section>`;

  document.getElementById('planner-client').addEventListener('change', e => { selectedClientId = e.target.value; renderAdmin(); });
  document.getElementById('planner-date').addEventListener('change', e => { selectedWorkoutDate = e.target.value; renderAdmin(); });
  document.getElementById('save-workout').addEventListener('click', saveWorkoutFromUI);
  document.getElementById('copy-day').addEventListener('click', showDuplicateModal);
  document.getElementById('save-template').addEventListener('click', saveTemplateFromUI);
  main.querySelectorAll('[data-add-exercise]').forEach(btn => btn.addEventListener('click', () => addExerciseToBlock(btn.dataset.addExercise)));
  main.querySelectorAll('[data-add-custom]').forEach(btn => btn.addEventListener('click', () => addCustomToBlock(btn.dataset.addCustom)));
  main.querySelectorAll('[data-remove-item]').forEach(btn => btn.addEventListener('click', () => removeItem(btn.dataset.block, btn.dataset.removeItem)));
  main.querySelectorAll('[data-notes]').forEach(textarea => textarea.addEventListener('input', () => savePlannerNotesSilently()));
  main.querySelectorAll('[data-load-template]').forEach(btn => btn.addEventListener('click', () => loadTemplate(btn.dataset.loadTemplate)));
}

function blockEditor(block, data) {
  data = data || emptyBlock();
  return `
    <div class="training-block" data-block="${block.key}">
      <h3><span>${block.label}</span><span class="badge orange">${data.items.length} ejercicios</span></h3>
      <div class="field"><label>Notas del bloque</label><textarea class="textarea" data-notes="${block.key}" placeholder="Ej. 3 rondas suaves, movilidad, activación...">${escapeHtml(data.notes || '')}</textarea></div>
      <div class="exercise-row">
        <div class="field"><label>Añadir desde biblioteca</label><select class="select" data-select-ex="${block.key}">
          <option value="">Elegir ejercicio</option>
          ${state.exercises.map(ex => `<option value="${ex.id}">${escapeHtml(ex.name)} · ${escapeHtml(ex.category)}</option>`).join('')}
        </select></div>
        <button type="button" class="btn" data-add-exercise="${block.key}">Añadir ejercicio</button>
        <button type="button" class="btn" data-add-custom="${block.key}">Ejercicio rápido</button>
      </div>
      <div class="exercise-list">
        ${data.items.length ? data.items.map(item => exercisePill(block.key, item)).join('') : '<div class="empty">Sin ejercicios añadidos.</div>'}
      </div>
    </div>`;
}

function exercisePill(blockKey, item) {
  return `<div class="exercise-pill">
    <div class="exercise-pill-head">
      <div><strong>${escapeHtml(item.name)}</strong><div class="item-meta">${escapeHtml(item.category || '')}</div></div>
      <button type="button" class="btn danger" data-block="${blockKey}" data-remove-item="${item.uid || item.id}">Quitar</button>
    </div>
    ${item.prescription ? `<div class="prescription">${escapeHtml(item.prescription)}</div>` : ''}
    ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}
    ${youtubeCard(item.youtubeUrl, item.name)}
  </div>`;
}

function syncWorkoutFromUI() {
  if (!editingWorkout) editingWorkout = emptyWorkout(selectedClientId, selectedWorkoutDate);
  const clientSelect = document.getElementById('planner-client');
  const dateInput = document.getElementById('planner-date');
  editingWorkout.clientId = clientSelect?.value || selectedClientId || state.clients[0]?.id || '';
  editingWorkout.date = dateInput?.value || selectedWorkoutDate || todayKey();
  selectedClientId = editingWorkout.clientId;
  selectedWorkoutDate = editingWorkout.date;
  editingWorkout.blocks = editingWorkout.blocks || {};
  BLOCKS.forEach(b => {
    const textarea = document.querySelector(`[data-notes="${b.key}"]`);
    editingWorkout.blocks[b.key] = editingWorkout.blocks[b.key] || emptyBlock();
    editingWorkout.blocks[b.key].items = Array.isArray(editingWorkout.blocks[b.key].items) ? editingWorkout.blocks[b.key].items : [];
    editingWorkout.blocks[b.key].notes = textarea ? textarea.value : (editingWorkout.blocks[b.key].notes || '');
  });
}

function savePlannerNotesSilently() {
  if (!editingWorkout) return;
  syncWorkoutFromUI();
  if (!editingWorkout.clientId || !editingWorkout.date) return;
  upsertWorkout(JSON.parse(JSON.stringify(editingWorkout)));
}

function persistPlannerDraft(message = 'Cambios guardados') {
  if (!editingWorkout || !editingWorkout.clientId || !editingWorkout.date) return;
  selectedClientId = editingWorkout.clientId;
  selectedWorkoutDate = editingWorkout.date;
  upsertWorkout(JSON.parse(JSON.stringify(editingWorkout)));
  currentTab = 'planner';
  renderPlanner(document.getElementById('main'), { keepDraft: true });
  toast(message);
}

function addExerciseToBlock(blockKey) {
  syncWorkoutFromUI();
  const select = document.querySelector(`[data-select-ex="${blockKey}"]`);
  const ex = state.exercises.find(e => e.id === select?.value);
  if (!ex) return toast('Elige un ejercicio de la biblioteca');
  editingWorkout.blocks[blockKey] = editingWorkout.blocks[blockKey] || emptyBlock();
  editingWorkout.blocks[blockKey].items = Array.isArray(editingWorkout.blocks[blockKey].items) ? editingWorkout.blocks[blockKey].items : [];
  editingWorkout.blocks[blockKey].items.push({ ...ex, uid: id('item') });
  persistPlannerDraft('Ejercicio añadido y guardado');
}

function addCustomToBlock(blockKey) {
  syncWorkoutFromUI();
  modal(`
    <div class="modal-title"><h2>Ejercicio rápido</h2><button type="button" class="btn ghost" data-close>✕</button></div>
    <div class="form-grid">
      <div class="field"><label>Nombre</label><input class="input" id="custom-name" placeholder="Ej. Press banca 5x5"></div>
      <div class="field"><label>Categoría</label><select class="select" id="custom-category">${CATEGORIES.map(c => `<option>${c}</option>`).join('')}</select></div>
    </div>
    <div class="field" style="margin-top:12px"><label>Series / repeticiones / carga / tiempo</label><input class="input" id="custom-prescription" placeholder="Ej. 5x5 · 60 kg · descanso 2 min"></div>
    <div class="field" style="margin-top:12px"><label>Descripción</label><textarea class="textarea" id="custom-description" placeholder="Técnica, ritmo, adaptaciones o puntos clave..."></textarea></div>
    <div class="field" style="margin-top:12px"><label>Enlace YouTube opcional</label><input class="input" id="custom-youtube" placeholder="https://youtube.com/..."></div>
    <div class="btn-row" style="margin-top:16px;justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn primary" id="save-custom">Añadir</button></div>`);
  document.getElementById('save-custom').addEventListener('click', () => {
    const name = document.getElementById('custom-name').value.trim();
    if (!name) return toast('Falta el nombre');
    syncWorkoutFromUI();
    editingWorkout.blocks[blockKey] = editingWorkout.blocks[blockKey] || emptyBlock();
    editingWorkout.blocks[blockKey].items = Array.isArray(editingWorkout.blocks[blockKey].items) ? editingWorkout.blocks[blockKey].items : [];
    editingWorkout.blocks[blockKey].items.push({
      id: id('custom'), uid: id('item'), name,
      category: document.getElementById('custom-category').value,
      prescription: document.getElementById('custom-prescription').value.trim(),
      description: document.getElementById('custom-description').value.trim(),
      youtubeUrl: document.getElementById('custom-youtube').value.trim()
    });
    closeModal();
    persistPlannerDraft('Ejercicio rápido añadido y guardado');
  });
}

function removeItem(blockKey, itemUid) {
  syncWorkoutFromUI();
  editingWorkout.blocks[blockKey] = editingWorkout.blocks[blockKey] || emptyBlock();
  editingWorkout.blocks[blockKey].items = editingWorkout.blocks[blockKey].items.filter(item => (item.uid || item.id) !== itemUid);
  persistPlannerDraft('Ejercicio quitado y guardado');
}

function saveWorkoutFromUI() {
  syncWorkoutFromUI();
  selectedClientId = editingWorkout.clientId;
  selectedWorkoutDate = editingWorkout.date;
  upsertWorkout(editingWorkout);
  renderAdmin();
  toast('Entrenamiento guardado');
}

function showDuplicateModal() {
  syncWorkoutFromUI();
  modal(`
    <div class="modal-title"><h2>Duplicar entrenamiento</h2><button type="button" class="btn ghost" data-close>✕</button></div>
    <div class="field"><label>Duplicar este entrenamiento al día</label><input class="input" id="duplicate-date" type="date" value="${todayKey(1)}"></div>
    <div class="btn-row" style="margin-top:16px;justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn primary" id="do-duplicate">Duplicar</button></div>`);
  document.getElementById('do-duplicate').addEventListener('click', () => {
    const newDate = document.getElementById('duplicate-date').value;
    if (!newDate) return toast('Elige fecha');
    const clone = JSON.parse(JSON.stringify(editingWorkout));
    clone.id = id('wo');
    clone.date = newDate;
    upsertWorkout(clone);
    selectedWorkoutDate = newDate;
    closeModal();
    renderAdmin();
    toast('Día duplicado');
  });
}

function saveTemplateFromUI() {
  syncWorkoutFromUI();
  modal(`
    <div class="modal-title"><h2>Guardar plantilla</h2><button type="button" class="btn ghost" data-close>✕</button></div>
    <div class="field"><label>Nombre de plantilla</label><input class="input" id="template-name" placeholder="Ej. Pierna fuerza + metcon"></div>
    <div class="btn-row" style="margin-top:16px;justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn primary" id="do-template">Guardar</button></div>`);
  document.getElementById('do-template').addEventListener('click', () => {
    const name = document.getElementById('template-name').value.trim();
    if (!name) return toast('Falta el nombre');
    state.templates.push(normalizeTemplate({
      id: id('tpl'),
      name,
      blocks: JSON.parse(JSON.stringify(editingWorkout.blocks)),
      createdAt: new Date().toISOString()
    }));
    saveState();
    closeModal();
    renderAdmin();
    toast('Plantilla guardada');
  });
}

function loadTemplate(templateId) {
  const tpl = state.templates.find(t => t.id === templateId);
  if (!tpl) return;
  syncWorkoutFromUI();
  editingWorkout.blocks = JSON.parse(JSON.stringify(tpl.blocks || {}));
  BLOCKS.forEach(b => {
    editingWorkout.blocks[b.key] = editingWorkout.blocks[b.key] || emptyBlock();
    editingWorkout.blocks[b.key].items = Array.isArray(editingWorkout.blocks[b.key].items) ? editingWorkout.blocks[b.key].items : [];
  });
  persistPlannerDraft('Plantilla cargada y guardada');
}

function renderExercises(main) {
  main.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div><h2>Biblioteca de ejercicios</h2><p>Guarda tus ejercicios principales con explicación y vídeo de YouTube.</p></div>
        <button type="button" class="btn primary" data-action="new-exercise">Nuevo ejercicio</button>
      </div>
      <div class="list">
        ${state.exercises.length ? state.exercises.map(exerciseItem).join('') : '<div class="empty">Crea ejercicios reutilizables.</div>'}
      </div>
    </section>`;
  main.querySelector('[data-action="new-exercise"]').addEventListener('click', () => showExerciseModal());
  main.querySelectorAll('[data-edit-ex]').forEach(btn => btn.addEventListener('click', () => showExerciseModal(btn.dataset.editEx)));
  main.querySelectorAll('[data-delete-ex]').forEach(btn => btn.addEventListener('click', () => deleteExercise(btn.dataset.deleteEx)));
}

function exerciseItem(ex) {
  return `<div class="item">
    <div>
      <div class="item-title">${escapeHtml(ex.name)}</div>
      <div class="item-meta">${escapeHtml(ex.category)}${ex.youtubeUrl ? ' · con vídeo' : ''}</div>
      ${ex.prescription ? `<div class="prescription compact">${escapeHtml(ex.prescription)}</div>` : ''}
      ${ex.description ? `<div class="item-meta">${escapeHtml(ex.description).slice(0, 120)}${ex.description.length > 120 ? '...' : ''}</div>` : ''}
    </div>
    <div class="btn-row">
      <button type="button" class="btn" data-edit-ex="${ex.id}">Editar</button>
      <button type="button" class="btn danger" data-delete-ex="${ex.id}">Borrar</button>
    </div>
  </div>`;
}

function showExerciseModal(exId = '') {
  const ex = state.exercises.find(e => e.id === exId) || { name: '', category: 'Fuerza', prescription: '', description: '', youtubeUrl: '' };
  modal(`
    <div class="modal-title"><h2>${exId ? 'Editar ejercicio' : 'Nuevo ejercicio'}</h2><button type="button" class="btn ghost" data-close>✕</button></div>
    <div class="form-grid">
      <div class="field"><label>Nombre</label><input class="input" id="ex-name" value="${escapeHtml(ex.name)}" placeholder="Ej. Sentadilla"></div>
      <div class="field"><label>Categoría</label><select class="select" id="ex-category">${CATEGORIES.map(c => `<option ${c === ex.category ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
    </div>
    <div class="field" style="margin-top:12px"><label>Series / repeticiones / carga / tiempo</label><input class="input" id="ex-prescription" value="${escapeHtml(ex.prescription || '')}" placeholder="Ej. 4x8 · RPE 7 · descanso 90 s"></div>
    <div class="field" style="margin-top:12px"><label>Descripción / instrucciones</label><textarea class="textarea" id="ex-description" placeholder="Técnica, ritmo, puntos clave...">${escapeHtml(ex.description)}</textarea></div>
    <div class="field" style="margin-top:12px"><label>Enlace YouTube</label><input class="input" id="ex-youtube" value="${escapeHtml(ex.youtubeUrl)}" placeholder="https://youtube.com/..."></div>
    <div class="btn-row" style="margin-top:16px;justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn primary" id="save-ex">Guardar</button></div>`);
  document.getElementById('save-ex').addEventListener('click', () => {
    const name = document.getElementById('ex-name').value.trim();
    if (!name) return toast('Falta el nombre');
    const data = {
      id: exId || id('ex'),
      name,
      category: document.getElementById('ex-category').value,
      prescription: document.getElementById('ex-prescription').value.trim(),
      description: document.getElementById('ex-description').value.trim(),
      youtubeUrl: document.getElementById('ex-youtube').value.trim()
    };
    const idx = state.exercises.findIndex(e => e.id === data.id);
    if (idx >= 0) state.exercises[idx] = data; else state.exercises.push(data);
    saveState();
    closeModal();
    renderAdmin();
    toast('Ejercicio guardado');
  });
}

function deleteExercise(exId) {
  if (!confirm('Borrar ejercicio de la biblioteca? No se borra de entrenamientos ya creados.')) return;
  state.exercises = state.exercises.filter(e => e.id !== exId);
  saveState();
  renderAdmin();
  toast('Ejercicio borrado');
}

function renderTemplates(main) {
  main.innerHTML = `
    <section class="card">
      <div class="card-header"><div><h2>Plantillas</h2><p>Entrenamientos o estructuras reutilizables.</p></div></div>
      <div class="list">
        ${state.templates.length ? state.templates.map(tpl => `
          <div class="item">
            <div><div class="item-title">${escapeHtml(tpl.name)}</div><div class="item-meta">${new Date(tpl.createdAt).toLocaleDateString('es-ES')}</div></div>
            <button type="button" class="btn danger" data-delete-template="${tpl.id}">Borrar</button>
          </div>`).join('') : '<div class="empty">Guarda plantillas desde el planificador.</div>'}
      </div>
    </section>`;
  main.querySelectorAll('[data-delete-template]').forEach(btn => btn.addEventListener('click', () => {
    state.templates = state.templates.filter(t => t.id !== btn.dataset.deleteTemplate);
    saveState();
    renderAdmin();
    toast('Plantilla borrada');
  }));
}

function renderFeedback(main) {
  const feedbacks = [...state.feedbacks].sort((a, b) => String(b.updated_at || '').localeCompare(String(a.updated_at || '')));
  main.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div><h2>Feedback de clientes</h2><p>Respuestas guardadas desde la vista cliente.</p></div>
        <button type="button" class="btn" id="refresh-feedback">Actualizar</button>
      </div>
      <div class="list">
        ${feedbacks.length ? feedbacks.map(feedbackItem).join('') : '<div class="empty">Aún no hay feedback guardado.</div>'}
      </div>
    </section>`;
  main.querySelector('#refresh-feedback')?.addEventListener('click', async () => {
    try {
      await loadCloudState(adminPassword);
      renderAdmin();
      toast('Feedback actualizado');
    } catch (error) {
      toast('No se pudo actualizar');
    }
  });
}

function feedbackItem(feedback) {
  return `
    <div class="item feedback-item">
      <div>
        <div class="item-title">${escapeHtml(feedback.client_name || 'Cliente')}</div>
        <div class="item-meta">${escapeHtml(feedback.workout_date || '')} · ${feedback.completed ? 'Completado' : 'Pendiente'} · Esfuerzo: ${escapeHtml(displayRpe(feedback.effort))} · Molestias: ${escapeHtml(displayPain(feedback.pain))}</div>
        ${feedback.note ? `<p>${escapeHtml(feedback.note)}</p>` : '<div class="item-meta">Sin nota libre.</div>'}
      </div>
      <span class="badge">${escapeHtml(feedback.updated_at ? new Date(feedback.updated_at).toLocaleString('es-ES') : '')}</span>
    </div>`;
}

function renderDeploy(main) {
  main.innerHTML = `
    <section class="card">
      <div class="card-header"><div><h2>Publicar</h2><p>La web se aloja en GitHub Pages y los datos se guardan en Supabase.</p></div></div>
      <div class="list">
        <div class="item"><div><div class="item-title">1. Sube estos archivos a GitHub</div><div class="item-meta">index.html, app.js, style.css, manifest, sw.js y logo.png.</div></div><span class="badge green">Gratis</span></div>
        <div class="item"><div><div class="item-title">2. Activa GitHub Pages</div><div class="item-meta">Settings → Pages → Deploy from branch → main → /root.</div></div><span class="badge">URL pública</span></div>
        <div class="item"><div><div class="item-title">3. Ejecuta el SQL de Supabase</div><div class="item-meta">Crea tablas, funciones y seguridad RLS antes de usar la app.</div></div><span class="badge orange">Base de datos</span></div>
      </div>
    </section>
    <section class="card">
      <div class="card-header"><div><h2>Modelo de datos</h2></div></div>
      <p class="muted">El admin guarda clientes, ejercicios, plantillas y entrenamientos en Supabase. El cliente usa un enlace estable y solo recibe hoy/ayer tras validar su PIN.</p>
    </section>`;
}

async function generateClientLink(clientId) {
  const client = state.clients.find(c => c.id === clientId);
  if (!client) return;
  if (client.active === false) return toast('Este cliente está inactivo. Actívalo antes de generar enlace.');
  if (editingWorkout && editingWorkout.clientId === clientId) {
    try {
      syncWorkoutFromUI();
      upsertWorkout(JSON.parse(JSON.stringify(editingWorkout)));
    } catch (error) {
      console.warn('No se pudo sincronizar el borrador antes de generar enlace', error);
    }
  }
  const workouts = state.workouts.filter(w => w.clientId === clientId);
  if (!workouts.length) return toast('Este cliente aún no tiene entrenamientos');
  try {
    await saveCloudState();
    const basePath = location.pathname.replace(/[^/]*$/, '');
    const base = `${location.origin}${basePath}`;
    const url = `${base}client.html?client=${encodeURIComponent(client.publicCode || client.id)}`;
    modal(`
      <div class="modal-title"><h2>Enlace para ${escapeHtml(client.name)}</h2><button type="button" class="btn ghost" data-close>✕</button></div>
      <p class="muted">Enlace estable conectado a Supabase. Envía este enlace una sola vez junto con el PIN. Cuando programes nuevos días, el cliente seguirá usando el mismo enlace.</p>
      <div class="field"><label>PIN</label><div class="codebox">${escapeHtml(client.pin)}</div></div>
      <div class="field" style="margin-top:12px"><label>Enlace privado</label><div class="codebox" id="generated-url">${escapeHtml(url)}</div></div>
      <div class="btn-row" style="margin-top:16px"><button type="button" class="btn primary" id="copy-generated">Copiar enlace</button><button type="button" class="btn" id="open-generated">Probar enlace</button></div>`);
    document.getElementById('copy-generated').addEventListener('click', () => copyText(url, 'Enlace copiado'));
    document.getElementById('open-generated').addEventListener('click', () => window.open(url, '_blank'));
  } catch (error) {
    console.error(error);
    toast('No se pudo guardar en Supabase antes de generar enlace');
  }
}

async function encryptPayload(payload, pin) {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(pin, salt);
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(payload)));
  const bundle = new Uint8Array(salt.length + iv.length + cipher.byteLength);
  bundle.set(salt, 0);
  bundle.set(iv, salt.length);
  bundle.set(new Uint8Array(cipher), salt.length + iv.length);
  return base64UrlEncode(bundle);
}

async function decryptPayload(token, pin) {
  const data = base64UrlDecode(token);
  const salt = data.slice(0, 16);
  const iv = data.slice(16, 28);
  const cipher = data.slice(28);
  const key = await deriveKey(pin, salt);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  return JSON.parse(new TextDecoder().decode(plain));
}

function normalizeClientPayload(payload = {}) {
  const safe = payload && typeof payload === 'object' ? payload : {};
  const clientName = String(safe.clientName || safe.client?.name || '').trim();
  return {
    payloadVersion: safe.payloadVersion || safe.v || 1,
    generatedAt: safe.generatedAt || '',
    clientName,
    client: { name: clientName },
    workouts: Array.isArray(safe.workouts) ? safe.workouts.map(normalizeWorkout) : [],
    feedbacks: Array.isArray(safe.feedbacks) ? safe.feedbacks.map(normalizeFeedback) : []
  };
}

async function deriveKey(pin, salt) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(String(pin)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function base64UrlEncode(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.slice(i, i + chunk));
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function base64UrlDecode(str) {
  const b64 = str.replaceAll('-', '+').replaceAll('_', '/') + '='.repeat((4 - str.length % 4) % 4);
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function renderClientGate(code = '', fromCache = false) {
  code = code || getClientCodeFromLocation() || getClientCache()?.code || '';
  if (!code) return renderMissingClientPlan();
  saveClientCode(code);
  clientAccess.code = code;
  $app.innerHTML = `
    <div class="client-shell">
      <div class="client-hero">
        <img src="logo.png" alt="FisioBeat logo">
        <h1>${escapeHtml(t('gateTitle'))}</h1>
        <p>${escapeHtml(t('gateText'))}</p>
        ${languageSwitchHtml()}
      </div>
      <section class="day-card">
        <div class="field"><label>${escapeHtml(t('pinLabel'))}</label><input class="input" id="client-pin" inputmode="numeric" placeholder="${escapeHtml(t('pinPlaceholder'))}" autofocus></div>
        <button type="button" class="btn primary block" id="unlock-plan" style="margin-top:12px">${escapeHtml(t('enter'))}</button>
        <p class="muted" style="font-size:13px">${escapeHtml(t('visibleInfo'))}</p>
      </section>
    </div>`;
  attachLanguageSwitch();
  document.getElementById('unlock-plan').addEventListener('click', async () => {
    const pin = document.getElementById('client-pin').value.trim();
    if (!pin) return toast(t('enterPin'));
    try {
      const payload = await supabaseRpc('client_get_plan', {
        client_code: code,
        client_pin: pin,
        visible_today: todayKey()
      });
      clientPayload = normalizeClientPayload(payload);
      clientFeedback = {};
      clientPayload.feedbacks.forEach(feedback => {
        if (!feedback.workout_id) return;
        clientFeedback[feedback.workout_id] = {
          completed: feedback.completed,
          rpe: feedback.effort,
          pain: feedback.pain,
          note: feedback.note
        };
      });
      clientAccess = { code, pin };
      saveClientCode(code);
      renderClientView();
    } catch (error) {
      console.error(error);
      toast(t('wrongPin'));
    }
  });
  document.getElementById('client-pin').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('unlock-plan').click(); });
}

function renderMissingClientPlan() {
  $app.innerHTML = `
    <div class="client-shell">
      <div class="client-hero">
        <img src="logo.png" alt="FisioBeat logo">
        <h1>${escapeHtml(t('missingPlanTitle'))}</h1>
        <p>${escapeHtml(t('missingPlanText'))}</p>
        ${languageSwitchHtml()}
      </div>
      <section class="day-card">
        <div class="empty">${escapeHtml(t('missingPlanHelp'))}</div>
        <button type="button" class="btn" id="go-admin" style="margin-top:14px">${escapeHtml(t('trainerAccess'))}</button>
      </section>
    </div>`;
  attachLanguageSwitch();
  document.getElementById('go-admin')?.addEventListener('click', () => {
    clearClientCode();
    location.href = './index.html';
  });
}

function renderClientView() {
  if (!clientPayload) return renderClientGate();
  const clientName = clientPayload.clientName || clientPayload.client?.name || 'FisioBeat';
  const todayWorkout = clientPayload.workouts.find(w => w.date === todayKey(0));
  const yesterdayWorkout = clientPayload.workouts.find(w => w.date === todayKey(-1));
  const selectedWorkout = selectedClientDay === 'yesterday' ? yesterdayWorkout : todayWorkout;
  $app.innerHTML = `
    <div class="client-shell">
      <div class="client-hero">
        <img src="logo.png" alt="FisioBeat logo">
        <h1>${escapeHtml(clientName)}</h1>
        <p>${escapeHtml(t('trainingPlan'))} · ${escapeHtml(formatDate(todayKey(), clientLang))}</p>
        ${languageSwitchHtml()}
      </div>
      <div class="day-switch">
        <button type="button" class="${selectedClientDay === 'today' ? 'active' : ''}" data-client-day="today">${escapeHtml(t('today'))}</button>
        <button type="button" class="${selectedClientDay === 'yesterday' ? 'active' : ''}" data-client-day="yesterday">${escapeHtml(t('yesterday'))}</button>
      </div>
      ${selectedWorkout ? dayCard(selectedWorkout) : `<section class="day-card"><div class="empty">${escapeHtml(selectedClientDay === 'today' ? 'No hay entrenamiento para hoy.' : 'No hay entrenamiento para ayer.')}</div></section>`}
    </div>`;
  attachLanguageSwitch();
  document.querySelectorAll('[data-client-day]').forEach(btn => btn.addEventListener('click', () => {
    selectedClientDay = btn.dataset.clientDay;
    renderClientView();
  }));
  document.querySelectorAll('[data-rpe]').forEach(btn => btn.addEventListener('click', () => setClientRpe(btn.dataset.workout, btn.dataset.rpe)));
  document.querySelectorAll('[data-pain]').forEach(btn => btn.addEventListener('click', () => setClientPain(btn.dataset.workout, btn.dataset.pain)));
  document.querySelectorAll('[data-complete]').forEach(btn => btn.addEventListener('click', () => completeWorkout(btn.dataset.complete)));
  document.querySelectorAll('[data-copy-feedback]').forEach(btn => btn.addEventListener('click', () => copyFeedback(btn.dataset.copyFeedback)));
  document.querySelectorAll('[data-note]').forEach(el => el.addEventListener('input', () => scheduleClientFeedbackSave(el.dataset.note)));
}

function dayCard(workout) {
  const dayLabel = workout.date === todayKey() ? t('today') : t('yesterday');
  const fb = clientFeedback[workout.id] || {};
  return `<section class="day-card">
    <div class="day-title">
      <div><h2>${dayLabel}</h2><p class="muted">${escapeHtml(formatDate(workout.date, clientLang))}</p></div>
      ${fb.completed ? `<span class="badge green">${escapeHtml(t('completed'))}</span>` : `<span class="badge orange">${escapeHtml(t('pending'))}</span>`}
    </div>
    <div class="accordion">
      ${BLOCKS.map((b, idx) => blockView({ ...b, label: clientBlockLabel(b.key) }, workout.blocks[b.key], idx === 0)).join('')}
    </div>
    <div class="feedback">
      <label class="muted">${escapeHtml(t('perceivedEffort'))}</label>
      <div class="segmented">
        ${RPE_OPTIONS.map(o => `<button type="button" class="${(fb.rpe === o.key || fb.rpe === I18N.es[o.labelKey]) ? 'active' : ''}" data-workout="${workout.id}" data-rpe="${o.key}">${escapeHtml(t(o.labelKey))}</button>`).join('')}
      </div>
      <label class="muted">${escapeHtml(t('pain'))}</label>
      <div class="segmented" style="grid-template-columns:repeat(2,1fr)">
        ${PAIN_OPTIONS.map(o => `<button type="button" class="${(fb.pain === o.key || fb.pain === I18N.es[o.labelKey]) ? 'active' : ''}" data-workout="${workout.id}" data-pain="${o.key}">${escapeHtml(t(o.labelKey))}</button>`).join('')}
      </div>
      <div class="field"><label>${escapeHtml(t('noteForJacobo'))}</label><textarea class="textarea" data-note="${workout.id}" placeholder="${escapeHtml(t('notePlaceholder'))}">${escapeHtml(fb.note || '')}</textarea></div>
      <div class="btn-row"><button type="button" class="btn primary" data-complete="${workout.id}">${escapeHtml(t('markCompleted'))}</button><button type="button" class="btn" data-copy-feedback="${workout.id}">${escapeHtml(t('copyFeedback'))}</button></div>
    </div>
  </section>`;
}

function blockView(block, data, open) {
  data = data || emptyBlock();
  const notes = (data.notes || '').trim();
  const items = Array.isArray(data.items) ? data.items : [];
  const hasContent = Boolean(notes) || items.length > 0;
  return `<details ${open ? 'open' : ''}>
    <summary><span>${block.label}</span><span>⌄</span></summary>
    <div class="content">
      ${hasContent ? '' : `<div class="empty">${escapeHtml(t('noContent'))}</div>`}
      ${notes ? `<div class="block-notes"><div class="block-notes-label">${escapeHtml(t('blockNotesLabel'))}</div><pre>${escapeHtml(notes)}</pre></div>` : ''}
      <div class="exercise-list">
        ${items.map(item => `<div class="exercise-pill"><strong>${escapeHtml(item.name)}</strong>${item.prescription ? `<div class="prescription">${escapeHtml(item.prescription)}</div>` : ''}${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}${youtubeCard(item.youtubeUrl, item.name)}</div>`).join('')}
      </div>
    </div>
  </details>`;
}

function setClientRpe(workoutId, rpe) {
  clientFeedback[workoutId] = clientFeedback[workoutId] || {};
  clientFeedback[workoutId].rpe = rpe;
  persistVisibleNotes();
  saveClientFeedback(workoutId).catch(() => toast('No se pudo guardar feedback'));
  renderClientView();
}

function setClientPain(workoutId, pain) {
  clientFeedback[workoutId] = clientFeedback[workoutId] || {};
  clientFeedback[workoutId].pain = pain;
  persistVisibleNotes();
  saveClientFeedback(workoutId).catch(() => toast('No se pudo guardar feedback'));
  renderClientView();
}

function persistVisibleNotes() {
  document.querySelectorAll('[data-note]').forEach(el => {
    const workoutId = el.dataset.note;
    clientFeedback[workoutId] = clientFeedback[workoutId] || {};
    clientFeedback[workoutId].note = el.value;
  });
}

function completeWorkout(workoutId) {
  persistVisibleNotes();
  clientFeedback[workoutId] = clientFeedback[workoutId] || {};
  clientFeedback[workoutId].completed = true;
  clientFeedback[workoutId].completedAt = new Date().toISOString();
  saveClientFeedback(workoutId).catch(() => toast('No se pudo guardar feedback'));
  renderClientView();
  toast(t('completedToast'));
}

function scheduleClientFeedbackSave(workoutId) {
  persistVisibleNotes();
  clearTimeout(clientFeedbackSaveTimers[workoutId]);
  clientFeedbackSaveTimers[workoutId] = setTimeout(() => {
    saveClientFeedback(workoutId).catch(() => toast('No se pudo guardar feedback'));
  }, 700);
}

async function saveClientFeedback(workoutId) {
  if (!clientAccess.code || !clientAccess.pin) return;
  const workout = clientPayload?.workouts?.find(w => w.id === workoutId);
  if (!workout) return;
  const fb = clientFeedback[workoutId] || {};
  await supabaseRpc('client_submit_feedback', {
    client_code: clientAccess.code,
    client_pin: clientAccess.pin,
    workout_id_input: workoutId,
    workout_date_input: workout.date,
    completed_input: fb.completed === true,
    effort_input: fb.rpe || '',
    pain_input: fb.pain || '',
    note_input: fb.note || ''
  });
}

function copyFeedback(workoutId) {
  persistVisibleNotes();
  const workout = clientPayload.workouts.find(w => w.id === workoutId);
  const fb = clientFeedback[workoutId] || {};
  const clientName = clientPayload.clientName || clientPayload.client?.name || 'FisioBeat';
  const text = `${t('feedbackTitle')} ${clientName}\n${t('date')}: ${workout?.date || ''}\n${t('completed')}: ${fb.completed ? t('yes') : t('no')}\n${t('effort')}: ${displayRpe(fb.rpe)}\n${t('discomfort')}: ${displayPain(fb.pain)}\n${t('note')}: ${fb.note || '-'}`;
  if (navigator.share) {
    navigator.share({ text }).catch(() => copyText(text, t('copiedFeedback')));
  } else {
    copyText(text, t('copiedFeedback'));
  }
}

function modal(html) {
  closeModal();
  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop';
  wrap.innerHTML = `<div class="modal-card">${html}</div>`;
  document.body.appendChild(wrap);
  wrap.addEventListener('click', e => {
    if (e.target === wrap || e.target.matches('[data-close]')) closeModal();
  });
}

function closeModal() {
  document.querySelector('.modal-backdrop')?.remove();
}

function showBackupModal() {
  const json = JSON.stringify(state, null, 2);
  modal(`
    <div class="modal-title"><h2>Backup</h2><button type="button" class="btn ghost" data-close>✕</button></div>
    <p class="muted">Exporta tus datos para no perder clientes, ejercicios, plantillas y entrenamientos.</p>
    <div class="btn-row"><button type="button" class="btn primary" id="export-backup">Descargar backup</button><button type="button" class="btn" id="copy-backup">Copiar JSON</button></div>
    <div class="field" style="margin-top:16px"><label>Importar backup</label><textarea class="textarea" id="import-json" placeholder="Pega aquí un backup JSON"></textarea></div>
    <button type="button" class="btn" id="import-backup" style="margin-top:10px">Importar</button>`);
  document.getElementById('export-backup').addEventListener('click', () => {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fisiobeat-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById('copy-backup').addEventListener('click', () => copyText(json, 'Backup copiado'));
  document.getElementById('import-backup').addEventListener('click', () => {
    try {
      const next = normalizeState(JSON.parse(document.getElementById('import-json').value));
      if (!confirm('Esto reemplazará los datos actuales de este navegador. Continuar?')) return;
      state = next;
      saveState();
      closeModal();
      renderAdmin();
      toast('Backup importado');
    } catch (error) {
      toast('JSON no válido');
    }
  });
}
