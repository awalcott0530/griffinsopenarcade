const games = [
  { title: 'Neon Dash', category: 'Arcade', rating: '4.9', icon: '🚀', art: 'neon', description: 'Dodge the asteroids. Chase the high score.', tag: 'FEATURED' },
  { title: 'Tile Tumble', category: 'Puzzle', rating: '4.8', icon: '🧩', art: 'tiles', description: 'Match the tiles and find your flow.', tag: 'BRAIN TEASER' },
  { title: 'Pixel Quest', category: 'Adventure', rating: '4.7', icon: '🗡️', art: 'pixel', description: 'A tiny hero. A very big adventure.', tag: 'PLAYER FAVORITE' },
  { title: 'Star Hopper', category: 'Arcade', rating: '4.8', icon: '🪐', art: 'space', description: 'Hop between worlds. Mind the gaps.', tag: 'QUICK PLAY' },
  { title: 'Dungeon Deli', category: 'Strategy', rating: '4.6', icon: '🏰', art: 'dungeon', description: 'Plan your path through the dungeon.', tag: 'THINK AHEAD' },
  { title: 'Memory Garden', category: 'Puzzle', rating: '4.9', icon: '🌼', art: 'memory', description: 'Remember the pattern. Grow your garden.', tag: 'FEEL-GOOD' },
  { title: 'Tower Tinker', category: 'Strategy', rating: '4.7', icon: '🗼', art: 'tower', description: 'Build it high. Keep it standing.', tag: 'ONE MORE TRY' },
  { title: 'Orbit Oddity', category: 'Adventure', rating: '4.8', icon: '🛸', art: 'orbit', description: 'A curious little trip around the cosmos.', tag: 'HIDDEN GEM' },
];

const loadingScreen = document.querySelector('#loading-screen');
const backgroundPicker = document.querySelector('#background-picker');
const backgroundForm = document.querySelector('#background-form');
const backgroundFeedback = document.querySelector('#background-feedback');
const orbitProgress = document.querySelector('#orbit-progress');
const orbitProgressFill = document.querySelector('#orbit-progress-fill');
const orbitRemaining = document.querySelector('#orbit-remaining');
const preferenceSurvey = document.querySelector('#preference-survey');
const surveyForm = document.querySelector('#survey-form');
const surveyFeedback = document.querySelector('#survey-feedback');
const avatarDialog = document.querySelector('#avatar-creator');
const avatarForm = document.querySelector('#avatar-form');
const avatarFeedback = document.querySelector('#avatar-feedback');
const avatarPreview = document.querySelector('#avatar-preview');
const avatarCharacters = { pilot: '🧑‍🚀', robot: '🤖', cat: '🐱', alien: '👽' };
const avatarColors = { violet: '#a78bfa', mint: '#80dfb5', coral: '#ff887f', gold: '#edc56f' };
const avatarStorageKey = 'griffins-open-arcade-avatar';
const avatarProfileIcon = document.querySelector('#avatar-profile-icon');
const avatarProfileName = document.querySelector('#avatar-profile-name');
const surveyQuestionNames = ['survey-mood', 'survey-play-style', 'survey-session-length', 'survey-world', 'survey-priority'];
const themeStorageKey = 'griffins-open-arcade-theme';
const playerDialog = document.querySelector('#player-dialog');
const accountPanel = document.querySelector('#account-panel');
const playerDashboard = document.querySelector('#player-dashboard');
const accountForm = document.querySelector('#account-form');
const accountFeedback = document.querySelector('#account-feedback');
const dashboardFeedback = document.querySelector('#dashboard-feedback');
const accountSubmit = document.querySelector('#account-submit');
const accountModeToggle = document.querySelector('#account-mode-toggle');
let accountMode = 'login';
let playerState = null;
const backgroundPalettes = {
  violet: { bg: '#090b13', accent: '#a78bfa', glow: 'rgba(167,139,250,.11)', grid: 'rgba(167,139,250,.07)', mint: '#a6f2d1' },
  ocean: { bg: '#08121a', accent: '#7dbef5', glow: 'rgba(72,159,212,.13)', grid: 'rgba(96,186,238,.07)', mint: '#90eedb' },
  ember: { bg: '#140d10', accent: '#ff9b86', glow: 'rgba(226,103,87,.13)', grid: 'rgba(255,146,118,.07)', mint: '#ffd18a' },
  forest: { bg: '#09130f', accent: '#8ed8ac', glow: 'rgba(82,173,120,.13)', grid: 'rgba(125,215,155,.07)', mint: '#d4ed9b' },
};
let savedAvatar = loadAvatar();
let createAvatarAfterSurvey = false;
let savedTheme = loadTheme();
let themeSaved = false;
updateAvatarProfile(savedAvatar);
applyTheme(savedTheme);

const loadingDuration = 18000;
const loadingStartedAt = performance.now();

function updateLoadingProgress() {
  const elapsed = Math.min(performance.now() - loadingStartedAt, loadingDuration);
  const percentage = Math.floor((elapsed / loadingDuration) * 100);
  orbitProgressFill.style.width = `${percentage}%`;
  orbitProgress.setAttribute('aria-valuenow', String(percentage));
  orbitRemaining.textContent = `${Math.ceil((loadingDuration - elapsed) / 1000)}s`;
  if (elapsed < loadingDuration) window.setTimeout(updateLoadingProgress, 100);
}

updateLoadingProgress();
let loadingFinished = false;
function finishLoading() {
  if (loadingFinished) return;
  loadingFinished = true;
  loadingScreen.hidden = true;
  showBackgroundPicker();
}

window.setTimeout(() => {
  loadingScreen.classList.add('is-hidden');
  window.setTimeout(finishLoading, 500);
}, loadingDuration);
loadingScreen.addEventListener('transitionend', (event) => {
  if (event.target === loadingScreen && event.propertyName === 'opacity') finishLoading();
});

