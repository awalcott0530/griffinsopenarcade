const games = [
  { title: 'Neon Dash', category: 'Arcade', rating: '4.9', icon: '⚡', art: 'neon', description: 'A fast neon obstacle run.', tag: 'MACHINE 01' },
  { title: 'Pixel Raiders', category: 'Arcade', rating: '4.8', icon: '👾', art: 'violet', description: 'Clear the floor before the pixels catch you.', tag: 'MACHINE 02' },
  { title: 'Laser Leaper', category: 'Arcade', rating: '4.7', icon: '🎯', art: 'coral', description: 'Jump the laser gates and chase a high score.', tag: 'MACHINE 03' },
  { title: 'Cosmic Coin', category: 'Arcade', rating: '4.9', icon: '🪙', art: 'gold', description: 'Collect timing, rhythm, and cosmic coins.', tag: 'MACHINE 04' },
  { title: 'Turbo Tanks', category: 'Arcade', rating: '4.6', icon: '🛡️', art: 'ocean', description: 'Outrun the armored obstacles.', tag: 'MACHINE 05' },
  { title: 'Moon Hopper', category: 'Arcade', rating: '4.8', icon: '🌙', art: 'neon', description: 'Bounce through a low-gravity run.', tag: 'MACHINE 06' },
  { title: 'Robo Rush', category: 'Arcade', rating: '4.7', icon: '🤖', art: 'mint', description: 'Keep the robot rolling under pressure.', tag: 'MACHINE 07' },
  { title: 'Dragon Drift', category: 'Arcade', rating: '4.9', icon: '🐉', art: 'ember', description: 'Soar through crates and fire gates.', tag: 'MACHINE 08' },
  { title: 'Star Sprint', category: 'Arcade', rating: '4.8', icon: '⭐', art: 'violet', description: 'Sprint past stars in a speed challenge.', tag: 'MACHINE 09' },
  { title: 'Circuit Rally', category: 'Arcade', rating: '4.6', icon: '🏁', art: 'ocean', description: 'Dodge the circuit hazards.', tag: 'MACHINE 10' },
  { title: 'Fruit Frenzy', category: 'Arcade', rating: '4.7', icon: '🍒', art: 'coral', description: 'A colorful jumping fruit run.', tag: 'MACHINE 11' },
  { title: 'Ghost Alley', category: 'Arcade', rating: '4.8', icon: '👻', art: 'violet', description: 'Escape the spooky arcade alley.', tag: 'MACHINE 12' },
  { title: 'Rocket Rally', category: 'Arcade', rating: '4.9', icon: '🚀', art: 'ember', description: 'Launch, leap, and outpace the debris.', tag: 'MACHINE 13' },
  { title: 'Castle Dash', category: 'Arcade', rating: '4.6', icon: '♞', art: 'gold', description: 'Guard the castle with perfectly timed jumps.', tag: 'MACHINE 14' },
  { title: 'Ocean Quest', category: 'Arcade', rating: '4.7', icon: '🐚', art: 'ocean', description: 'Run the reef and avoid ocean clutter.', tag: 'MACHINE 15' },
  { title: 'Jungle Jump', category: 'Arcade', rating: '4.8', icon: '🌿', art: 'forest', description: 'Leap through the neon jungle.', tag: 'MACHINE 16' },
  { title: 'Disco Drop', category: 'Arcade', rating: '4.7', icon: '🪩', art: 'neon', description: 'Keep the dance floor moving.', tag: 'MACHINE 17' },
  { title: 'Candy Crusher', category: 'Arcade', rating: '4.6', icon: '🍬', art: 'coral', description: 'Jump sweet obstacles in a sugar rush.', tag: 'MACHINE 18' },
  { title: 'Shadow Sprint', category: 'Arcade', rating: '4.9', icon: '🥷', art: 'violet', description: 'Master the shadow obstacle course.', tag: 'MACHINE 19' },
  { title: 'Golden Goal', category: 'Arcade', rating: '4.8', icon: '🏆', art: 'gold', description: 'Score a new arcade record.', tag: 'MACHINE 20' },
];

const loadingScreen = document.querySelector('#loading-screen');
const marketCutscene = document.querySelector('#market-cutscene');
const backgroundPicker = document.querySelector('#background-picker');
const backgroundForm = document.querySelector('#background-form');
const backgroundFeedback = document.querySelector('#background-feedback');
const orbitProgress = document.querySelector('#orbit-progress');
const orbitProgressFill = document.querySelector('#orbit-progress-fill');
const orbitRemaining = document.querySelector('#orbit-remaining');
const cutsceneCaption = document.querySelector('#cutscene-caption');
const preferenceSurvey = document.querySelector('#preference-survey');
const surveyForm = document.querySelector('#survey-form');
const surveyFeedback = document.querySelector('#survey-feedback');
const avatarDialog = document.querySelector('#avatar-creator');
const avatarForm = document.querySelector('#avatar-form');
const avatarFeedback = document.querySelector('#avatar-feedback');
const avatarPreview = document.querySelector('#avatar-preview');
const avatarCharacters = { anime: 'ア' };
const avatarHairStyles = new Set(['spiky', 'bob', 'twin', 'long']);
const avatarEyeStyles = new Set(['bright', 'sharp', 'kind']);
const avatarFaceStyles = new Set(['smile', 'cheerful', 'cool']);
const avatarOutfits = new Set(['hoodie', 'jacket', 'hero']);
const avatarSkinTones = new Set(['peach', 'warm', 'tan', 'deep']);
const avatarGenders = new Set(['boy', 'girl']);
const avatarBottoms = new Set(['pants', 'shorts', 'skirt']);
const avatarColors = { violet: '#a78bfa', mint: '#80dfb5', coral: '#ff887f', gold: '#edc56f' };
const avatarStorageKey = 'griffins-open-arcade-avatar';
const avatarProfileIcon = document.querySelector('#avatar-profile-icon');
const avatarProfileName = document.querySelector('#avatar-profile-name');
const surveyQuestionNames = ['survey-mood', 'survey-play-style', 'survey-session-length', 'survey-world', 'survey-priority'];
const themeStorageKey = 'griffins-open-arcade-theme';
const arcadePassportStorageKey = 'griffins-open-arcade-passport';
const passportMilestones = [1, 3, 7];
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
let marketCutscenePromise = null;
let arcadePassport = loadArcadePassport();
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
renderArcadePassport();

let zoomAudioContext = null;
let zoomSoundGain = null;
let lastZoomSoundAt = -Infinity;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const loadingDuration = reducedMotion ? 10000 : 13000;
const loadingStartedAt = performance.now();
const zoomSoundMoments = [0, 3000, 6000, 9000, 11000];
const playedZoomMoments = new Set();

function updateLoadingProgress() {
  const elapsed = Math.min(performance.now() - loadingStartedAt, loadingDuration);
  const percentage = Math.floor((elapsed / loadingDuration) * 100);
  orbitProgressFill.style.width = `${percentage}%`;
  orbitProgress.setAttribute('aria-valuenow', String(percentage));
  orbitRemaining.textContent = `${Math.ceil((loadingDuration - elapsed) / 1000)}s`;
  cutsceneCaption.textContent = elapsed < 2000
    ? 'POWERING UP THE MACHINE'
    : elapsed < 5000
      ? 'LOADING THE ARCADE'
      : elapsed < 9500
        ? 'GETTING CLOSER'
        : 'ENTERING THROUGH THE SCREEN';
  zoomSoundMoments.forEach((moment, index) => {
    if (elapsed >= moment && !playedZoomMoments.has(index)) {
      playedZoomMoments.add(index);
      playZoomSound();
    }
  });
  if (elapsed < loadingDuration) window.setTimeout(updateLoadingProgress, 100);
}

function revealArcadeContents() {
  document.body.classList.add('arcade-content-revealing');
  loadingScreen.classList.add('is-revealing');
}

initializeZoomAudio();
loadingScreen.classList.toggle('reduced-motion', reducedMotion);
document.addEventListener('pointerdown', resumeZoomAudio, { once: true });
document.addEventListener('keydown', resumeZoomAudio, { once: true });
updateLoadingProgress();
let loadingFinished = false;
function finishLoading() {
  if (loadingFinished) return;
  loadingFinished = true;
  revealArcadeContents();
  document.body.classList.remove('arcade-loading');
  loadingScreen.hidden = true;
  showBackgroundPicker();
}

window.setTimeout(revealArcadeContents, Math.max(0, loadingDuration - 1800));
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

function loadArcadePassport() {
  try {
    const saved = JSON.parse(localStorage.getItem(arcadePassportStorageKey) || 'null');
    if (saved === null) return { completedShifts: 0, customersServed: 0 };
    if (
      !Number.isSafeInteger(saved.completedShifts) || saved.completedShifts < 0
      || !Number.isSafeInteger(saved.customersServed) || saved.customersServed < 0
    ) {
      throw new TypeError('Saved arcade passport progress is invalid.');
    }
    return saved;
  } catch (error) {
    console.error('Could not load the arcade passport.', error);
    return { completedShifts: 0, customersServed: 0 };
  }
}