function loadTheme() {
  try {
    const saved = JSON.parse(localStorage.getItem(themeStorageKey) || 'null');
    if (saved === null) return { color: 'violet', design: 'stars' };
    if (!Object.hasOwn(backgroundPalettes, saved.color) || !['stars', 'grid', 'glow'].includes(saved.design)) {
      throw new TypeError('Saved background preferences are invalid.');
    }
    return saved;
  } catch (error) {
    console.error('Could not load the saved arcade appearance.', error);
    backgroundFeedback.textContent = 'Your saved background could not be loaded. Choose a new look.';
    backgroundFeedback.classList.add('error');
    return { color: 'violet', design: 'stars' };
  }
}

function applyTheme(theme) {
  const palette = backgroundPalettes[theme.color];
  document.documentElement.style.setProperty('--bg', palette.bg);
  document.documentElement.style.setProperty('--purple', palette.accent);
  document.documentElement.style.setProperty('--mint', palette.mint);
  document.documentElement.style.setProperty('--background-glow', palette.glow);
  document.documentElement.style.setProperty('--grid-line', palette.grid);
  document.body.dataset.backgroundDesign = theme.design;
}

function getThemeChoice() {
  return {
    color: backgroundForm.querySelector('input[name="background-color"]:checked')?.value,
    design: backgroundForm.querySelector('input[name="background-design"]:checked')?.value,
  };
}

function showBackgroundPicker() {
  backgroundForm.querySelectorAll('input[name="background-color"]').forEach((input) => {
    input.checked = input.value === savedTheme.color;
  });
  backgroundForm.querySelectorAll('input[name="background-design"]').forEach((input) => {
    input.checked = input.value === savedTheme.design;
  });
  backgroundFeedback.textContent = '';
  backgroundFeedback.classList.remove('error');
  themeSaved = false;
  applyTheme(savedTheme);
  backgroundPicker.showModal();
}

backgroundForm.addEventListener('change', () => {
  const choice = getThemeChoice();
  if (backgroundPalettes[choice.color] && ['stars', 'grid', 'glow'].includes(choice.design)) applyTheme(choice);
});
backgroundForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const choice = getThemeChoice();
  backgroundFeedback.classList.remove('error');
  if (!backgroundPalettes[choice.color] || !['stars', 'grid', 'glow'].includes(choice.design)) {
    backgroundFeedback.textContent = 'Choose a background color and design.';
    backgroundFeedback.classList.add('error');
    return;
  }
  try {
    if (playerState) {
      await apiRequest('/api/profile/theme', { method: 'PATCH', body: choice });
    }
    localStorage.setItem(themeStorageKey, JSON.stringify(choice));
    savedTheme = choice;
    themeSaved = true;
    backgroundPicker.close();
  } catch (error) {
    console.error('Could not save the arcade appearance.', error);
    backgroundFeedback.textContent = playerState ? error.message : 'Your background choice could not be saved in this browser.';
    backgroundFeedback.classList.add('error');
  }
});
backgroundPicker.addEventListener('close', () => {
  if (!themeSaved) applyTheme(savedTheme);
  themeSaved = false;
  showSurvey();
});
document.querySelector('#close-background-picker').addEventListener('click', () => backgroundPicker.close());
document.querySelector('#skip-background-picker').addEventListener('click', () => backgroundPicker.close());
backgroundPicker.addEventListener('click', (event) => {
  if (event.target === backgroundPicker) backgroundPicker.close();
});

function loadAvatar() {
  try {
    const avatar = JSON.parse(localStorage.getItem(avatarStorageKey) || 'null');
    if (avatar === null) return null;
    if (
      typeof avatar.name !== 'string' || !avatar.name.trim() || avatar.name.length > 20 ||
      !Object.hasOwn(avatarCharacters, avatar.character) ||
      !Object.hasOwn(avatarColors, avatar.color)
    ) {
      throw new TypeError('Saved avatar data is invalid.');
    }
    return avatar;
  } catch (error) {
    console.error('Could not load the saved game avatar.', error);
    avatarFeedback.textContent = 'Your saved avatar could not be loaded. You can create a new one.';
    avatarFeedback.classList.add('error');
    return null;
  }
}

function updateAvatarProfile(avatar) {
  avatarProfileIcon.textContent = avatar ? avatar.item?.icon || avatarCharacters[avatar.character] : '✦';
  avatarProfileName.textContent = avatar ? avatar.name : 'Make avatar';
  avatarProfileName.title = avatar ? avatar.name : 'Create your game avatar';
  document.querySelector('#open-avatar-creator').setAttribute(
    'aria-label',
    avatar ? `Edit ${avatar.name}'s game avatar` : 'Create your game avatar',
  );
}

function updateAvatarPreview() {
  const character = avatarForm.querySelector('input[name="character"]:checked')?.value || 'pilot';
  const color = avatarForm.querySelector('input[name="color"]:checked')?.value || 'violet';
  document.querySelector('#avatar-preview-icon').textContent = avatarCharacters[character];
  avatarPreview.style.setProperty('--avatar-color', avatarColors[color]);
}

function showAvatarCreator() {
  avatarForm.reset();
  document.querySelector('#avatar-name').value = savedAvatar?.name || '';
  if (savedAvatar) {
    avatarForm.querySelector(`input[name="character"][value="${savedAvatar.character}"]`).checked = true;
    avatarForm.querySelector(`input[name="color"][value="${savedAvatar.color}"]`).checked = true;
  }
  avatarFeedback.textContent = '';
  avatarFeedback.classList.remove('error');
  updateAvatarPreview();
  avatarDialog.showModal();
}

function showSurvey() {
  try {
    const saved = JSON.parse(localStorage.getItem('griffins-open-arcade-preferences') || '[]');
    const savedPreferences = Array.isArray(saved) ? saved : saved?.genres;
    const savedAnswers = Array.isArray(saved) ? {} : saved?.answers;
    if (!Array.isArray(savedPreferences)) throw new TypeError('Saved game preferences must include a genre list.');
    surveyForm.querySelectorAll('input[name="game-type"]').forEach((input) => {
      input.checked = savedPreferences.includes(input.value);
    });
    surveyForm.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.checked = savedAnswers?.[input.name] === input.value;
    });
  } catch (error) {
    console.error('Could not load saved game preferences.', error);
    surveyFeedback.textContent = 'Saved picks could not be loaded. You can still submit new choices.';
    surveyFeedback.classList.add('error');
  }
  preferenceSurvey.showModal();
}

preferenceSurvey.addEventListener('close', () => {
  if (createAvatarAfterSurvey) {
    createAvatarAfterSurvey = false;
    if (!savedAvatar) showAvatarCreator();
  }
});

surveyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const choices = [...surveyForm.querySelectorAll('input[name="game-type"]:checked')].map((input) => input.value);
  surveyFeedback.classList.remove('error');
  if (choices.length === 0) {
    surveyFeedback.textContent = 'Choose at least one game genre.';
    surveyFeedback.classList.add('error');
    return;
  }
  const answers = Object.fromEntries(surveyQuestionNames.map((name) => [
    name,
    surveyForm.querySelector(`input[name="${name}"]:checked`)?.value,
  ]));
  const unanswered = surveyQuestionNames.find((name) => !answers[name]);
  if (unanswered) {
    surveyFeedback.textContent = 'Please answer all five new questions before saving.';
    surveyFeedback.classList.add('error');
    surveyForm.querySelector(`input[name="${unanswered}"]`)?.focus();
    return;
  }
  try {
    localStorage.setItem('griffins-open-arcade-preferences', JSON.stringify({ genres: choices, answers }));
    surveyFeedback.textContent = 'Thanks for sharing your picks! :D';
    createAvatarAfterSurvey = true;
    window.setTimeout(() => {
      if (preferenceSurvey.open) preferenceSurvey.close();
    }, 700);
  } catch (error) {
    console.error('Could not save game preferences.', error);
    surveyFeedback.textContent = 'Your picks could not be saved in this browser. Please try again.';
    surveyFeedback.classList.add('error');
  }
});

document.querySelector('#close-survey').addEventListener('click', () => preferenceSurvey.close());
document.querySelector('#skip-survey').addEventListener('click', () => preferenceSurvey.close());
preferenceSurvey.addEventListener('click', (event) => {
  if (event.target === preferenceSurvey) preferenceSurvey.close();
});

document.querySelector('#open-avatar-creator').addEventListener('click', showAvatarCreator);
document.querySelector('#close-avatar').addEventListener('click', () => avatarDialog.close());
document.querySelector('#skip-avatar').addEventListener('click', () => avatarDialog.close());
avatarDialog.addEventListener('click', (event) => {
  if (event.target === avatarDialog) avatarDialog.close();
});
avatarForm.addEventListener('change', updateAvatarPreview);
avatarForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.querySelector('#avatar-name').value.trim();
  const character = avatarForm.querySelector('input[name="character"]:checked')?.value;
  const color = avatarForm.querySelector('input[name="color"]:checked')?.value;
  avatarFeedback.classList.remove('error');
  if (!name || name.length > 20 || !avatarCharacters[character] || !avatarColors[color]) {
    avatarFeedback.textContent = 'Enter a player name and choose a character and color.';
    avatarFeedback.classList.add('error');
    return;
  }

  const avatar = { name, character, color };
  try {
    if (playerState) {
      setPlayerState(await apiRequest('/api/profile/avatar', { method: 'PATCH', body: avatar }));
    } else {
      localStorage.setItem(avatarStorageKey, JSON.stringify(avatar));
      savedAvatar = avatar;
      updateAvatarProfile(savedAvatar);
    }
    avatarFeedback.textContent = 'Avatar saved. Looking good!';
    window.setTimeout(() => avatarDialog.close(), 700);
  } catch (error) {
    console.error('Could not save the game avatar.', error);
    avatarFeedback.textContent = playerState ? error.message : 'Your avatar could not be saved in this browser. Please try again.';
    avatarFeedback.classList.add('error');
  }
});

const musicToggle = document.querySelector('#music-toggle');
const musicLabel = document.querySelector('#music-label');
const loadingMusicToggle = document.querySelector('#loading-music-toggle');
const loadingMusicLabel = document.querySelector('#loading-music-label');
const melody = [523.25, 392, 440, 523.25, 493.88, 392, 329.63, 392, 440, 523.25, 587.33, 523.25, 392, 329.63, 392, 493.88];
const bassLine = [130.81, 110, 146.83, 98];
let musicContext = null;
let musicGain = null;
let musicTimer = null;
let musicStep = 0;
let nextMusicNote = 0;
let musicEnabled = false;

function updateMusicToggle() {
  for (const [toggle, label] of [[musicToggle, musicLabel], [loadingMusicToggle, loadingMusicLabel]]) {
    toggle.classList.toggle('is-playing', musicEnabled);
    toggle.setAttribute('aria-pressed', String(musicEnabled));
    toggle.setAttribute('aria-label', musicEnabled ? 'Turn music off' : 'Turn music on');
    label.textContent = musicEnabled ? 'Music on' : toggle === loadingMusicToggle ? 'Enable travel music' : 'Music off';
  }
}

function scheduleTone(frequency, startTime, duration, volume, waveform) {
  const oscillator = musicContext.createOscillator();
  const envelope = musicContext.createGain();
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  envelope.gain.setValueAtTime(0.001, startTime);
  envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(musicGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.03);
}