function renderArcadePassport() {
  document.querySelector('#passport-shifts').textContent = String(arcadePassport.completedShifts);
  document.querySelector('#passport-customers').textContent = String(arcadePassport.customersServed);
  document.querySelectorAll('[data-passport-badge]').forEach((badge) => {
    const milestone = Number(badge.dataset.passportBadge);
    const earned = arcadePassport.completedShifts >= milestone;
    badge.classList.toggle('earned', earned);
    badge.querySelector('small').textContent = earned ? 'Earned' : `${milestone} shifts`;
  });
  const nextMilestone = passportMilestones.find((milestone) => arcadePassport.completedShifts < milestone);
  document.querySelector('#passport-next').textContent = nextMilestone
    ? `Next badge: ${arcadePassport.completedShifts} of ${nextMilestone} shifts.`
    : 'All badges earned. Your personal record can keep growing.';
}

function recordArcadeShift(completedShift, customersServed) {
  arcadePassport.customersServed += customersServed;
  if (completedShift) arcadePassport.completedShifts += 1;
  renderArcadePassport();
  try {
    localStorage.setItem(arcadePassportStorageKey, JSON.stringify(arcadePassport));
  } catch (error) {
    console.error('Could not save the arcade passport.', error);
    document.querySelector('#passport-next').textContent = 'Could not save progress in this browser; it will remain for this visit.';
  }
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
    if (avatar.character !== 'anime') {
      return {
        name: avatar.name,
        character: 'anime',
        hair: 'spiky',
        eyes: 'bright',
        face: 'smile',
        outfit: 'hoodie',
        skin: 'peach',
        gender: 'boy',
        bottom: 'pants',
        color: avatar.color || 'violet',
      };
    }
    return {
      ...avatar,
      hair: avatarHairStyles.has(avatar.hair) ? avatar.hair : 'spiky',
      eyes: avatarEyeStyles.has(avatar.eyes) ? avatar.eyes : 'bright',
      face: avatarFaceStyles.has(avatar.face) ? avatar.face : 'smile',
      outfit: avatarOutfits.has(avatar.outfit) ? avatar.outfit : 'hoodie',
      skin: avatarSkinTones.has(avatar.skin) ? avatar.skin : 'peach',
      gender: avatarGenders.has(avatar.gender) ? avatar.gender : 'boy',
      bottom: avatarBottoms.has(avatar.bottom) ? avatar.bottom : 'pants',
    };
    if (
      typeof avatar.name !== 'string' || !avatar.name.trim() || avatar.name.length > 20 ||
      !Object.hasOwn(avatarCharacters, avatar.character) ||
      !Object.hasOwn(avatarColors, avatar.color) ||
      !avatarHairStyles.has(avatar.hair) ||
      !avatarEyeStyles.has(avatar.eyes) ||
      !avatarFaceStyles.has(avatar.face) ||
      !avatarOutfits.has(avatar.outfit) ||
      !avatarSkinTones.has(avatar.skin) ||
      !avatarGenders.has(avatar.gender) ||
      !avatarBottoms.has(avatar.bottom)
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
  avatarProfileIcon.textContent = avatar ? avatarCharacters.anime : '✦';
  avatarProfileName.textContent = avatar ? avatar.name : 'Make avatar';
  avatarProfileName.title = avatar ? avatar.name : 'Create your game avatar';
  document.querySelector('#open-avatar-creator').setAttribute(
    'aria-label',
    avatar ? `Edit ${avatar.name}'s game avatar` : 'Create your game avatar',
  );
}

function updateAvatarPreview() {
  const color = avatarForm.querySelector('input[name="color"]:checked')?.value || 'violet';
  const hair = avatarForm.querySelector('input[name="hair"]:checked')?.value || 'spiky';
  const eyes = avatarForm.querySelector('input[name="eyes"]:checked')?.value || 'bright';
  const face = avatarForm.querySelector('input[name="face"]:checked')?.value || 'smile';
  const outfit = avatarForm.querySelector('input[name="outfit"]:checked')?.value || 'hoodie';
  const skin = avatarForm.querySelector('input[name="skin"]:checked')?.value || 'peach';
  const gender = avatarForm.querySelector('input[name="gender"]:checked')?.value || 'boy';
  const bottom = avatarForm.querySelector('input[name="bottom"]:checked')?.value || 'pants';
  const animeAvatar = document.querySelector('#anime-avatar');
  animeAvatar.dataset.hair = hair;
  animeAvatar.dataset.eyes = eyes;
  animeAvatar.dataset.face = face;
  animeAvatar.dataset.outfit = outfit;
  animeAvatar.dataset.skin = skin;
  animeAvatar.dataset.gender = gender;
  animeAvatar.dataset.bottom = bottom;
  avatarPreview.style.setProperty('--avatar-color', avatarColors[color]);
}

function showAvatarCreator() {
  avatarForm.reset();
  document.querySelector('#avatar-name').value = savedAvatar?.name || '';
  if (savedAvatar) {
    avatarForm.querySelector(`input[name="hair"][value="${savedAvatar.hair || 'spiky'}"]`).checked = true;
    avatarForm.querySelector(`input[name="eyes"][value="${savedAvatar.eyes || 'bright'}"]`).checked = true;
    avatarForm.querySelector(`input[name="face"][value="${savedAvatar.face || 'smile'}"]`).checked = true;
    avatarForm.querySelector(`input[name="outfit"][value="${savedAvatar.outfit || 'hoodie'}"]`).checked = true;
    avatarForm.querySelector(`input[name="skin"][value="${savedAvatar.skin || 'peach'}"]`).checked = true;
    avatarForm.querySelector(`input[name="gender"][value="${savedAvatar.gender || 'boy'}"]`).checked = true;
    avatarForm.querySelector(`input[name="bottom"][value="${savedAvatar.bottom || 'pants'}"]`).checked = true;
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
  const hair = avatarForm.querySelector('input[name="hair"]:checked')?.value;
  const eyes = avatarForm.querySelector('input[name="eyes"]:checked')?.value;
  const face = avatarForm.querySelector('input[name="face"]:checked')?.value;
  const outfit = avatarForm.querySelector('input[name="outfit"]:checked')?.value;
  const skin = avatarForm.querySelector('input[name="skin"]:checked')?.value;
  const gender = avatarForm.querySelector('input[name="gender"]:checked')?.value;
  const bottom = avatarForm.querySelector('input[name="bottom"]:checked')?.value;
  const color = avatarForm.querySelector('input[name="color"]:checked')?.value;
  avatarFeedback.classList.remove('error');
  if (!name || name.length > 20 || !avatarHairStyles.has(hair) || !avatarEyeStyles.has(eyes)
    || !avatarFaceStyles.has(face) || !avatarOutfits.has(outfit) || !avatarSkinTones.has(skin)
    || !avatarGenders.has(gender) || !avatarBottoms.has(bottom) || !avatarColors[color]) {
    avatarFeedback.textContent = 'Enter a player name and complete the character choices.';
    avatarFeedback.classList.add('error');
    return;
  }

  const avatar = { name, character: 'anime', hair, eyes, face, outfit, skin, gender, bottom, color };
  try {
    if (playerState) {
      setPlayerState(await apiRequest('/api/profile/avatar', { method: 'PATCH', body: avatar }));
    }
    localStorage.setItem(avatarStorageKey, JSON.stringify(avatar));
    savedAvatar = avatar;
    updateAvatarProfile(savedAvatar);
    avatarFeedback.textContent = 'Avatar saved. Looking good!';
    window.setTimeout(() => avatarDialog.close(), 700);
  } catch (error) {
    console.error('Could not save the game avatar.', error);
    avatarFeedback.textContent = playerState ? error.message : 'Your avatar could not be saved in this browser. Please try again.';
    avatarFeedback.classList.add('error');
  }
});

function playZoomSound() {
  if (!zoomAudioContext || zoomAudioContext.state !== 'running') return;
  const startTime = zoomAudioContext.currentTime;
  if (startTime - lastZoomSoundAt < 0.8) return;
  lastZoomSoundAt = startTime;
  const oscillator = zoomAudioContext.createOscillator();
  const filter = zoomAudioContext.createBiquadFilter();
  const envelope = zoomAudioContext.createGain();
  oscillator.type = 'sawtooth';
  oscillator.frequency.setValueAtTime(360, startTime);
  oscillator.frequency.exponentialRampToValueAtTime(85, startTime + 0.55);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(900, startTime);
  filter.frequency.exponentialRampToValueAtTime(180, startTime + 0.6);
  envelope.gain.setValueAtTime(0.001, startTime);
  envelope.gain.exponentialRampToValueAtTime(0.3, startTime + 0.06);
  envelope.gain.exponentialRampToValueAtTime(0.001, startTime + 0.65);
  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(zoomSoundGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + 0.68);
}

function initializeZoomAudio() {
  if (typeof window.AudioContext !== 'function') {
    console.warn('This browser does not support cutscene sound effects.');
    return;
  }
  try {
    zoomAudioContext = new window.AudioContext();
    zoomSoundGain = zoomAudioContext.createGain();
    zoomSoundGain.gain.setValueAtTime(0.45, zoomAudioContext.currentTime);
    zoomSoundGain.connect(zoomAudioContext.destination);
    void zoomAudioContext.resume().catch((error) => {
      console.warn('Cutscene sound effects are waiting for browser audio permission.', error);
    });
  } catch (error) {
    console.error('Could not initialize cutscene sound effects.', error);
  }
}

function resumeZoomAudio() {
  if (!zoomAudioContext || zoomAudioContext.state === 'running') return;
  void zoomAudioContext.resume().then(() => {
    if (zoomAudioContext.state === 'running' && !loadingScreen.hidden && !loadingScreen.classList.contains('is-hidden')) {
      playZoomSound();
    }
  }).catch((error) => {
    console.error('Could not resume cutscene sound effects.', error);
  });
}

function closeZoomAudio() {
  const context = zoomAudioContext;
  zoomAudioContext = null;
  zoomSoundGain = null;
  if (context && context.state !== 'closed') {
    void context.close().catch((error) => console.error('Could not close cutscene audio.', error));
  }
}

const arcadeMusicToggle = document.querySelector('#arcade-music-toggle');
const arcadeMusicSelect = document.querySelector('#arcade-music-select');
const arcadeMusicTracks = {
  neon: { tempo: 112, scale: [261.63, 311.13, 392, 466.16, 392, 311.13, 349.23, 440] },
  pixel: { tempo: 128, scale: [220, 246.94, 293.66, 329.63, 246.94, 196, 246.94, 329.63] },
  cosmic: { tempo: 96, scale: [196, 233.08, 261.63, 349.23, 311.13, 261.63, 233.08, 174.61] },
};
let arcadeMusicContext = null;
let arcadeMusicGain = null;
let arcadeMusicTimer = null;
let arcadeMusicStep = 0;
let arcadeMusicPlaying = false;

function playArcadeNote(frequency, duration) {
  if (!arcadeMusicContext || !arcadeMusicGain) return;
  const now = arcadeMusicContext.currentTime;
  const oscillator = arcadeMusicContext.createOscillator();
  const gain = arcadeMusicContext.createGain();
  const filter = arcadeMusicContext.createBiquadFilter();
  oscillator.type = arcadeMusicSelect.value === 'cosmic' ? 'triangle' : 'square';
  oscillator.frequency.setValueAtTime(frequency, now);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(arcadeMusicSelect.value === 'pixel' ? 900 : 1250, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.028, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(arcadeMusicGain);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function scheduleArcadeMusic() {
  if (!arcadeMusicPlaying || !arcadeMusicContext) return;
  const track = arcadeMusicTracks[arcadeMusicSelect.value] || arcadeMusicTracks.neon;
  const beatDuration = 60 / track.tempo / 2;
  if (arcadeMusicStep % 2 === 0) {
    playArcadeNote(track.scale[arcadeMusicStep % track.scale.length], beatDuration * 0.75);
  }
  arcadeMusicStep += 1;
  arcadeMusicTimer = window.setTimeout(scheduleArcadeMusic, beatDuration * 1000);
}

async function toggleArcadeMusic() {
  if (arcadeMusicPlaying) {
    arcadeMusicPlaying = false;
    window.clearTimeout(arcadeMusicTimer);
    arcadeMusicTimer = null;
    if (arcadeMusicContext) {
      await arcadeMusicContext.close().catch((error) => console.error('Could not stop arcade music.', error));
    }
    arcadeMusicContext = null;
    arcadeMusicGain = null;
    arcadeMusicToggle.textContent = '▶';
    arcadeMusicToggle.setAttribute('aria-label', 'Play arcade music');
    arcadeMusicToggle.setAttribute('aria-pressed', 'false');
    return;
  }
  if (typeof window.AudioContext !== 'function') return;
  try {
    arcadeMusicContext = new window.AudioContext();
    arcadeMusicGain = arcadeMusicContext.createGain();
    arcadeMusicGain.gain.setValueAtTime(0.42, arcadeMusicContext.currentTime);
    arcadeMusicGain.connect(arcadeMusicContext.destination);
    await arcadeMusicContext.resume();
    arcadeMusicPlaying = true;
    arcadeMusicToggle.textContent = 'Ⅱ';
    arcadeMusicToggle.setAttribute('aria-label', 'Pause arcade music');
    arcadeMusicToggle.setAttribute('aria-pressed', 'true');
    arcadeMusicStep = 0;
    scheduleArcadeMusic();
  } catch (error) {
    console.error('Could not start arcade music.', error);
  }
}

arcadeMusicToggle.addEventListener('click', toggleArcadeMusic);
arcadeMusicSelect.addEventListener('change', () => {
  arcadeMusicStep = 0;
});
window.addEventListener('pagehide', () => {
  if (arcadeMusicContext && arcadeMusicContext.state !== 'closed') {
    void arcadeMusicContext.close();
  }
});

window.addEventListener('pagehide', closeZoomAudio);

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

let blackMarketCountdownTimer = null;
let blackMarketResetAt = null;

function updateBlackMarketCountdown(resetAt) {
  blackMarketResetAt = resetAt;
  if (blackMarketCountdownTimer) window.clearInterval(blackMarketCountdownTimer);
  const tick = async () => {
    const remaining = Math.max(0, blackMarketResetAt - Date.now());
    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const countdown = `Resets in: ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.querySelectorAll('#black-market-countdown, #ticket-counter-countdown').forEach((element) => {
      element.textContent = countdown;
    });
    if (remaining === 0 && playerState) {
      try {
        setPlayerState(await apiRequest('/api/me'));
      } catch (error) {
        console.error(error);
      }
    }
  };
  void tick();
  blackMarketCountdownTimer = window.setInterval(tick, 1000);
}

function renderPlayerDashboard() {
  if (!playerState) return;
  const { user, missions, inventory, shop, blackMarket, unlockedGames, nextGame, gameSlots, gamesUsed } = playerState;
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
  const unlockParts = unlockedGames.map((game) => `<div class="unlock-row"><span><strong>${escapeHtml(game.title)}</strong><small>Available at level ${game.unlockLevel} · work the arcade floor</small></span><span>Available</span></div>`);
  if (nextGame) unlockParts.push(`<div class="unlock-row locked"><span><strong>${escapeHtml(nextGame.title)}</strong><small>Unlocks at level ${nextGame.unlockLevel}</small></span><span>Locked</span></div>`);
  unlockParts.push(`<div class="unlock-row"><span><strong>Community game slots</strong><small>${gamesUsed} of ${gameSlots} used · +1 slot each level after level 1</small></span><span>${gameSlots - gamesUsed} free</span></div>`);
  document.querySelector('#unlock-list').innerHTML = unlockParts.join('');
  document.querySelector('#unlock-summary').textContent = 'Complete daily arcade missions to earn XP, level up, and unlock community game URL slots.';
  document.querySelector('#shop-list').innerHTML = shop.map((item) => `
    <div class="player-item">
      <span>${item.id === 'avatar-ticket-attendant'
        ? '<span class="shop-ticket-attendant" aria-hidden="true"><span class="shop-attendant-hair"></span><span class="shop-attendant-head"><i></i><i></i></span><span class="shop-attendant-body"></span></span>'
        : `<span class="player-item-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>`}${escapeHtml(item.name)}<small>${escapeHtml(item.rarity)} · ${item.price} gems</small></span>
      <button type="button" data-buy-item="${escapeHtml(item.id)}" ${item.owned || user.gems < item.price ? 'disabled' : ''}>${item.owned ? 'Owned' : 'Buy'}</button>
    </div>
  `).join('');
  const ticketCounterMarkup = blackMarket.items.map((item) => `
    <div class="player-item">
      <span><span class="player-item-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>${escapeHtml(item.name)}<small>${escapeHtml(item.rarity)} · ticket counter · sell value ${item.sellPrice} gems</small></span>
      <button type="button" data-buy-black-market="${escapeHtml(item.id)}" ${item.owned || user.gems < item.marketPrice ? 'disabled' : ''}>${item.owned ? 'Owned' : `${item.marketPrice} gems`}</button>
    </div>
  `).join('');
  document.querySelector('#black-market-list')?.replaceChildren();
  document.querySelector('#ticket-counter-list').innerHTML = ticketCounterMarkup;
  updateBlackMarketCountdown(blackMarket.resetAt);
  renderInventory(inventory);
}

function renderInventory(inventory) {
  document.querySelector('#inventory-list').innerHTML = inventory.length
    ? inventory.map((item) => `
      <div class="player-item">
        <span><span class="player-item-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>${escapeHtml(item.name)}<small>${escapeHtml(item.category)}${item.tradable ? ' · tradable' : ''}</small></span>
        <span class="inventory-actions">
          <button type="button" data-equip-item="${escapeHtml(item.id)}" ${item.equipped ? 'disabled' : ''}>${item.equipped ? 'Equipped' : 'Equip'}</button>
          <button class="sell-item-button" type="button" data-sell-item="${escapeHtml(item.id)}" ${item.equipped ? 'disabled' : ''}>Sell</button>
        </span>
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
    document.querySelector('#player-list').innerHTML = players.length
      ? players.map((player) => `
        <div class="player-row">
          <span>${escapeHtml(player.avatar.character)} ${escapeHtml(player.username)} · level ${player.level}<small>${escapeHtml(player.avatar.name)}</small></span>
          <small>Custom anime player</small>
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

function playMarketCutscene() {
  if (marketCutscenePromise) return marketCutscenePromise;
  marketCutscene.hidden = false;
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 2800;
  marketCutscenePromise = new Promise((resolve) => {
    window.setTimeout(() => {
      marketCutscene.hidden = true;
      marketCutscenePromise = null;
      resolve();
    }, duration);
  });
  return marketCutscenePromise;
}

async function openPlayerHub(showBlackMarket = false) {
  playerDialog.showModal();
  accountFeedback.textContent = '';
  dashboardFeedback.textContent = '';
  dashboardFeedback.classList.remove('error');
  if (playerState) {
    if (showBlackMarket) ticketCounterDialog.showModal();
    return;
  }
  try {
    setPlayerState(await apiRequest('/api/me'));
    if (showBlackMarket) ticketCounterDialog.showModal();
  } catch (error) {
    if (error.status !== 401) {
      accountFeedback.textContent = error.message;
      accountFeedback.classList.add('error');
    }
    accountPanel.hidden = false;
    playerDashboard.hidden = true;
  }
}
document.querySelector('#open-player-dialog').addEventListener('click', () => openPlayerHub());
const ticketCounterDialog = document.querySelector('#ticket-counter-dialog');
async function openTicketCounter() {
  await playMarketCutscene();
  if (!playerState) {
    try {
      setPlayerState(await apiRequest('/api/me'));
    } catch (error) {
      if (error.status !== 401) {
        document.querySelector('#ticket-counter-feedback').textContent = error.message;
      } else {
        document.querySelector('#ticket-counter-feedback').textContent = 'Sign in through the Player button to buy prizes.';
      }
    }
  }
  if (!ticketCounterDialog.open) ticketCounterDialog.showModal();
}
document.querySelector('#open-black-market').addEventListener('click', openTicketCounter);
document.querySelector('#open-black-market-sign')?.addEventListener('click', openTicketCounter);
document.querySelector('#close-ticket-counter').addEventListener('click', () => ticketCounterDialog.close());
ticketCounterDialog.addEventListener('click', (event) => {
  if (event.target === ticketCounterDialog) ticketCounterDialog.close();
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
document.querySelector('#ticket-counter-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-buy-black-market]');
  if (!button) return;
  button.disabled = true;
  try {
    setPlayerState(await apiRequest(`/api/black-market/${encodeURIComponent(button.dataset.buyBlackMarket)}/buy`, { method: 'POST' }));
    document.querySelector('#ticket-counter-feedback').textContent = 'Ticket counter purchase complete.';
    document.querySelector('#ticket-counter-feedback').classList.remove('error');
  } catch (error) {
    document.querySelector('#ticket-counter-feedback').textContent = error.message;
    document.querySelector('#ticket-counter-feedback').classList.add('error');
    button.disabled = false;
  }
});
document.querySelector('#inventory-list').addEventListener('click', async (event) => {
  const equipButton = event.target.closest('[data-equip-item]');
  const sellButton = event.target.closest('[data-sell-item]');
  const button = equipButton || sellButton;
  if (!button) return;
  button.disabled = true;
  try {
    if (sellButton) {
      setPlayerState(await apiRequest(`/api/inventory/${encodeURIComponent(sellButton.dataset.sellItem)}/sell`, { method: 'POST' }));
      dashboardFeedback.textContent = 'Item sold.';
      dashboardFeedback.classList.remove('error');
    } else {
      setPlayerState(await apiRequest(`/api/inventory/${encodeURIComponent(equipButton.dataset.equipItem)}/equip`, { method: 'POST' }));
    }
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
      const isLocked = false;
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
            : `<button class="game-link" type="button" data-arcade-machine="${escapeHtml(game.title)}">Play machine <span aria-hidden="true">→</span></button>`}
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
let startedAt;
let sceneStartedAt;
let gamePhase = 'closed';
let currentShift = 1;
let customers = [];
const arrivalGroupSize = 3;
const arrivalInterval = 12_000;
let cameraX = 360;
let cameraY = 170;
let gameRunning = false;
let gameStarting = false;
let gameMode = 'worker';
let customerGame = null;
let activeRunId = null;
let activeMachineName = '';

function openGame(event) {
  if (event) event.preventDefault();
  gameMode = 'worker';
  setShiftPresentation(1);
  gameStage.hidden = false;
  gameStatus.hidden = false;
  externalGameStage.hidden = true;
  externalGameFallback.hidden = true;
  externalGameFrame.src = 'about:blank';
  if (!dialog.open) dialog.showModal();
  requestGameFullscreen();
  startGame();
}

function openCustomerGame() {
  stopGame();
  gameMode = 'customer';
  activeMachineName = 'Customer Dash';
  dialogTitle.textContent = 'Customer Dash';
  dialogHelp.innerHTML = 'Play as an arcade guest. Press <kbd>Space</kbd>, <kbd>W</kbd>, or <kbd>↑</kbd> to jump over crates and prize boxes.';
  gameStage.hidden = false;
  gameStatus.hidden = false;
  externalGameStage.hidden = true;
  externalGameFallback.hidden = true;
  externalGameFrame.src = 'about:blank';
  if (!dialog.open) dialog.showModal();
  requestGameFullscreen();
  resetCustomerGame();
  overlay.hidden = false;
  overlay.querySelector('h3').textContent = 'Ready for a customer run?';
  document.querySelector('#start-game').innerHTML = 'Start Customer Dash <span aria-hidden="true">→</span>';
  document.querySelector('#start-game').disabled = false;
  scoreLabel.textContent = 'READY';
  messageLabel.textContent = 'JUMP OVER ARCADE FLOOR OBSTACLES AND SEE HOW FAR YOU CAN GO.';
  drawCustomerRun();
}

function openMachineGame(machineName) {
  stopGame();
  gameMode = 'customer';
  activeMachineName = machineName;
  dialogTitle.textContent = machineName;
  dialogHelp.innerHTML = 'Choose a lane, press <kbd>Space</kbd>, <kbd>W</kbd>, or <kbd>↑</kbd> to jump, and dodge the floor obstacles to build your score.';
  gameStage.hidden = false;
  gameStatus.hidden = false;
  externalGameStage.hidden = true;
  externalGameFallback.hidden = true;
  externalGameFrame.src = 'about:blank';
  if (!dialog.open) dialog.showModal();
  requestGameFullscreen();
  resetCustomerGame();
  overlay.hidden = false;
  overlay.querySelector('h3').textContent = `${machineName} is ready.`;
  document.querySelector('#start-game').innerHTML = 'Start machine <span aria-hidden="true">→</span>';
  document.querySelector('#start-game').disabled = false;
  scoreLabel.textContent = 'READY';
  messageLabel.textContent = 'PRESS START, THEN JUMP OVER EVERY OBSTACLE.';
  drawCustomerRun();
}

function requestGameFullscreen() {
  if (typeof dialog.requestFullscreen === 'function') {
    void dialog.requestFullscreen().catch((error) => {
      console.error('Could not enter fullscreen mode.', error);
      dialogHelp.textContent = 'Fullscreen is unavailable; you can still play in this window.';
    });
  } else {
    dialogHelp.textContent = 'Fullscreen is unavailable; you can still play in this window.';
  }
}

function setShiftPresentation(shiftNumber) {
  dialogTitle.textContent = 'Arcade machine';
  dialogHelp.innerHTML = 'Press <kbd>Space</kbd>, <kbd>W</kbd>, or <kbd>↑</kbd> to jump over obstacles.';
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

grid.addEventListener('click', (event) => {
  const machineButton = event.target.closest('[data-arcade-machine]');
  if (machineButton) {
    openMachineGame(machineButton.dataset.arcadeMachine);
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
  if (document.fullscreenElement === dialog) {
    void document.exitFullscreen().catch((error) => console.error('Could not exit fullscreen mode.', error));
  }
  externalGameFrame.src = 'about:blank';
  externalGameStage.hidden = true;
  externalGameFallback.hidden = true;
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#start-game').addEventListener('click', () => {
  if (gameMode === 'customer') startCustomerGame();
  else if (gamePhase === 'arrival') openShop();
  else if (gamePhase === 'shift2-ready') {
    gamePhase = 'starting';
    currentShift = 2;
    const needsAnimationFrame = !gameRunning;
    gameRunning = true;
    overlay.hidden = true;
    if (needsAnimationFrame) animationFrame = requestAnimationFrame(updateGame);
    void beginWorkShift(2);
  }
  else startGame();
});
window.addEventListener('keydown', (event) => {
  if ((['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'W', 'a', 'A', 's', 'S', 'd', 'D', 'e', 'E'].includes(event.key) || event.code === 'Space') && dialog.open) {
    event.preventDefault();
    keys.add(event.code === 'Space' ? 'space' : event.key.toLowerCase());
  }
});
window.addEventListener('keyup', (event) => keys.delete(event.code === 'Space' ? 'space' : event.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());

function resetShift(shiftNumber = 1) {
  currentShift = shiftNumber;
  player = { x: 360, y: 112, heading: Math.PI / 2, tasksDone: 0, tokens: 0 };
  cameraX = 360;
  cameraY = shiftNumber === 1 ? 112 : 170;
  updateGame.interactLock = 0;
  const customerNames = ['LUNA', 'MILO', 'SKYE', 'JAX', 'RIVER', 'NOVA', 'ARI', 'KAI'];
  const colors = ['#ff9c86', '#83d7f0', '#e6a9ff', '#ffdb91'];
  const machines = [
    { x: 125, y: 118, label: 'NEON' },
    { x: 595, y: 118, label: 'RACER' },
    { x: 125, y: 286, label: 'PRIZES' },
    { x: 595, y: 286, label: 'HOOPS' },
  ];
  const customerCount = shiftNumber === 1
    ? 20 + Math.floor(Math.random() * 6)
    : 26 + Math.floor(Math.random() * 5);
  customers = Array.from({ length: customerCount }, (_, index) => ({
    name: `${customerNames[index % customerNames.length]} ${index + 1}`,
    tokensRequested: (shiftNumber === 1 ? 2 : 3) + Math.floor(Math.random() * 3),
    color: colors[index % colors.length],
    machine: machines[index % machines.length],
    x: 270 + (index % arrivalGroupSize) * 90,
    y: 326,
    counterQueue: { x: 270 + (index % arrivalGroupSize) * 90, y: 170 },
    arrivalAt: Math.floor(index / arrivalGroupSize) * arrivalInterval,
    state: 'queued',
    playUntil: 0,
  }));
  player.tokens = customers.reduce((total, customer) => total + customer.tokensRequested, 0);
}

function drawArcade() {
  const firstPerson = currentShift === 1;
  if (firstPerson) {
    drawFirstPersonArcade();
  } else {
    const observer = getObserverCustomer();
    cameraX += ((observer?.x ?? 360) - cameraX) * 0.14;
    cameraY += ((observer?.y ?? 170) - cameraY) * 0.14;
    context.fillStyle = '#14131c';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.save();
    context.translate(canvas.width / 2, canvas.height / 2);
    context.scale(1.08, 1.08);
    context.translate(-cameraX, -cameraY);

    context.fillStyle = '#14131c';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#302a39';
    context.fillRect(18, 18, canvas.width - 36, canvas.height - 36);
    context.fillStyle = '#282333';
    context.fillRect(30, 48, canvas.width - 60, canvas.height - 68);
    context.strokeStyle = 'rgba(190,166,224,.13)';
    context.lineWidth = 1;
    for (let x = 40; x < canvas.width - 30; x += 48) {
      context.beginPath();
      context.moveTo(x, 48);
      context.lineTo(x, canvas.height - 20);
      context.stroke();
    }
    for (let y = 52; y < canvas.height - 20; y += 42) {
      context.beginPath();
      context.moveTo(30, y);
      context.lineTo(canvas.width - 30, y);
      context.stroke();
    }

    context.fillStyle = '#45394f';
    context.fillRect(262, 58, 196, 34);
    context.fillStyle = '#1c1824';
    context.fillRect(270, 63, 180, 23);
    context.fillStyle = '#d7c6ff';
    context.font = '700 10px monospace';
    context.textAlign = 'center';
    context.fillText('TOKEN COUNTER', 360, 79);
    drawArcadeCabinet(70, 65, '#a78bfa', 'NEON');
    drawArcadeCabinet(650, 65, '#a6f2d1', 'RACER');
    drawArcadeCabinet(70, 280, '#ff887f', 'PRIZES');
    drawArcadeCabinet(650, 280, '#ffdb91', 'HOOPS');
    customers.forEach((customer) => {
      if (customer !== observer && customer.state !== 'queued' && customer.state !== 'done') drawCustomer(customer);
    });
    drawEmployee();
    context.restore();
  }

  context.fillStyle = '#f4f1ff';
  context.textAlign = 'left';
  context.fillText(firstPerson ? 'SHIFT 1 · FIRST-PERSON VIEW' : 'SHIFT 2 · CUSTOMER POV', 38, 38);
  context.textAlign = 'center';
  context.fillStyle = '#d7c6ff';
  context.fillText(`CUSTOMERS ${player.tasksDone}/${customers.length}`, canvas.width / 2, 38);
  context.textAlign = 'right';
  context.fillStyle = '#a6f2d1';
  context.fillText(`${player.tokens} TOKENS LEFT`, canvas.width - 38, 38);
}

function drawFirstPersonArcade() {
  const horizon = 118;
  context.fillStyle = '#171521';
  context.fillRect(0, 0, canvas.width, horizon);
  const floor = context.createLinearGradient(0, horizon, 0, canvas.height);
  floor.addColorStop(0, '#302a39');
  floor.addColorStop(1, '#17141f');
  context.fillStyle = floor;
  context.fillRect(0, horizon, canvas.width, canvas.height - horizon);

  context.strokeStyle = 'rgba(190,166,224,.16)';
  context.lineWidth = 1;
  for (let index = -8; index <= 8; index += 1) {
    context.beginPath();
    context.moveTo(canvas.width / 2, horizon);
    context.lineTo(canvas.width / 2 + index * 56, canvas.height);
    context.stroke();
  }
  for (let index = 1; index <= 7; index += 1) {
    const progress = index / 7;
    const y = horizon + progress ** 2 * (canvas.height - horizon);
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(canvas.width, y);
    context.stroke();
  }

  context.fillStyle = '#ded1ff';
  context.font = '700 12px monospace';
  context.textAlign = 'center';
  context.fillText("GRIFFIN'S ARCADE", canvas.width / 2, 55);
  drawFirstPersonCounter(360, 76);
  drawFirstPersonCabinet(125, 118, '#a78bfa', 'NEON');
  drawFirstPersonCabinet(595, 118, '#a6f2d1', 'RACER');
  drawFirstPersonCabinet(125, 286, '#ff887f', 'PRIZES');
  drawFirstPersonCabinet(595, 286, '#ffdb91', 'HOOPS');
  customers.forEach((customer) => {
    if (customer.state !== 'queued' && customer.state !== 'done') drawFirstPersonCustomer(customer);
  });

  context.strokeStyle = 'rgba(230,222,255,.8)';
  context.beginPath();
  context.moveTo(canvas.width / 2 - 5, horizon + 34);
  context.lineTo(canvas.width / 2 + 5, horizon + 34);
  context.moveTo(canvas.width / 2, horizon + 29);
  context.lineTo(canvas.width / 2, horizon + 39);
  context.stroke();
}

function projectFirstPersonPoint(worldX, worldY) {
  const differenceX = worldX - player.x;
  const differenceY = worldY - player.y;
  const forward = differenceX * Math.cos(player.heading) + differenceY * Math.sin(player.heading);
  if (forward <= 8) return null;
  const scale = Math.min(3, 150 / forward);
  const lateral = -differenceX * Math.sin(player.heading) + differenceY * Math.cos(player.heading);
  return {
    x: canvas.width / 2 + lateral * scale,
    y: 118 + 33 * scale,
    scale,
  };
}

function drawFirstPersonCounter(x, y) {
  const point = projectFirstPersonPoint(x, y);
  if (!point) return;
  const width = Math.min(420, 196 * point.scale);
  const height = Math.min(90, 34 * point.scale);
  context.fillStyle = '#45394f';
  context.fillRect(point.x - width / 2, point.y - height, width, height);
  context.fillStyle = '#1c1824';
  context.fillRect(point.x - width * .46, point.y - height * .8, width * .92, height * .45);
  context.fillStyle = '#d7c6ff';
  context.font = `700 ${Math.max(8, Math.min(14, 8 * point.scale))}px monospace`;
  context.textAlign = 'center';
  context.fillText('TOKEN COUNTER', point.x, point.y - height * .53);
}

function drawFirstPersonCabinet(x, y, color, label) {
  const point = projectFirstPersonPoint(x, y);
  if (!point) return;
  const scale = point.scale;
  const width = Math.min(120, 35 * scale);
  const height = Math.min(150, 50 * scale);
  const isPlaying = customers.some((customer) => customer.state === 'playing' && customer.machine.label === label);
  context.fillStyle = '#17131f';
  context.fillRect(point.x - width / 2, point.y - height, width, height);
  context.strokeStyle = color;
  context.lineWidth = Math.max(1, scale);
  context.strokeRect(point.x - width / 2, point.y - height, width, height);
  context.shadowColor = color;
  context.shadowBlur = isPlaying ? 18 : 0;
  context.fillStyle = color;
  context.fillRect(point.x - width * .35, point.y - height * .82, width * .7, height * .38);
  context.shadowBlur = 0;
  context.fillStyle = '#f4f1ff';
  context.font = `700 ${Math.max(7, Math.min(12, 7 * scale))}px monospace`;
  context.textAlign = 'center';
  context.fillText(label, point.x, point.y - height * .1);
}

function drawFirstPersonCustomer(customer) {
  const point = projectFirstPersonPoint(customer.x, customer.y);
  if (!point || point.x < -80 || point.x > canvas.width + 80) return;
  const width = Math.max(8, 17 * point.scale);
  const height = Math.max(14, 30 * point.scale);
  context.fillStyle = customer.color;
  context.fillRect(point.x - width / 2, point.y - height * .65, width, height * .65);
  context.fillStyle = '#e9bea7';
  context.beginPath();
  context.arc(point.x, point.y - height * .8, width * .32, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#f8f2ff';
  context.font = `700 ${Math.max(7, Math.min(11, 7 * point.scale))}px monospace`;
  context.textAlign = 'center';
  context.fillText(customer.state === 'waiting' ? `${customer.tokensRequested} TOKENS` : customer.name, point.x, point.y - height - 4);
}

function getObserverCustomer() {
  return customers.find((customer) => customer.state === 'waiting')
    || customers.find((customer) => customer.state === 'entering')
    || customers.find((customer) => ['walking-to-game', 'playing', 'leaving'].includes(customer.state))
    || null;
}

function drawArcadeCabinet(x, y, color, label) {
  const isPlaying = customers.some((customer) => customer.state === 'playing' && customer.machine.label === label);
  context.fillStyle = '#17131f';
  context.fillRect(x - 24, y - 17, 48, 48);
  context.strokeStyle = color;
  context.lineWidth = 2;
  context.strokeRect(x - 24, y - 17, 48, 48);
  context.fillStyle = color;
  context.fillRect(x - 16, y - 10, 32, 19);
  context.fillStyle = '#11101a';
  context.shadowColor = color;
  context.shadowBlur = isPlaying ? 18 : 0;
  context.fillRect(x - 11, y - 6, 22, 10);
  context.shadowBlur = 0;
  context.fillStyle = '#dfe2eb';
  context.font = '700 7px monospace';
  context.textAlign = 'center';
  context.fillText(label, x, y + 25);
  context.textAlign = 'left';
}

function drawCustomer(customer) {
  context.fillStyle = 'rgba(0,0,0,.35)';
  context.beginPath();
  context.ellipse(customer.x, customer.y + 9, 15, 7, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#343044';
  context.fillRect(customer.x - 9, customer.y - 2, 18, 17);
  context.fillStyle = customer.color;
  context.fillRect(customer.x - 8, customer.y - 3, 16, 14);
  context.fillStyle = '#e9bea7';
  context.beginPath();
  context.arc(customer.x, customer.y - 11, 8, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#453449';
  context.beginPath();
  context.arc(customer.x, customer.y - 14, 8, Math.PI, Math.PI * 2);
  context.fill();
  context.font = '700 8px monospace';
  const bubbleText = customer.state === 'waiting'
    ? `WANTS ${customer.tokensRequested} TOKENS`
    : customer.state === 'playing'
      ? 'PLAYING!'
      : customer.state === 'walking-to-game'
        ? `TO ${customer.machine.label}`
        : customer.state === 'leaving'
          ? 'THANKS!'
          : `${customer.tokensRequested} TOKENS`;
  const bubbleWidth = Math.max(70, context.measureText(bubbleText).width + 14);
  context.fillStyle = '#f8f2ff';
  context.fillRect(customer.x - bubbleWidth / 2, customer.y - 43, bubbleWidth, 22);
  context.fillStyle = '#bfa5e8';
  context.beginPath();
  context.moveTo(customer.x - 4, customer.y - 22);
  context.lineTo(customer.x + 5, customer.y - 22);
  context.lineTo(customer.x, customer.y - 17);
  context.fill();
  context.fillStyle = '#342943';
  context.textAlign = 'center';
  context.fillText(bubbleText, customer.x, customer.y - 29);
  context.fillStyle = '#d5cadf';
  context.font = '700 7px monospace';
  context.fillText(customer.name, customer.x, customer.y + 25);
  context.textAlign = 'left';
}

function drawEmployee() {
  context.fillStyle = 'rgba(0,0,0,.4)';
  context.beginPath();
  context.ellipse(player.x, player.y + 10, 17, 8, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#272235';
  context.fillRect(player.x - 11, player.y - 3, 22, 21);
  context.fillStyle = '#a6f2d1';
  context.fillRect(player.x - 10, player.y - 5, 20, 17);
  context.fillStyle = '#f0c5a9';
  context.beginPath();
  context.arc(player.x, player.y - 14, 9, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#4c3a36';
  context.beginPath();
  context.arc(player.x, player.y - 17, 9, Math.PI, Math.PI * 2);
  context.fill();
  context.fillStyle = '#10151a';
  context.font = '700 7px monospace';
  context.textAlign = 'center';
  context.fillText('YOU', player.x, player.y + 26);
  context.textAlign = 'left';
}

function drawBus(now) {
  const sway = Math.sin(now / 260) * 3;
  context.fillStyle = '#090b13';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#28243b';
  context.fillRect(40, 30, 640, 250);
  context.fillStyle = '#15232d';
  context.fillRect(68, 52, 584, 198);
  context.fillStyle = '#322b43';
  context.fillRect(346, 42, 28, 215);

  context.fillStyle = '#252c3b';
  context.beginPath();
  context.moveTo(68, 185);
  context.lineTo(160, 135 + sway);
  context.lineTo(250, 178);
  context.lineTo(372, 112 + sway);
  context.lineTo(493, 174);
  context.lineTo(584, 128 + sway);
  context.lineTo(652, 170);
  context.lineTo(652, 250);
  context.lineTo(68, 250);
  context.closePath();
  context.fill();
  context.fillStyle = '#d7b7ff';
  context.font = '700 17px monospace';
  context.textAlign = 'center';
  context.fillText('GRIFFIN’S ARCADE', 360, 158 + sway);
  context.fillStyle = '#ffdb91';
  context.fillRect(285, 172 + sway, 150, 6);

  context.fillStyle = '#1b1b2a';
  context.beginPath();
  context.moveTo(0, 245);
  context.lineTo(720, 245);
  context.lineTo(720, 360);
  context.lineTo(0, 360);
  context.fill();
  context.fillStyle = '#817d88';
  context.beginPath();
  context.moveTo(322, 245);
  context.lineTo(398, 245);
  context.lineTo(530, 360);
  context.lineTo(190, 360);
  context.closePath();
  context.fill();
  context.fillStyle = '#eee3b5';
  for (let stripe = 0; stripe < 5; stripe += 1) {
    const y = 260 + ((stripe * 31 + (now / 24) % 31) % 100);
    const width = 8 + (y - 245) * 0.26;
    context.fillRect(360 - width / 2, y, width, 5 + (y - 245) * 0.04);
  }
  context.fillStyle = '#17131f';
  context.fillRect(0, 295, 720, 65);
  context.fillStyle = '#8f80aa';
  context.fillRect(0, 294, 720, 5);
  context.fillStyle = '#d8d1e4';
  context.font = '700 11px monospace';
  context.fillText('NEXT STOP: GRIFFIN’S ARCADE', 360, 328);
  context.textAlign = 'left';
}

function drawArcadeEntrance(openAmount = 0) {
  context.fillStyle = '#090b13';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#211b2b';
  context.fillRect(75, 35, 570, 275);
  context.fillStyle = '#a78bfa';
  context.fillRect(145, 54, 430, 52);
  context.fillStyle = '#181321';
  context.fillRect(153, 60, 414, 40);
  context.fillStyle = '#f2eaff';
  context.font = '800 23px system-ui';
  context.textAlign = 'center';
  context.fillText('GRIFFIN’S ARCADE', 360, 88);
  context.fillStyle = '#312b3d';
  context.fillRect(220, 118, 280, 190);
  context.fillStyle = '#b3a5cc';
  context.fillRect(210, 115, 300, 12);
  context.fillStyle = '#29243a';
  context.fillRect(232, 130, 256, 164);
  context.fillStyle = '#15131e';
  context.fillRect(245, 142, 230, 150);
  if (openAmount > 0) {
    context.fillStyle = '#a78bfa';
    context.fillRect(245, 142, 230, 150);
    context.fillStyle = '#20192c';
    context.fillRect(254, 150, 212, 142);
    context.fillStyle = '#ffdb91';
    context.fillRect(292, 175, 136, 4);
    context.fillStyle = '#bba5e9';
    context.fillRect(277, 206, 166, 5);
    context.fillRect(300, 232, 120, 5);
  }
  const closedHeight = 150 * (1 - openAmount);
  if (closedHeight > 0) {
    context.fillStyle = '#5c5369';
    context.fillRect(245, 292 - closedHeight, 230, closedHeight);
    context.strokeStyle = '#9286a4';
    context.lineWidth = 2;
    for (let y = 300 - closedHeight; y < 292; y += 12) {
      context.beginPath();
      context.moveTo(245, y);
      context.lineTo(475, y);
      context.stroke();
    }
  }
  context.fillStyle = '#8b8295';
  context.fillRect(40, 307, 640, 53);
  context.fillStyle = '#282432';
  context.fillRect(0, 360 - (360 - 307) * .52, 720, 53);
  context.fillStyle = '#ded8e8';
  context.font = '700 10px monospace';
  context.fillText(openAmount > 0 ? 'OPENING UP FOR THE DAY' : 'BEFORE OPENING', 360, 343);
  context.textAlign = 'left';
}

function resetCustomerGame() {
  customerGame = {
    player: { x: 112, y: 258, width: 30, height: 42, velocityY: 0, grounded: true },
    obstacles: [],
    score: 0,
    spawnTimer: 1,
    jumpWasDown: false,
  };
}

function startCustomerGame() {
  cancelAnimationFrame(animationFrame);
  gameMode = 'customer';
  gamePhase = 'customer-run';
  resetCustomerGame();
  gameRunning = true;
  updateGame.lastFrame = 0;
  overlay.hidden = true;
  scoreLabel.textContent = '000';
  messageLabel.textContent = 'CUSTOMER RUN IN PROGRESS.';
  animationFrame = requestAnimationFrame(updateGame);
}

function updateCustomerRun(now) {
  const delta = Math.min(now - (updateGame.lastFrame || now), 50);
  updateGame.lastFrame = now;
  const seconds = delta / 1000;
  const run = customerGame;
  const player = run.player;
  const groundY = 300;
  const jumpDown = keys.has('space') || keys.has('arrowup') || keys.has('w');

  if (jumpDown && !run.jumpWasDown && player.grounded) {
    player.velocityY = -470;
    player.grounded = false;
  }
  run.jumpWasDown = jumpDown;
  player.velocityY += 1250 * seconds;
  player.y += player.velocityY * seconds;
  if (player.y + player.height >= groundY) {
    player.y = groundY - player.height;
    player.velocityY = 0;
    player.grounded = true;
  }

  const speed = 255 + Math.min(run.score * 0.3, 110);
  run.score += seconds * 10;
  run.spawnTimer -= seconds;
  if (run.spawnTimer <= 0) {
    const height = 30 + Math.random() * 28;
    run.obstacles.push({
      x: canvas.width + 12,
      width: 24 + Math.random() * 20,
      height,
      color: Math.random() < 0.5 ? '#ff887f' : '#a78bfa',
    });
    run.spawnTimer = 1.15 + Math.random() * 0.55;
  }

  run.obstacles.forEach((obstacle) => {
    if (!gameRunning) return;
    obstacle.x -= speed * seconds;
    const collides = player.x + player.width - 5 > obstacle.x
      && player.x + 5 < obstacle.x + obstacle.width
      && player.y + player.height - 4 > groundY - obstacle.height;
    if (collides) {
      finishCustomerRun();
    }
  });
  if (!gameRunning) return;
  run.obstacles = run.obstacles.filter((obstacle) => obstacle.x + obstacle.width > 0);
  scoreLabel.textContent = String(Math.floor(run.score)).padStart(3, '0');
  drawCustomerRun();
  animationFrame = requestAnimationFrame(updateGame);
}

function drawCustomerRun() {
  const groundY = 300;
  context.fillStyle = '#11131d';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#28243b';
  context.fillRect(0, 48, canvas.width, 150);
  context.fillStyle = '#a78bfa';
  context.font = '700 15px monospace';
  context.textAlign = 'center';
  context.fillText(activeMachineName || 'GRIFFIN’S ARCADE', canvas.width / 2, 88);
  context.fillStyle = '#45405b';
  context.fillRect(36, 124, canvas.width - 72, 4);
  context.fillStyle = '#302a39';
  context.fillRect(0, groundY, canvas.width, canvas.height - groundY);
  context.fillStyle = '#a6f2d1';
  context.fillRect(0, groundY, canvas.width, 3);

  context.fillStyle = '#2c2538';
  context.fillRect(78, groundY - 12, 72, 12);
  context.fillRect(580, groundY - 12, 82, 12);
  context.fillStyle = '#d7c6ff';
  context.font = '700 9px monospace';
  context.fillText('PRIZES', 114, groundY - 17);
  context.fillText('GAMES', 621, groundY - 17);

  if (customerGame) {
    customerGame.obstacles.forEach((obstacle) => {
      context.fillStyle = 'rgba(0,0,0,.3)';
      context.fillRect(obstacle.x - 4, groundY - 3, obstacle.width + 8, 5);
      context.fillStyle = obstacle.color;
      context.fillRect(obstacle.x, groundY - obstacle.height, obstacle.width, obstacle.height);
      context.fillStyle = 'rgba(255,255,255,.25)';
      context.fillRect(obstacle.x + 4, groundY - obstacle.height + 5, Math.max(4, obstacle.width - 8), 3);
    });
    const player = customerGame.player;
    context.fillStyle = 'rgba(0,0,0,.35)';
    context.beginPath();
    context.ellipse(player.x + player.width / 2, groundY + 3, player.width / 2, 5, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#80dfb5';
    context.fillRect(player.x, player.y + 13, player.width, player.height - 13);
    context.fillStyle = '#f0c5a9';
    context.beginPath();
    context.arc(player.x + player.width / 2, player.y + 9, 10, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#343044';
    context.beginPath();
    context.arc(player.x + player.width / 2, player.y + 6, 10, Math.PI, Math.PI * 2);
    context.fill();
    context.fillStyle = '#f4f1ff';
    context.font = '700 8px monospace';
    context.fillText('YOU', player.x + player.width / 2, player.y - 5);
  }

  context.fillStyle = '#c9c4d6';
  context.font = '9px monospace';
  context.fillText('JUMP OVER THE FLOOR OBSTACLES', canvas.width / 2, 330);
  context.textAlign = 'left';
}

function finishCustomerRun() {
  gameRunning = false;
  gamePhase = 'customer-over';
  keys.clear();
  overlay.hidden = false;
  overlay.querySelector('h3').textContent = `Run over — score ${Math.floor(customerGame.score)}.`;
  document.querySelector('#start-game').innerHTML = 'Run again <span aria-hidden="true">→</span>';
  scoreLabel.textContent = String(Math.floor(customerGame.score)).padStart(3, '0');
  messageLabel.textContent = 'NICE RUN. TRY AGAIN WHEN YOU FEEL LIKE IT.';
  drawCustomerRun();
}

function startGame() {
  cancelAnimationFrame(animationFrame);
  gameMode = 'worker';
  resetShift();
  gamePhase = 'bus';
  sceneStartedAt = performance.now();
  gameRunning = true;
  gameStarting = false;
  overlay.hidden = true;
  scoreLabel.textContent = 'BUS';
  messageLabel.textContent = 'ON THE WAY TO GRIFFIN’S ARCADE.';
  animationFrame = requestAnimationFrame(updateGame);
}

function openShop() {
  if (gamePhase !== 'arrival') return;
  gamePhase = 'opening';
  sceneStartedAt = performance.now();
  overlay.hidden = true;
  messageLabel.textContent = 'ROLLING UP THE SHOP DOOR...';
}

async function beginWorkShift(shiftNumber = 1) {
  if (gameStarting) return;
  gameStarting = true;
  setShiftPresentation(shiftNumber);
  const startButton = document.querySelector('#start-game');
  startButton.disabled = true;
  try {
    activeRunId = playerState
      ? (await apiRequest('/api/game-runs', { method: 'POST' })).runId
      : null;
  } catch (error) {
    overlay.hidden = false;
    overlay.querySelector('h3').textContent = error.message;
    startButton.innerHTML = shiftNumber === 1
      ? 'Try opening again <span aria-hidden="true">→</span>'
      : 'Try starting Shift 2 again <span aria-hidden="true">→</span>';
    startButton.disabled = false;
    messageLabel.textContent = 'Could not clock in.';
    gamePhase = shiftNumber === 1 ? 'arrival' : 'shift2-ready';
    gameStarting = false;
    return;
  }
  resetShift(shiftNumber);
  startedAt = performance.now();
  updateGame.lastFrame = 0;
  gamePhase = 'working';
  overlay.hidden = true;
  scoreLabel.textContent = '00';
  messageLabel.textContent = `0/${customers.length} CUSTOMERS · RETURN TO THE TOKEN COUNTER.`;
  startButton.disabled = false;
  gameStarting = false;
}

function updateGame(now) {
  if (!gameRunning) return;
  if (gameMode === 'customer') {
    updateCustomerRun(now);
    return;
  }
  if (gamePhase === 'bus') {
    drawBus(now);
    if (now - sceneStartedAt >= 6500) {
      gamePhase = 'arrival';
      drawArcadeEntrance();
      overlay.hidden = false;
      overlay.querySelector('h3').textContent = "You've arrived at Griffin's Arcade.";
      document.querySelector('#start-game').innerHTML = 'Open the shop <span aria-hidden="true">→</span>';
      scoreLabel.textContent = 'ARRIVED';
      messageLabel.textContent = 'PRESS E OR OPEN THE SHOP TO START YOUR SHIFT.';
    }
    animationFrame = requestAnimationFrame(updateGame);
    return;
  }
  if (gamePhase === 'arrival') {
    if (keys.has('e')) {
      keys.delete('e');
      openShop();
    }
    drawArcadeEntrance();
    animationFrame = requestAnimationFrame(updateGame);
    return;
  }
  if (gamePhase === 'shift2-ready') {
    drawArcade();
    animationFrame = requestAnimationFrame(updateGame);
    return;
  }
  if (gamePhase === 'opening') {
    const openingProgress = Math.min((now - sceneStartedAt) / 1800, 1);
    drawArcadeEntrance(openingProgress);
    if (openingProgress === 1) {
      gamePhase = 'starting';
      void beginWorkShift();
    }
    animationFrame = requestAnimationFrame(updateGame);
    return;
  }
  if (gamePhase === 'starting') {
    if (currentShift === 2) drawArcade();
    else drawArcadeEntrance(1);
    animationFrame = requestAnimationFrame(updateGame);
    return;
  }

  const elapsed = now - startedAt;
  const delta = Math.min(now - (updateGame.lastFrame || now), 100);
  updateGame.lastFrame = now;
  scoreLabel.textContent = String(Math.floor(elapsed / 1000)).padStart(2, '0');

  if (currentShift === 1) {
    const turn = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
    const forward = Number(keys.has('w') || keys.has('arrowup')) - Number(keys.has('s') || keys.has('arrowdown'));
    player.heading += turn * delta * 0.0025;
    const movementDistance = forward * delta * 0.26;
    player.x += Math.cos(player.heading) * movementDistance;
    player.y += Math.sin(player.heading) * movementDistance;
  } else {
    const movementX = Number(keys.has('arrowright') || keys.has('d')) - Number(keys.has('arrowleft') || keys.has('a'));
    const movementY = Number(keys.has('arrowdown') || keys.has('s')) - Number(keys.has('arrowup') || keys.has('w'));
    const movementLength = Math.hypot(movementX, movementY);
    if (movementLength > 0) {
      const movementDistance = delta * 0.26 / movementLength;
      player.x += movementX * movementDistance;
      player.y += movementY * movementDistance;
    }
  }
  player.x = Math.max(48, Math.min(canvas.width - 48, player.x));
  player.y = Math.max(100, Math.min(canvas.height - 42, player.y));

  customers.forEach((customer) => {
    if (customer.state === 'queued' && elapsed >= customer.arrivalAt) {
      customer.state = 'entering';
      messageLabel.textContent = 'A GROUP OF CUSTOMERS IS WALKING IN.';
    }
    if (customer.state !== 'queued' && customer.state !== 'done') updateCustomer(customer, now, delta);
  });
  if (keys.has('e') && now - (updateGame.interactLock || 0) > 400) {
    updateGame.interactLock = now;
    const atTokenCounter = Math.hypot(player.x - 360, player.y - 112) < 48;
    const customer = customers.find((candidate) => candidate.state === 'waiting');
    if (customer && atTokenCounter && player.tokens >= customer.tokensRequested) {
      player.tokens -= customer.tokensRequested;
      player.tasksDone += 1;
      customer.state = 'walking-to-game';
      messageLabel.textContent = `GAVE ${customer.tokensRequested} TOKENS TO ${customer.name} · THEY'RE HEADING TO ${customer.machine.label}.`;
    } else if (customer && !atTokenCounter) {
      messageLabel.textContent = 'RETURN TO THE TOKEN COUNTER TO SERVE THE CUSTOMER.';
    } else if (customer) {
      messageLabel.textContent = `NOT ENOUGH TOKENS FOR ${customer.name}.`;
    } else {
      messageLabel.textContent = 'WAIT FOR THE NEXT CUSTOMER GROUP TO ARRIVE.';
    }
    keys.delete('e');
  }

  const shiftDuration = customers.length * 4_000 + (currentShift === 2 ? 18_000 : 15_000);
  if (customers.every((customer) => customer.state === 'done') || elapsed >= shiftDuration) {
    finishGame();
    return;
  }

  context.clearRect(0, 0, canvas.width, canvas.height);
  drawArcade();
  drawInteractionPrompt();
  animationFrame = requestAnimationFrame(updateGame);
}

function updateCustomer(customer, now, delta) {
  if (customer.state === 'entering' && moveCustomer(customer, customer.counterQueue.x, customer.counterQueue.y, delta)) {
    customer.state = 'waiting';
    messageLabel.textContent = `${customer.name} IS HERE. THEY WANT ${customer.tokensRequested} TOKENS.`;
  } else if (customer.state === 'walking-to-game' && moveCustomer(customer, customer.machine.x, customer.machine.y, delta)) {
    customer.state = 'playing';
    customer.playUntil = now + (currentShift === 2 ? 1500 : 1200);
    messageLabel.textContent = `${customer.name} IS PLAYING ${customer.machine.label}.`;
  } else if (customer.state === 'playing' && now >= customer.playUntil) {
    customer.state = 'leaving';
    messageLabel.textContent = `${customer.name} FINISHED PLAYING AND IS HEADING OUT.`;
  } else if (customer.state === 'leaving' && moveCustomer(customer, customer.counterQueue.x, 326, delta)) {
    customer.state = 'done';
  }
}

function moveCustomer(customer, targetX, targetY, delta) {
  const differenceX = targetX - customer.x;
  const differenceY = targetY - customer.y;
  const distance = Math.hypot(differenceX, differenceY);
  const step = delta * 0.55;
  if (distance <= step) {
    customer.x = targetX;
    customer.y = targetY;
    return true;
  }
  if (distance > 0) {
    customer.x += differenceX / distance * step;
    customer.y += differenceY / distance * step;
  }
  return false;
}

function drawInteractionPrompt() {
  const customer = customers.find((candidate) => candidate.state === 'waiting');
  const atTokenCounter = Math.hypot(player.x - 360, player.y - 112) < 48;
  const prompt = customer?.state === 'waiting'
    ? atTokenCounter
      ? `[E] GIVE ${customer.tokensRequested} TOKENS TO ${customer.name}`
      : 'RETURN TO THE TOKEN COUNTER'
    : customers.some((candidate) => candidate.state === 'queued')
      ? 'WAIT FOR THE NEXT CUSTOMER GROUP'
      : 'CUSTOMERS ARE ON THEIR WAY';
  if (!prompt) return;
  context.fillStyle = 'rgba(8,9,16,.88)';
  context.fillRect(canvas.width / 2 - 175, canvas.height - 52, 350, 34);
  context.strokeStyle = customer?.color || '#a6f2d1';
  context.strokeRect(canvas.width / 2 - 175, canvas.height - 52, 350, 34);
  context.fillStyle = '#f4f1ff';
  context.font = '700 10px monospace';
  context.textAlign = 'center';
  context.fillText(prompt, canvas.width / 2, canvas.height - 31);
  context.textAlign = 'left';
}

function finishGame() {
  gameRunning = false;
  keys.clear();
  updateGame.lastFrame = 0;
  overlay.hidden = false;
  const survivedSeconds = Math.floor((performance.now() - startedAt) / 1000);
  const completedShift = customers.every((customer) => customer.state === 'done');
  recordArcadeShift(completedShift, player.tasksDone);
  const shiftOneUnlocksNext = currentShift === 1 && completedShift;
  gamePhase = shiftOneUnlocksNext ? 'shift2-ready' : 'finished';
  overlay.querySelector('h3').textContent = completedShift
    ? `Shift ${currentShift} complete — ${player.tasksDone}/${customers.length} customers served!`
    : `Shift ${currentShift} clocked — ${player.tasksDone}/${customers.length} customers served.`;
  document.querySelector('#start-game').innerHTML = shiftOneUnlocksNext
    ? 'Start Shift 2 <span aria-hidden="true">→</span>'
    : 'Ride the bus again <span aria-hidden="true">→</span>';
  messageLabel.textContent = shiftOneUnlocksNext
    ? 'SHIFT 2 UNLOCKED · THE FLOOR IS GETTING BUSIER.'
    : completedShift ? `ALL SHIFT ${currentShift} CUSTOMERS SERVED. GREAT WORK!` : 'SHIFT OVER. KEEP THE ARCADE MOVING.';
  if (activeRunId) {
    const runId = activeRunId;
    activeRunId = null;
    if (shiftOneUnlocksNext) document.querySelector('#start-game').disabled = true;
    void completeGameRun(runId, survivedSeconds).finally(() => {
      if (gamePhase === 'shift2-ready') document.querySelector('#start-game').disabled = false;
    });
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
      if (gamePhase !== 'shift2-ready') {
        overlay.querySelector('h3').textContent = result.levelsGained
          ? `Level up! You reached level ${result.user.level}.`
          : `Mission rewards: +${result.xpGained} XP and +${result.gemsGained} gems.`;
      }
    } else {
      messageLabel.textContent = gamePhase === 'shift2-ready'
        ? 'SHIFT 2 UNLOCKED · THE FLOOR IS GETTING BUSIER.'
        : 'Daily missions already complete. Try again tomorrow!';
    }
  } catch (error) {
    messageLabel.textContent = error.message;
  }
}

function stopGame() {
  gameRunning = false;
  gameMode = 'worker';
  customerGame = null;
  activeMachineName = '';
  gamePhase = 'closed';
  gameStarting = false;
  activeRunId = null;
  keys.clear();
  updateGame.lastFrame = 0;
  cancelAnimationFrame(animationFrame);
  document.querySelector('#start-game').innerHTML = 'Start game <span aria-hidden="true">→</span>';
}

renderGames();