function scheduleMusic() {
  if (!musicContext || musicContext.state !== 'running') return;
  while (nextMusicNote < musicContext.currentTime + 0.2) {
    const note = musicStep % melody.length;
    scheduleTone(melody[note], nextMusicNote, 0.3, 0.2, 'triangle');
    if (note % 4 === 0) {
      const bass = bassLine[Math.floor(note / 4) % bassLine.length];
      scheduleTone(bass, nextMusicNote, 1.35, 0.12, 'sine');
      scheduleTone(bass * 1.5, nextMusicNote, 1.1, 0.045, 'sine');
    }
    nextMusicNote += 0.36;
    musicStep += 1;
  }
  musicTimer = window.setTimeout(scheduleMusic, 80);
}

function stopMusic() {
  window.clearTimeout(musicTimer);
  musicTimer = null;
  musicEnabled = false;
  const context = musicContext;
  musicContext = null;
  musicGain = null;
  updateMusicToggle();
  if (context) {
    context.close().catch((error) => console.error('Could not close the music audio context.', error));
  }
}

async function startMusic() {
  musicContext = new window.AudioContext();
  musicGain = musicContext.createGain();
  musicGain.gain.setValueAtTime(0.32, musicContext.currentTime);
  musicGain.connect(musicContext.destination);
  await musicContext.resume();
  if (musicContext.state !== 'running') throw new Error('The browser did not start audio playback.');
  musicEnabled = true;
  musicStep = 0;
  nextMusicNote = musicContext.currentTime + 0.05;
  updateMusicToggle();
  scheduleMusic();
}

async function toggleMusic() {
  if (musicEnabled) {
    stopMusic();
    return;
  }
  musicToggle.disabled = true;
  loadingMusicToggle.disabled = true;
  musicLabel.textContent = 'Starting...';
  loadingMusicLabel.textContent = 'Starting...';
  try {
    await startMusic();
  } catch (error) {
    console.error('Could not start arcade music.', error);
    stopMusic();
    musicLabel.textContent = 'Music unavailable';
    loadingMusicLabel.textContent = 'Music unavailable';
    musicToggle.setAttribute('aria-label', 'Try enabling music again');
    loadingMusicToggle.setAttribute('aria-label', 'Try enabling music again');
  } finally {
    musicToggle.disabled = false;
    loadingMusicToggle.disabled = false;
  }
}

musicToggle.addEventListener('click', toggleMusic);
loadingMusicToggle.addEventListener('click', toggleMusic);
window.addEventListener('pagehide', stopMusic);

const grid = document.querySelector('#games-grid');
const searchInput = document.querySelector('#game-search');
const emptyState = document.querySelector('#empty-state');
const gameCount = document.querySelector('#game-count');
const formFeedback = document.querySelector('#form-feedback');
const storageKey = 'griffins-open-arcade-games';
let activeFilter = 'All';

function normalizeGameUrl(value) {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function loadExternalGames() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(saved)) throw new TypeError('Saved games must be a list.');
    const validGames = saved.filter((game) =>
      game && typeof game.id === 'string' &&
      typeof game.title === 'string' && game.title.length > 0 &&
      typeof game.url === 'string' && normalizeGameUrl(game.url) === game.url
    );
    if (validGames.length !== saved.length) {
      formFeedback.textContent = 'Some saved game links were invalid and have been skipped.';
      formFeedback.classList.add('error');
    }
    return validGames.map((game) => ({ ...game, category: 'Community', rating: '', icon: '🎮', art: 'community', description: 'Community game added from a web URL.', tag: 'YOUR GAME', isExternal: true }));
  } catch (error) {
    console.error('Could not load saved arcade games.', error);
    formFeedback.textContent = 'Saved games could not be read from this browser. You can still add a game for this visit.';
    formFeedback.classList.add('error');
    return [];
  }
}

let externalGames = loadExternalGames();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

async function apiRequest(pathname, { method = 'GET', body } = {}) {
  const headers = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  const response = await fetch(pathname, {
    method,
    headers,
    credentials: 'same-origin',
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error('The arcade server returned an invalid response. Start the website with npm start.');
  }
  if (!response.ok) {
    const error = new Error(payload.error || 'The request could not be completed.');
    error.status = response.status;
    throw error;
  }
  return payload;
}

function setPlayerState(state) {
  playerState = state;
  accountPanel.hidden = true;
  playerDashboard.hidden = false;
  document.querySelector('#account-button-label').textContent = state.user.username;
  savedAvatar = { ...state.user.avatar, name: state.user.avatar.name };
  updateAvatarProfile(savedAvatar);
  savedTheme = state.user.theme;
  applyTheme(savedTheme);
  externalGames = state.games.map((game) => ({
    ...game,
    category: 'Community',
    rating: '',
    icon: '🎮',
    art: 'community',
    description: 'Community game added from a web URL.',
    tag: 'YOUR GAME',
    isExternal: true,
  }));
  renderGames();
  renderPlayerDashboard();
  void refreshSocialData();
}

function renderPlayerDashboard() {
  if (!playerState) return;
  const { user, missions, inventory, shop, unlockedGames, nextGame, gameSlots, gamesUsed } = playerState;
  document.querySelector('#player-name').textContent = user.username;
  document.querySelector('#player-level').textContent = `Level ${user.level}`;
  document.querySelector('#player-gems').textContent = `${user.gems} gems`;
  document.querySelector('#player-xp-fill').style.width = `${Math.min(100, user.xp)}%`;
  document.querySelector('#player-xp-label').textContent = `${user.xp} / ${user.xpToNext} XP to level ${user.level + 1}`;
  document.querySelector('#public-level-setting').checked = user.publicLevel;
  document.querySelector('#mission-list').innerHTML = missions.map((mission) => `
    <div class="mission-row">
      <span>${escapeHtml(mission.title)}<small>${escapeHtml(mission.description)}</small></span>
      <span class="${mission.completed ? 'mission-complete' : ''}">${mission.completed ? 'Done' : `+${mission.xp} XP · +${mission.gems} gems`}</span>
    </div>
  `).join('');
  const unlockParts = unlockedGames.map((game) => `<div class="unlock-row"><span><strong>${escapeHtml(game.title)}</strong><small>Unlocked at level ${game.unlockLevel} · playable version coming soon</small></span><span>Unlocked</span></div>`);
  if (nextGame) unlockParts.push(`<div class="unlock-row locked"><span><strong>${escapeHtml(nextGame.title)}</strong><small>Unlocks at level ${nextGame.unlockLevel}</small></span><span>Locked</span></div>`);
  unlockParts.push(`<div class="unlock-row"><span><strong>Community game slots</strong><small>${gamesUsed} of ${gameSlots} used · +1 slot each level after level 1</small></span><span>${gameSlots - gamesUsed} free</span></div>`);
  document.querySelector('#unlock-list').innerHTML = unlockParts.join('');
  document.querySelector('#unlock-summary').textContent = 'Complete daily Neon Dash missions to earn XP, level up, and unlock more catalog games and community URL slots.';
  document.querySelector('#shop-list').innerHTML = shop.map((item) => `
    <div class="player-item">
      <span><span class="player-item-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>${escapeHtml(item.name)}<small>${escapeHtml(item.rarity)} · ${item.price} gems</small></span>
      <button type="button" data-buy-item="${escapeHtml(item.id)}" ${item.owned || user.gems < item.price ? 'disabled' : ''}>${item.owned ? 'Owned' : 'Buy'}</button>
    </div>
  `).join('');
  document.querySelector('#inventory-list').innerHTML = inventory.length
    ? inventory.map((item) => `
      <div class="player-item">
        <span><span class="player-item-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>${escapeHtml(item.name)}<small>${escapeHtml(item.category)}${item.tradable ? ' · tradable' : ''}</small></span>
        <button type="button" data-equip-item="${escapeHtml(item.id)}" ${item.equipped ? 'disabled' : ''}>${item.equipped ? 'Equipped' : 'Equip'}</button>
      </div>
    `).join('')
    : '<p class="player-empty">Your collection is empty. Pick up items in the gem shop.</p>';
}

async function refreshSocialData() {
  if (!playerState) return;
  try {
    const [players, trades] = await Promise.all([
      apiRequest('/api/players'),
      apiRequest('/api/trades'),
    ]);
    const tradableItems = playerState.inventory.filter((item) => item.category === 'avatar' && item.tradable);
    document.querySelector('#player-list').innerHTML = players.length
      ? players.map((player) => `
        <div class="player-row">
          <span>${escapeHtml(player.avatar.character)} ${escapeHtml(player.username)} · level ${player.level}<small>${escapeHtml(player.avatar.name)}</small></span>
          ${tradableItems.length && player.tradeItems.length
            ? `<form class="player-trade-form" data-trade-target="${escapeHtml(player.username)}">
                <select name="offer" aria-label="Avatar to offer">${tradableItems.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`).join('')}</select>
                <select name="request" aria-label="Avatar to request">${player.tradeItems.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.icon)} ${escapeHtml(item.name)}</option>`).join('')}</select>
                <button type="submit">Offer trade</button>
              </form>`
            : '<small>Both players need a tradable avatar item.</small>'}
        </div>
      `).join('')
      : '<p class="player-empty">No public players to show yet. Invite someone to create an account and enable their public profile.</p>';
    document.querySelector('#trade-list').innerHTML = trades.length
      ? trades.map((trade) => {
        const incoming = trade.requested_by === playerState.user.id;
        const description = incoming
          ? `${trade.offered_username} offers ${trade.offer_icon} ${trade.offer_name} for your ${trade.request_icon} ${trade.request_name}.`
          : `You offered ${trade.offer_icon} ${trade.offer_name} to ${trade.requested_username} for ${trade.request_icon} ${trade.request_name}.`;
        const actions = trade.status !== 'pending' ? escapeHtml(trade.status) : incoming
          ? `<button type="button" data-trade-action="accept" data-trade-id="${escapeHtml(trade.id)}">Accept</button><button type="button" data-trade-action="decline" data-trade-id="${escapeHtml(trade.id)}">Decline</button>`
          : `<button type="button" data-trade-action="cancel" data-trade-id="${escapeHtml(trade.id)}">Cancel</button>`;
        return `<div class="player-row"><span>${escapeHtml(description)}</span><span>${actions}</span></div>`;
      }).join('')
      : '<p class="player-empty">No trades yet.</p>';
  } catch (error) {
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
  }
}

function setAccountMode(mode) {
  accountMode = mode;
  const registering = mode === 'register';
  accountSubmit.innerHTML = `${registering ? 'Create account' : 'Sign in'} <span aria-hidden="true">→</span>`;
  accountModeToggle.textContent = registering ? 'I already have an account' : 'Create account';
  document.querySelector('#account-password').autocomplete = registering ? 'new-password' : 'current-password';
  accountFeedback.textContent = registering ? 'Usernames use 3–20 letters, numbers, or underscores. Use a password with at least 10 characters.' : '';
  accountFeedback.classList.remove('error');
}

document.querySelector('#open-player-dialog').addEventListener('click', async () => {
  playerDialog.showModal();
  accountFeedback.textContent = '';
  dashboardFeedback.textContent = '';
  dashboardFeedback.classList.remove('error');
  if (playerState) return;
  try {
    setPlayerState(await apiRequest('/api/me'));
  } catch (error) {
    if (error.status !== 401) {
      accountFeedback.textContent = error.message;
      accountFeedback.classList.add('error');
    }
    accountPanel.hidden = false;
    playerDashboard.hidden = true;
  }
});
document.querySelector('#close-player-dialog').addEventListener('click', () => playerDialog.close());
playerDialog.addEventListener('click', (event) => {
  if (event.target === playerDialog) playerDialog.close();
});
accountModeToggle.addEventListener('click', () => setAccountMode(accountMode === 'login' ? 'register' : 'login'));
accountForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  accountFeedback.classList.remove('error');
  accountSubmit.disabled = true;
  try {
    const formData = new FormData(accountForm);
    const mode = accountMode;
    const guestAvatar = savedAvatar ? { name: savedAvatar.name, character: savedAvatar.character, color: savedAvatar.color } : null;
    const guestTheme = savedTheme;
    let state = await apiRequest(`/api/${mode}`, {
      method: 'POST',
      body: { username: formData.get('username'), password: formData.get('password') },
    });
    accountForm.reset();
    setPlayerState(state);
    if (mode === 'register') {
      try {
        if (guestAvatar) {
          state = await apiRequest('/api/profile/avatar', { method: 'PATCH', body: guestAvatar });
        }
        state = await apiRequest('/api/profile/theme', { method: 'PATCH', body: guestTheme });
        setPlayerState(state);
      } catch (error) {
        dashboardFeedback.textContent = error.message;
        dashboardFeedback.classList.add('error');
      }
    }
  } catch (error) {
    accountFeedback.textContent = error.message;
    accountFeedback.classList.add('error');
  } finally {
    accountSubmit.disabled = false;
  }
});
document.querySelector('#account-logout').addEventListener('click', async () => {
  try {
    await apiRequest('/api/logout', { method: 'POST' });
    playerState = null;
    document.querySelector('#account-button-label').textContent = 'Player';
    externalGames = loadExternalGames();
    renderGames();
    playerDashboard.hidden = true;
    accountPanel.hidden = false;
    setAccountMode('login');
  } catch (error) {
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
  }
});
document.querySelector('#public-level-setting').addEventListener('change', async (event) => {
  try {
    await apiRequest('/api/profile/privacy', { method: 'PATCH', body: { publicLevel: event.currentTarget.checked } });
  } catch (error) {
    event.currentTarget.checked = playerState.user.publicLevel;
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
  }
});
document.querySelector('#shop-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-buy-item]');
  if (!button) return;
  button.disabled = true;
  try {
    setPlayerState(await apiRequest(`/api/shop/${encodeURIComponent(button.dataset.buyItem)}/purchase`, { method: 'POST' }));
  } catch (error) {
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
    button.disabled = false;
  }
});
document.querySelector('#inventory-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-equip-item]');
  if (!button) return;
  button.disabled = true;
  try {
    setPlayerState(await apiRequest(`/api/inventory/${encodeURIComponent(button.dataset.equipItem)}/equip`, { method: 'POST' }));
  } catch (error) {
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
    button.disabled = false;
  }
});
document.querySelector('#player-list').addEventListener('submit', async (event) => {
  const form = event.target.closest('[data-trade-target]');
  if (!form) return;
  event.preventDefault();
  const values = new FormData(form);
  try {
    await apiRequest('/api/trades', {
      method: 'POST',
      body: { username: form.dataset.tradeTarget, offerInventoryId: values.get('offer'), requestInventoryId: values.get('request') },
    });
    dashboardFeedback.textContent = 'Trade offer sent.';
    dashboardFeedback.classList.remove('error');
    await refreshSocialData();
  } catch (error) {
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
  }
});
document.querySelector('#trade-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-trade-action]');
  if (!button) return;
  try {
    await apiRequest(`/api/trades/${encodeURIComponent(button.dataset.tradeId)}/${button.dataset.tradeAction}`, { method: 'POST' });
    setPlayerState(await apiRequest('/api/me'));
  } catch (error) {
    dashboardFeedback.textContent = error.message;
    dashboardFeedback.classList.add('error');
  }
});

function renderGames() {
  const search = searchInput.value.trim().toLowerCase();
  const allGames = [
    ...games.map((game, index) => {
      const unlockLevel = index + 1;
      const isLocked = game.title !== 'Neon Dash' && (!playerState || playerState.user.level < unlockLevel);
      return { ...game, unlockLevel, isLocked, unlockTag: isLocked ? `LEVEL ${unlockLevel} UNLOCK` : game.tag };
    }),
    ...externalGames,
  ];
  const visibleGames = allGames.filter((game) => {
    const matchesCategory = activeFilter === 'All' || game.category === activeFilter;
    const matchesSearch = `${game.title} ${game.category} ${game.description}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = visibleGames.map((game) => `
    <article class="game-card">
      <div class="game-art art-${game.art}">
        <span class="game-tag">${escapeHtml(game.unlockTag || game.tag)}</span>
        <span class="art-emoji" aria-hidden="true">${game.icon}</span>
      </div>
      <div class="game-body">
        <div class="game-title-row">
          <h3 class="game-title">${escapeHtml(game.title)}</h3>
          ${game.isExternal ? '' : `<span class="game-rating" aria-label="${game.rating} out of 5">★ ${escapeHtml(game.rating)}</span>`}
        </div>
        <p class="game-description">${escapeHtml(game.description)}</p>
        <div class="card-footer">
          <span class="game-genre">${escapeHtml(game.category.toUpperCase())}</span>
          ${game.isExternal
            ? `<button class="game-link" type="button" data-external-game="${escapeHtml(game.id)}">Play game <span aria-hidden="true">→</span></button>`
            : game.title === 'Neon Dash'
              ? '<a class="game-link" href="#featured" data-play-featured>Play game <span aria-hidden="true">→</span></a>'
              : game.isLocked
                ? `<button class="game-link" type="button" data-open-player>Unlock at level ${game.unlockLevel} <span aria-hidden="true">↗</span></button>`
                : '<span class="game-link game-coming-soon">Coming soon <span aria-hidden="true">✦</span></span>'}
        </div>
      </div>
    </article>
  `).join('');

  document.querySelector('#games-total').textContent = String(allGames.length).padStart(2, '0');
  document.querySelector('#all-games-count').textContent = String(allGames.length).padStart(2, '0');
  gameCount.textContent = String(visibleGames.length).padStart(2, '0');
  emptyState.hidden = visibleGames.length > 0;
  grid.hidden = visibleGames.length === 0;
}

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter;
    document.querySelector('.filter-chip.selected')?.classList.remove('selected');
    chip.classList.add('selected');
    renderGames();
  });
});

searchInput.addEventListener('input', renderGames);
grid.addEventListener('click', (event) => {
  if (event.target.closest('[data-open-player]')) document.querySelector('#open-player-dialog').click();
});
document.querySelector('#add-game-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const addGameForm = event.currentTarget;
  formFeedback.classList.remove('error');

  const titleInput = document.querySelector('#new-game-title');
  const urlInput = document.querySelector('#new-game-url');
  const title = titleInput.value.trim();
  const url = normalizeGameUrl(urlInput.value);
  if (!title || !url) {
    formFeedback.textContent = 'Enter a game name and a valid HTTPS URL.';
    formFeedback.classList.add('error');
    return;
  }
  if (externalGames.length >= 24) {
    formFeedback.textContent = 'You’ve reached the limit of 24 saved games in this browser.';
    formFeedback.classList.add('error');
    return;
  }
  if (externalGames.some((game) => game.url === url)) {
    formFeedback.textContent = 'That game URL is already in your Community games.';
    formFeedback.classList.add('error');
    return;
  }

  if (playerState) {
    try {
      const state = await apiRequest('/api/games', { method: 'POST', body: { title, url } });
      setPlayerState(state);
      addGameForm.reset();
      formFeedback.textContent = 'Game added to your account. Find it in the Community filter.';
      return;
    } catch (error) {
      formFeedback.textContent = error.message;
      formFeedback.classList.add('error');
      return;
    }
  }

  const newGame = {
    id: `community-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    url,
  };
  try {
    const updatedGames = [...externalGames, newGame];
    localStorage.setItem(storageKey, JSON.stringify(updatedGames));
    externalGames = updatedGames.map((game) => ({ ...game, category: 'Community', rating: '', icon: '🎮', art: 'community', description: 'Community game added from a web URL.', tag: 'YOUR GAME', isExternal: true }));
  } catch (error) {
    console.error('Could not save this arcade game.', error);
    formFeedback.textContent = 'This game could not be saved in your browser. Check your browser storage settings and try again.';
    formFeedback.classList.add('error');
    return;
  }

  addGameForm.reset();
  formFeedback.textContent = 'Game added! Find it in the Community filter.';
  renderGames();
});
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

const dialog = document.querySelector('#game-dialog');
const canvas = document.querySelector('#game-canvas');
const context = canvas.getContext('2d');
const overlay = document.querySelector('#game-overlay');
const scoreLabel = document.querySelector('#game-score');
const messageLabel = document.querySelector('#game-message');
const dialogTitle = document.querySelector('#dialog-title');
const dialogHelp = document.querySelector('#dialog-help');
const gameStage = document.querySelector('#game-stage');
const gameStatus = document.querySelector('.game-status');
const externalGameStage = document.querySelector('#external-game-stage');
const externalGameFrame = document.querySelector('#external-game-frame');
const externalGameFallback = document.querySelector('#external-game-fallback');
const keys = new Set();
let animationFrame = 0;
let player;
let obstacles;
let startedAt;
let lastObstacleAt;
let gameRunning = false;
let gameStarting = false;
let activeRunId = null;

function openGame(event) {
  if (event) event.preventDefault();
  dialogTitle.textContent = 'Neon Dash';
  dialogHelp.innerHTML = 'Dodge the incoming asteroids and see how long you can last. Use <kbd>←</kbd> <kbd>→</kbd> or <kbd>A</kbd> <kbd>D</kbd> to move.';
  gameStage.hidden = false;
  gameStatus.hidden = false;
  externalGameStage.hidden = true;
  externalGameFallback.hidden = true;
  externalGameFrame.src = 'about:blank';
  if (!dialog.open) dialog.showModal();
  drawTitleScreen();
}

function openExternalGame(game) {
  stopGame();
  dialogTitle.textContent = game.title;
  dialogHelp.textContent = 'This game is hosted on another website. The embedded game runs in a restricted frame; use the link below if the site does not allow embedding.';
  gameStage.hidden = true;
  gameStatus.hidden = true;
  externalGameStage.hidden = false;
  externalGameFallback.hidden = false;
  externalGameFallback.href = game.url;
  externalGameFrame.src = game.url;
  if (!dialog.open) dialog.showModal();
}

document.querySelector('#play-featured').addEventListener('click', openGame);
grid.addEventListener('click', (event) => {
  if (event.target.closest('[data-play-featured]')) {
    openGame(event);
    return;
  }
  const externalButton = event.target.closest('[data-external-game]');
  if (externalButton) {
    const game = externalGames.find((item) => item.id === externalButton.dataset.externalGame);
    if (game) openExternalGame(game);
  }
});
document.querySelector('#close-game').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  stopGame();
  externalGameFrame.src = 'about:blank';
  externalGameStage.hidden = true;
  externalGameFallback.hidden = true;
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#start-game').addEventListener('click', startGame);
window.addEventListener('keydown', (event) => {
  if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(event.key) && dialog.open) {
    event.preventDefault();
    keys.add(event.key.toLowerCase());
  }
});
window.addEventListener('keyup', (event) => keys.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());

function drawTitleScreen() {
  cancelAnimationFrame(animationFrame);
  context.clearRect(0, 0, canvas.width, canvas.height);
  drawStars();
  drawShip(canvas.width / 2, canvas.height - 65);
  overlay.hidden = false;
  scoreLabel.textContent = '00';
  messageLabel.textContent = 'DODGE. SURVIVE. REPEAT.';
}

function drawStars() {
  context.fillStyle = 'rgba(230, 220, 255, .7)';
  for (let i = 0; i < 38; i += 1) {
    const x = (i * 131 + 37) % canvas.width;
    const y = (i * 79 + 19) % canvas.height;
    context.fillRect(x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
  }
}

function drawShip(x, y) {
  context.save();
  context.translate(x, y);
  context.fillStyle = '#a6f2d1';
  context.shadowColor = '#8affdb';
  context.shadowBlur = 18;
  context.beginPath();
  context.moveTo(0, -18);
  context.lineTo(13, 14);
  context.lineTo(0, 8);
  context.lineTo(-13, 14);
  context.closePath();
  context.fill();
  context.restore();
}

async function startGame() {
  if (gameStarting) return;
  gameStarting = true;
  const startButton = document.querySelector('#start-game');
  startButton.disabled = true;
  try {
    activeRunId = playerState
      ? (await apiRequest('/api/game-runs', { method: 'POST' })).runId
      : null;
  } catch (error) {
    overlay.hidden = false;
    overlay.querySelector('h3').textContent = error.message;
    messageLabel.textContent = 'Could not start your game session.';
    gameStarting = false;
    startButton.disabled = false;
    return;
  }
  cancelAnimationFrame(animationFrame);
  player = { x: canvas.width / 2, y: canvas.height - 48, size: 13 };
  obstacles = [];
  startedAt = performance.now();
  lastObstacleAt = startedAt;
  gameRunning = true;
  overlay.hidden = true;
  messageLabel.textContent = 'DODGE. SURVIVE. REPEAT.';
  animationFrame = requestAnimationFrame(updateGame);
  gameStarting = false;
  startButton.disabled = false;
}

function updateGame(now) {
  if (!gameRunning) return;
  const elapsed = now - startedAt;
  const delta = Math.min(now - (updateGame.lastFrame || now), 32);
  updateGame.lastFrame = now;
  scoreLabel.textContent = String(Math.floor(elapsed / 1000)).padStart(2, '0');

  if (keys.has('arrowleft') || keys.has('a')) player.x -= delta * 0.32;
  if (keys.has('arrowright') || keys.has('d')) player.x += delta * 0.32;
  player.x = Math.max(20, Math.min(canvas.width - 20, player.x));
  if (now - lastObstacleAt > Math.max(360, 900 - elapsed / 22)) {
    obstacles.push({ x: 22 + Math.random() * (canvas.width - 44), y: -14, size: 5 + Math.random() * 8, speed: 1.7 + Math.random() * 1.8 + elapsed / 14000 });
    lastObstacleAt = now;
  }
  obstacles.forEach((obstacle) => { obstacle.y += obstacle.speed * (delta / 16); });
  obstacles = obstacles.filter((obstacle) => obstacle.y < canvas.height + 16);

  if (obstacles.some((obstacle) => Math.hypot(obstacle.x - player.x, obstacle.y - player.y) < obstacle.size + player.size * .65)) {
    finishGame();
    return;
  }

  context.clearRect(0, 0, canvas.width, canvas.height);
  drawStars();
  obstacles.forEach((obstacle) => {
    context.beginPath();
    context.fillStyle = '#f2a982';
    context.shadowColor = '#ef8b79';
    context.shadowBlur = 14;
    context.arc(obstacle.x, obstacle.y, obstacle.size, 0, Math.PI * 2);
    context.fill();
  });
  context.shadowBlur = 0;
  drawShip(player.x, player.y);
  animationFrame = requestAnimationFrame(updateGame);
}

function finishGame() {
  gameRunning = false;
  updateGame.lastFrame = 0;
  overlay.hidden = false;
  const survivedSeconds = Math.floor((performance.now() - startedAt) / 1000);
  overlay.querySelector('h3').textContent = `Nice run — ${survivedSeconds} seconds!`;
  document.querySelector('#start-game').innerHTML = 'Play again <span aria-hidden="true">→</span>';
  messageLabel.textContent = 'SHIP DOWN. TRY AGAIN?';
  if (activeRunId) {
    const runId = activeRunId;
    activeRunId = null;
    void completeGameRun(runId, survivedSeconds);
  }
}

async function completeGameRun(runId, survivedSeconds) {
  try {
    const result = await apiRequest(`/api/game-runs/${encodeURIComponent(runId)}/complete`, {
      method: 'POST',
      body: { survivedSeconds },
    });
    setPlayerState(result);
    if (result.xpGained) {
      messageLabel.textContent = `+${result.xpGained} XP · +${result.gemsGained} gems`;
      overlay.querySelector('h3').textContent = result.levelsGained
        ? `Level up! You reached level ${result.user.level}.`
        : `Mission rewards: +${result.xpGained} XP and +${result.gemsGained} gems.`;
    } else {
      messageLabel.textContent = 'Daily missions already complete. Try again tomorrow!';
    }
  } catch (error) {
    messageLabel.textContent = error.message;
  }
}

function stopGame() {
  gameRunning = false;
  activeRunId = null;
  keys.clear();
  updateGame.lastFrame = 0;
  cancelAnimationFrame(animationFrame);
  document.querySelector('#start-game').innerHTML = 'Start game <span aria-hidden="true">→</span>';
}

renderGames();
