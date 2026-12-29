import './style.css';

const icon = (name, size = 20) => {
  const paths = {
    camera: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3z"/>',
    cameraOff: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3zM4 4l16 16"/>',
    mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="m19 14 1 2.5 2 1-2 1L19 21l-1-2.5-2-1 2-1 1-2.5z"/>',
    skin: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    temperature: '<path d="M14 14.76V5a3 3 0 0 0-6 0v9.76a5 5 0 1 0 6 0Z"/><path d="M11 11v6"/>',
    noise: '<path d="M2 12h3l3-7 4 14 3-10 2 6 2-3h3"/>',
    shuffle: '<path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2.5c2 0 3-.8 4.5-2.5l4-5c1.5-1.7 2.5-2.5 4.5-2.5H22M2 6h2.5c2 0 3 .8 4.5 2.5l1 1"/>',
    play: '<path d="m8 5 12 7-12 7z"/>',
    pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>',
    flowerA: '<circle cx="12" cy="6" r="3"/><circle cx="17.2" cy="9" r="3"/><circle cx="17.2" cy="15" r="3"/><circle cx="12" cy="18" r="3"/><circle cx="6.8" cy="15" r="3"/><circle cx="6.8" cy="9" r="3"/><circle cx="12" cy="12" r="2"/>',
    flowerB: '<path d="M12 11c-2-2-2-7 0-8 2 1 2 6 0 8Zm1 1c0-3 4-6 6-5 0 3-3 7-6 5Zm0 1c3-1 7 1 7 3-2 2-7 1-7-3Zm-1 1c2 2 1 7-1 8-2-2-1-7 1-8Zm-1-1c0 3-4 6-6 5 0-3 3-7 6-5Zm0-1c-3 1-7-1-7-3 2-2 7-1 7 3Z"/><circle cx="12" cy="12" r="1.7"/>',
    flowerC: '<path d="M12 3.5c2.4 0 3 3.3 1.8 5.2 2.4-1.6 5.4-1 5.4 1.4s-3 3-5.4 1.4c1.2 1.9.6 5.2-1.8 5.2s-3-3.3-1.8-5.2c-2.4 1.6-5.4 1-5.4-1.4s3-3 5.4-1.4C9 6.8 9.6 3.5 12 3.5Z"/><circle cx="12" cy="10.1" r="1.8"/>',
    flowerD: '<path d="M12 4c1.3 0 2.4 2.1 2 4.2 1.7-1.4 4.1-1.4 4.8-.2.7 1.2-.5 3.2-2.6 4 2.1.8 3.3 2.8 2.6 4-.7 1.2-3.1 1.2-4.8-.2.4 2.1-.7 4.2-2 4.2s-2.4-2.1-2-4.2c-1.7 1.4-4.1 1.4-4.8.2-.7-1.2.5-3.2 2.6-4-2.1-.8-3.3-2.8-2.6-4 .7-1.2 3.1-1.2 4.8.2C9.6 6.1 10.7 4 12 4Z"/><circle cx="12" cy="12" r="1.5"/>',
    phone: '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M11 18h2"/>',
    sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
    end: '<path d="M4 14c4-4 12-4 16 0l-2 4-4-1-1-3a8 8 0 0 0-2 0l-1 3-4 1z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pencil: '<path d="m4 20 4.5-1 10.8-10.8a2.1 2.1 0 0 0-3-3L5.5 16 4 20zM14.5 6.5l3 3"/>',
    eraser: '<path d="m7 21-4-4a2 2 0 0 1 0-3l9-9a2 2 0 0 1 3 0l6 6a2 2 0 0 1 0 3l-7 7H7zm0 0 6-6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
};
const deviceLanguage = (navigator.language || 'en').toLowerCase();
const deviceTextByLanguage = {
  en: { microphone: 'Microphone', camera: 'Camera', noDevices: 'No devices available', start: 'Start', starting: 'Starting…', selectMicrophone: 'Select microphone', selectCamera: 'Select camera', microphones: 'Available microphones', cameras: 'Available cameras', accessNote: 'FaceToEar needs access to your camera and microphone in order to be of any use.', grantAccess: 'Grant access', blockedAccess: 'Access is blocked. Open this site’s permissions in your browser settings and allow the camera and microphone.' },
  pt: { microphone: 'Microfone', camera: deviceLanguage.startsWith('pt-br') ? 'Câmera' : 'Câmara', noDevices: 'Nenhum dispositivo disponível', start: 'Iniciar', starting: 'A iniciar…', selectMicrophone: 'Selecionar microfone', selectCamera: 'Selecionar câmara', microphones: 'Microfones disponíveis', cameras: 'Câmaras disponíveis', accessNote: 'A FaceToEar precisa de acesso à câmara e ao microfone para ser útil.', grantAccess: 'Conceder acesso', blockedAccess: 'O acesso está bloqueado. Abre as permissões deste site nas definições do browser e permite a câmara e o microfone.' },
  es: { microphone: 'Micrófono', camera: 'Cámara', noDevices: 'No hay dispositivos disponibles', start: 'Iniciar', starting: 'Iniciando…', selectMicrophone: 'Seleccionar micrófono', selectCamera: 'Seleccionar cámara', microphones: 'Micrófonos disponibles', cameras: 'Cámaras disponibles', accessNote: 'FaceToEar necesita acceso a la cámara y al micrófono para ser útil.', grantAccess: 'Conceder acceso', blockedAccess: 'El acceso está bloqueado. Abre los permisos de este sitio en la configuración del navegador.' },
  fr: { microphone: 'Microphone', camera: 'Caméra', noDevices: 'Aucun appareil disponible', start: 'Démarrer', starting: 'Démarrage…', selectMicrophone: 'Choisir le microphone', selectCamera: 'Choisir la caméra', microphones: 'Microphones disponibles', cameras: 'Caméras disponibles', accessNote: 'FaceToEar a besoin d’accéder à la caméra et au microphone.', grantAccess: 'Autoriser', blockedAccess: 'L’accès est bloqué. Ouvrez les paramètres d’autorisation de ce site dans le navigateur.' },
  de: { microphone: 'Mikrofon', camera: 'Kamera', noDevices: 'Keine Geräte verfügbar', start: 'Starten', starting: 'Startet…', selectMicrophone: 'Mikrofon auswählen', selectCamera: 'Kamera auswählen', microphones: 'Verfügbare Mikrofone', cameras: 'Verfügbare Kameras', accessNote: 'FaceToEar benötigt Zugriff auf Kamera und Mikrofon.', grantAccess: 'Zugriff erlauben', blockedAccess: 'Der Zugriff ist blockiert. Öffne die Website-Berechtigungen in den Browsereinstellungen.' },
  it: { microphone: 'Microfono', camera: 'Fotocamera', noDevices: 'Nessun dispositivo disponibile', start: 'Avvia', starting: 'Avvio…', selectMicrophone: 'Seleziona microfono', selectCamera: 'Seleziona fotocamera', microphones: 'Microfoni disponibili', cameras: 'Fotocamere disponibili', accessNote: 'FaceToEar ha bisogno dell’accesso a fotocamera e microfono.', grantAccess: 'Concedi l’accesso', blockedAccess: 'L’accesso è bloccato. Apri le autorizzazioni del sito nelle impostazioni del browser.' },
};
const deviceText = deviceTextByLanguage[deviceLanguage.split('-')[0]] || deviceTextByLanguage.en;

// Safari versions prior to 15.4 do not expose crypto.randomUUID.
function secureRoomId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return [hex.slice(0,8), hex.slice(8,12), hex.slice(12,16), hex.slice(16,20), hex.slice(20)].join('-');
}
const requestedRoom = new URLSearchParams(location.search).get('room');
const isGuestInvite = new URLSearchParams(location.search).get('join') === '1';
const ownedRoom = sessionStorage.getItem('facetoear-host-room');
const state = { localStream: null, processedStream: null, remoteStream: null, remoteVideoStream: null, remoteCameraEnabled: false, remoteParticipantPresent: false, remoteAudioPlayers: [], remoteMusicPlaying: false, pc: null, ws: null, videoSender: null, voiceSender: null, room: requestedRoom, musicFile: null, musicUrl: null, audio: null, musicVersion: 0, musicTitle: '', musicFlowerIcon: '', micEnabled: true, camEnabled: true, mediaReady: false, deviceAccessGranted: false, devicePermissionBlocked: false, joined: false, callStarted: false, role: isGuestInvite && requestedRoom !== ownedRoom ? 'guest' : 'host' };
const configuredShareOrigin = import.meta.env.VITE_PUBLIC_SHARE_ORIGIN?.replace(/\/+$/, '');
const app = document.querySelector('#app');
document.addEventListener('pointerdown', resumeBlockedRemoteVoice, true);
document.addEventListener('keydown', resumeBlockedRemoteVoice, true);
const musicEqMarkup = () => `<div class="music-eq" aria-hidden="true">${[11, 18, 8, 24, 14, 28, 10, 20, 13, 30, 9, 17, 26, 12, 21, 8, 29, 15, 23, 10, 18, 27, 12, 22, 9, 25, 16, 30, 11, 19, 8, 24].map((height, index) => `<i style="--bar-height:${height}px;--bar-delay:${index * -57}ms"></i>`).join('')}</div>`;

function shell(content) {
  app.innerHTML = `<header class="topbar"><a class="brand" href="/" aria-label="Face to ear"><img class="brand-logo" src="/FaceToEar-Fraunces-tight-dark.svg" alt="Face to ear"></a></header>${content}`;
}

function inviteUrl() {
  const isLocalHost = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
  const origin = import.meta.env.DEV && isLocalHost && configuredShareOrigin ? configuredShareOrigin : location.origin;
  const url = new URL('/', origin);
  url.searchParams.set('room', state.room);
  url.searchParams.set('join', '1');
  url.searchParams.set('lang', deviceLanguage);
  url.searchParams.set('share', secureRoomId());
  return url.href;
}

let brandPositionFrame = 0;
let brandLayoutObserver;
function brandTargetTop(brand, video) {
  const videoTop = video?.getBoundingClientRect().top || 0;
  const browserChromeOffset = Math.min(40, window.innerHeight * .06);
  return Math.max(brand.offsetHeight / 2 + 12, videoTop / 2 - browserChromeOffset) + (window.innerWidth > 700 ? 15 : 0);
}
function positionBrandBeforeVideo() {
  if (document.body.classList.contains('brand-loading')) return;
  const brand = $('.brand');
  const video = $('.preview-wrap');
  if (!brand || !video) return;
  brand.style.top = `${brandTargetTop(brand, video)}px`;
}
function scheduleBrandPosition() {
  cancelAnimationFrame(brandPositionFrame);
  brandPositionFrame = requestAnimationFrame(positionBrandBeforeVideo);
}

function movePermissionBrandToCorner() {
  const lockup = $('.permission-brand-lockup');
  const preview = $('.preview-wrap');
  if (!lockup || !preview || lockup.classList.contains('call-brand-corner')) return;
  const rect = lockup.getBoundingClientRect();
  const previewRect = preview.getBoundingClientRect();
  preview.insertBefore(lockup, $('#preview-state'));
  lockup.style.position = 'absolute';
  lockup.style.left = `${rect.left - previewRect.left}px`;
  lockup.style.top = `${rect.top - previewRect.top}px`;
  lockup.style.width = `${rect.width}px`;
  document.body.classList.add('permission-brand-corner');
  requestAnimationFrame(() => {
    lockup.classList.add('call-brand-corner');
    lockup.style.left = '16px';
    lockup.style.top = '16px';
    lockup.style.width = '190px';
  });
}

function finishInitialLoading() {
  const loader = $('#brand-loader');
  if (!loader || loader.classList.contains('is-exiting')) return;
  requestAnimationFrame(() => {
    const brand = $('.topbar .brand');
    const video = $('.preview-wrap');
    const targetTop = brand ? brandTargetTop(brand, video) : window.innerHeight * .18;
    brand?.classList.add('brand-shifting');
    if (brand) brand.style.top = `${targetTop}px`;
    document.body.classList.remove('brand-loading');
    loader.classList.add('is-exiting');
    window.setTimeout(() => { loader.remove(); brand?.classList.remove('brand-shifting'); }, 900);
  });
}

function setupView() {
  document.body.classList.add('setup-mode', 'brand-loading', 'media-permission-required');
  const joining = state.role === 'guest';
  shell(`<main class="setup-wrap ${joining ? 'join-wrap' : ''}">
    <section class="setup-card"><div class="card-head"></div>
      <div class="camera-layout"><div class="preview-wrap"><video id="preview" autoplay playsinline muted></video><div class="preview-gradient"></div><div id="preview-state" class="preview-state"><div class="permission-brand-lockup"><img class="permission-mascot" src="/FaceToEar-Mascot-Transparent.png" alt="" aria-hidden="true"><img class="permission-wordmark" src="/FaceToEar-Fraunces-tight-dark.svg" alt="Face to ear"></div><span class="permission-tagline">Effortless one-on-one online videocalls<br>Perfect for Online Consultations.</span><div class="media-device-selectors"><div class="media-device-picker" data-device-kind="audio"><button id="media-microphone" class="media-device-trigger" type="button" disabled aria-label="${deviceText.selectMicrophone}" aria-haspopup="listbox" aria-expanded="false" data-value=""><span class="media-device-leading">${icon('mic', 23)}<span class="media-device-label">${deviceText.microphone}</span></span><span class="media-device-chevron" aria-hidden="true"></span></button><div class="media-device-menu" role="listbox" aria-label="${deviceText.microphones}" hidden></div></div><div class="media-device-picker" data-device-kind="video"><button id="media-camera" class="media-device-trigger" type="button" disabled aria-label="${deviceText.selectCamera}" aria-haspopup="listbox" aria-expanded="false" data-value=""><span class="media-device-leading">${icon('camera', 23)}<span class="media-device-label">${deviceText.camera}</span></span><span class="media-device-chevron" aria-hidden="true"></span></button><div class="media-device-menu" role="listbox" aria-label="${deviceText.cameras}" hidden></div></div></div><button class="text-action media-enable-button" id="enable-media" type="button" disabled>${deviceText.start}</button><p class="permission-access-note" id="permission-access-note"><span>${deviceText.accessNote}</span> <a href="#" id="grant-media-access">${deviceText.grantAccess}</a></p><span class="media-prompt-error" id="media-prompt-error" aria-live="polite"></span></div><div class="preview-top"></div><div class="preview-bottom"><span class="preview-name">A tua pré-visualização</span><div class="preview-controls"><button id="mic-toggle" class="round-control" title="Microfone">${icon('mic', 17)}</button><button id="cam-toggle" class="round-control" title="Câmara">${icon('camera', 17)}</button></div></div></div></div>
    </section>
  </main>`);
  app.insertAdjacentHTML('beforeend', '<div class="brand-loader" id="brand-loader" aria-hidden="true"><div class="brand-loader-shade"></div></div>');
  app.insertAdjacentHTML('beforeend', '<small class="permission-copyright">© facetoear. All Rights Reserved.</small>');
  // The welcome animation must never hide permission controls indefinitely.
  window.setTimeout(finishInitialLoading, 1500);
  scheduleBrandPosition();
  window.addEventListener('resize', scheduleBrandPosition, { passive: true });
  window.addEventListener('scroll', scheduleBrandPosition, { passive: true });
  if (window.ResizeObserver) {
    brandLayoutObserver = new ResizeObserver(scheduleBrandPosition);
    brandLayoutObserver.observe($('.preview-wrap'));
    brandLayoutObserver.observe($('.setup-card'));
  }
  document.fonts?.ready.then(scheduleBrandPosition);
  bindSetup();
  state.camEnabled = true; state.micEnabled = true;
  checkMediaDevicePermissions();
  populateMediaDeviceSelectors();
  if (state.role !== 'guest') createInviteLink();
  // Start signaling independently so the other participant can join while media is selected.
  startCall();
}

const $ = s => document.querySelector(s);
async function initMedia(deviceSelection = {}) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('A câmara e o microfone não estão disponíveis neste contexto.');
  state.localStream?.getTracks().forEach(t => t.stop());
  const wantMic = state.micEnabled;
  const wantCamera = state.camEnabled;
  const audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, ...(deviceSelection.audioDeviceId ? { deviceId: { exact: deviceSelection.audioDeviceId } } : {}) };
  const video = deviceSelection.videoDeviceId === 'none' ? false : { ...(deviceSelection.videoDeviceId ? { deviceId: { exact: deviceSelection.videoDeviceId } } : { facingMode: 'user' }), width: { ideal: 1280 }, height: { ideal: 720 } };
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio, video });
  } catch (combinedError) {
    const tracks = [];
    try { tracks.push(...(await navigator.mediaDevices.getUserMedia({ audio, video: false })).getAudioTracks()); } catch {}
    if (video) try { tracks.push(...(await navigator.mediaDevices.getUserMedia({ audio: false, video })).getVideoTracks()); } catch {}
    if (!tracks.length) throw combinedError;
    stream = new MediaStream(tracks);
  }
  const audioTrack = stream.getAudioTracks()[0];
  const videoTrack = stream.getVideoTracks()[0];
  if ($('#media-prompt-error')) $('#media-prompt-error').textContent = '';
  state.mediaReady = Boolean(audioTrack && videoTrack);
  if (state.mediaReady) movePermissionBrandToCorner();
  document.body.classList.toggle('media-permission-required', !state.mediaReady);
  state.micEnabled = Boolean(audioTrack) && wantMic;
  state.camEnabled = Boolean(videoTrack) && wantCamera;
  audioTrack && (audioTrack.enabled = state.micEnabled);
  videoTrack && (videoTrack.enabled = state.camEnabled);
  state.localStream = stream;
  state.denoisePrevious = null;
  const preview = $('#preview');
  if (preview) {
    preview.srcObject = state.previewStream || stream;
    preview.play().catch(() => {});
    const previewState = $('#preview-state');
    previewState?.classList.toggle('gone', state.mediaReady);
    if (!state.mediaReady && previewState) {
      const status = previewState.querySelector('.media-prompt-copy');
      if (status) status.textContent = 'Escolhe Microfone e câmara.';
    }
  }
  syncCallInviteVisibility();
  $('#start-call') && ($('#start-call').disabled = state.role !== 'guest' && !state.room);
  syncMediaButtons();
  if (audioTrack) setupMicMeter(stream);
  // The patient has no camera adjustment controls in the call; send the native camera
  // rather than relying on canvas capture (which can stall on mobile browsers).
  if (videoTrack && state.role !== 'guest' && !state.processor) {
    try { setupProcessor(); }
    catch (error) {
      console.warn('A utilizar a imagem original da câmara.', error);
      state.previewStream = null;
    }
  }
  if ($('#preview') && state.previewStream) $('#preview').srcObject = state.previewStream;
  await syncLocalTracksToPeer();
}
async function syncLocalTracksToPeer() {
  if (!state.pc) return;
  const hasVideo = Boolean(state.localStream?.getVideoTracks().length);
  const videoTrack = hasVideo ? state.previewStream?.getVideoTracks()[0] || state.localStream.getVideoTracks()[0] : null;
  const audioTrack = state.localStream?.getAudioTracks()[0] || null;
  if (videoTrack) videoTrack.enabled = state.camEnabled;
  if (audioTrack) audioTrack.enabled = state.micEnabled;
  state.processedStream = videoTrack ? (state.previewStream || state.localStream) : null;
  await Promise.all([
    state.videoSender?.replaceTrack(videoTrack),
    state.voiceSender?.replaceTrack(audioTrack),
  ]);
  sendAnnotation({ type: 'camera-state', enabled: state.camEnabled });
  const selfVideo = $('#self-video');
  if (selfVideo) {
    selfVideo.srcObject = videoTrack ? (state.previewStream || state.localStream) : null;
    if (videoTrack) selfVideo.play().catch(() => {});
  }
  syncSelfPreviewTile();
}
function setupMicMeter(stream) {
  try {
    state.meterSource?.disconnect();
    state.meterContext ||= new AudioContext();
    state.meterAnalyser ||= state.meterContext.createAnalyser();
    state.meterAnalyser.fftSize = 512;
    state.meterAnalyser.smoothingTimeConstant = 0.42;
    state.meterSource = state.meterContext.createMediaStreamSource(new MediaStream(stream.getAudioTracks()));
    state.meterSource.connect(state.meterAnalyser);
    state.meterContext.resume().catch(() => {});
    if (state.meterFrame) return;
    const samples = new Uint8Array(state.meterAnalyser.fftSize);
    const tick = () => {
      state.meterAnalyser?.getByteTimeDomainData(samples);
      let sum = 0;
      for (let i = 0; i < samples.length; i++) { const n = (samples[i] - 128) / 128; sum += n * n; }
      const rms = Math.sqrt(sum / samples.length);
      const level = state.micEnabled ? Math.max(0, Math.min(1, (rms - 0.004) * 9.5)) : 0;
      const size = 1 + level * 0.2;
      const halo = 7 + level * 25;
      for (const button of [$('#mic-toggle'), $('#call-mic')]) {
        if (!button) continue;
        button.classList.toggle('mic-speaking', level > 0.06);
        button.style.setProperty('--mic-level', level.toFixed(2));
        button.style.transform = `scale(${size.toFixed(3)})`;
        button.style.boxShadow = level > 0.06 ? `0 0 ${halo.toFixed(1)}px rgba(198, 164, 235, ${(0.3 + level * 0.55).toFixed(2)}), 0 0 0 ${(2 + level * 7).toFixed(1)}px rgba(198, 164, 235, ${(0.12 + level * 0.25).toFixed(2)})` : '';
      }
      state.meterFrame = requestAnimationFrame(tick);
    };
    state.meterFrame = requestAnimationFrame(tick);
  } catch (error) { console.warn('O indicador de nível do microfone não ficou disponível.', error); }
}
function showMediaError(error) {
  state.mediaReady = false;
  document.body.classList.add('media-permission-required');
  const e = $('#preview-state');
  if (e) {
    e.classList.remove('gone');
    const status = e.querySelector('.media-prompt-copy');
    if (status) status.textContent = 'Escolhe Microfone e câmara.';
    const errorText = $('#media-prompt-error');
    if (errorText) errorText.textContent = !window.isSecureContext
      ? 'O acesso aos dispositivos requer HTTPS.'
      : error?.name === 'NotFoundError' || error?.name === 'OverconstrainedError'
      ? 'Esse dispositivo não está disponível. Escolhe outro e tenta novamente.'
      : 'Não foi possível iniciar. Confirma a permissão do microfone e tenta novamente.';
  }
  syncCallInviteVisibility();
  finishInitialLoading();
}
function syncCallInviteVisibility() {
  const overlay = $('#call-invite-overlay');
  if (!overlay) return;
  overlay.classList.toggle('hidden', !$('#preview-state')?.classList.contains('gone'));
}
// Lightweight automatic enhancement on the host's device. No frames leave the browser except
// through the established call. Skin-tone weighting is gentle and does not identify faces.
function imageEnhancementSettings(pixels) {
  let total = 0, count = 0;
  for (let i = 0; i < pixels.length; i += 16) {
    const y = .2126 * pixels[i] + .7152 * pixels[i + 1] + .0722 * pixels[i + 2];
    total += y; count++;
  }
  const luminance = total / Math.max(1, count);
  const darkness = Math.max(0, Math.min(1, (112 - luminance) / 88));
  return { gain: 1.04 + .36 * darkness, darkness };
}
function skinToneWeight(r, g, b) {
  const cb = 128 - .169 * r - .331 * g + .5 * b;
  const cr = 128 + .5 * r - .419 * g - .081 * b;
  return Math.max(0, 1 - Math.abs(cb - 108) / 36) * Math.max(0, 1 - Math.abs(cr - 150) / 40);
}
function enhanceSoftFrame(pixels, previous, darkness) {
  const noise = .24 + .38 * darkness;
  const mix = noise * .58, threshold = 5 + noise * 22;
  const baseBlend = .08 + .12 * darkness;
  const skinBlend = .22 + .10 * darkness;
  const hasPrevious = previous?.length === pixels.length;
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
    if (hasPrevious && (Math.abs(r - previous[i]) + Math.abs(g - previous[i + 1]) + Math.abs(b - previous[i + 2])) / 3 < threshold) {
      pixels[i] = r * (1 - mix) + previous[i] * mix;
      pixels[i + 1] = g * (1 - mix) + previous[i + 1] * mix;
      pixels[i + 2] = b * (1 - mix) + previous[i + 2] * mix;
    }
    const skin = skinToneWeight(r, g, b);
    pixels[i + 3] = Math.round(255 * Math.min(.50, baseBlend + skinBlend * skin));
  }
}
function setupProcessor() {
  state.processor = true;
  const canvas = document.createElement('canvas'); canvas.width = 960; canvas.height = 540; state.canvas = canvas;
  const ctx = canvas.getContext('2d', { alpha: false });
  const soft = document.createElement('canvas'); soft.width = 480; soft.height = 270;
  const sctx = soft.getContext('2d', { willReadFrequently: true });
  const meter = document.createElement('canvas'); meter.width = 64; meter.height = 36;
  const mctx = meter.getContext('2d', { willReadFrequently: true });
  if (!ctx || !sctx || !mctx || !canvas.captureStream) throw new Error('Processamento local indisponível');
  state.previewStream = canvas.captureStream(24);
  const video = document.createElement('video'); video.muted = true; video.playsInline = true; state.sourceVideo = video;
  let exposure = 1.04, darkness = 0, frameNumber = 0, lastFrame = 0;
  const fitCanvasesToVideo = () => {
    const sourceWidth = video.videoWidth || state.localStream?.getVideoTracks()[0]?.getSettings?.().width || 0;
    const sourceHeight = video.videoHeight || state.localStream?.getVideoTracks()[0]?.getSettings?.().height || 0;
    if (!sourceWidth || !sourceHeight) return false;
    const scale = Math.min(1, 960 / Math.max(sourceWidth, sourceHeight));
    const even = value => Math.max(2, Math.round(value / 2) * 2);
    const width = even(sourceWidth * scale), height = even(sourceHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width; canvas.height = height;
      soft.width = even(width / 2); soft.height = even(height / 2);
      meter.height = Math.max(24, Math.min(160, Math.round(meter.width * height / width)));
      state.denoisePrevious = null;
    }
    return true;
  };
  const draw = (now = 0) => {
    try {
      if (state.localStream && video.srcObject !== state.localStream) {
        video.srcObject = state.localStream; video.play().catch(() => {});
        state.denoisePrevious = null; frameNumber = 0; lastFrame = 0;
      }
      if (video.readyState >= 2 && (!lastFrame || now - lastFrame >= 1000 / 26)) {
        lastFrame = now;
        if (!fitCanvasesToVideo()) { state.raf = requestAnimationFrame(draw); return; }
        if (frameNumber++ % 6 === 0) {
          mctx.drawImage(video, 0, 0, meter.width, meter.height);
          const target = imageEnhancementSettings(mctx.getImageData(0, 0, meter.width, meter.height).data);
          exposure += (target.gain - exposure) * .28;
          darkness += (target.darkness - darkness) * .28;
        }
        const grade = `brightness(${exposure.toFixed(3)}) contrast(${(1.025 - darkness * .02).toFixed(3)}) saturate(1.025)`;
        ctx.filter = grade; ctx.drawImage(video, 0, 0, canvas.width, canvas.height); ctx.filter = 'none';
        sctx.clearRect(0, 0, soft.width, soft.height);
        sctx.filter = `blur(${(.6 + darkness * 1.25).toFixed(2)}px) ${grade}`;
        sctx.drawImage(video, 0, 0, soft.width, soft.height); sctx.filter = 'none';
        const frame = sctx.getImageData(0, 0, soft.width, soft.height);
        if (!state.denoisePrevious || state.denoisePrevious.length !== frame.data.length) {
          state.denoisePrevious = new Uint8ClampedArray(frame.data.length);
        }
        enhanceSoftFrame(frame.data, state.denoisePrevious, darkness);
        state.denoisePrevious.set(frame.data);
        sctx.putImageData(frame, 0, 0);
        ctx.drawImage(soft, 0, 0, canvas.width, canvas.height);
      }
    } catch (error) {
      // If the device cannot process video reliably, retain the native camera.
      console.warn('A utilizar a imagem original da câmara.', error);
      const old = state.previewStream;
      state.previewStream = null; state.processedStream = null;
      const preview = $('#preview');
      if (preview && state.localStream) { preview.srcObject = state.localStream; preview.play().catch(() => {}); }
      syncLocalTracksToPeer().catch(() => {}).finally(() => old?.getTracks().forEach(track => track.stop()));
      return;
    }
    state.raf = requestAnimationFrame(draw);
  };
  draw();
}
function syncMediaButtons() {
  $('#mic-toggle')?.classList.toggle('off', !state.micEnabled);
  $('#cam-toggle')?.classList.toggle('off', !state.camEnabled);
  $('#call-cam')?.classList.toggle('muted', !state.camEnabled);
  $('.preview-wrap')?.classList.toggle('camera-off', !state.camEnabled);
  syncSelfPreviewTile();
}
function syncSelfPreviewTile() {
  const tile = $('#self-tile'), video = $('#self-video');
  if (!tile || !video) return;
  if (video.dataset.tileEventsBound !== 'true') {
    video.dataset.tileEventsBound = 'true';
    for (const eventName of ['loadeddata', 'playing', 'emptied', 'error']) video.addEventListener(eventName, () => syncSelfPreviewTile());
  }
  const track = state.localStream?.getVideoTracks().find(item => item.readyState !== 'ended');
  const hasVideoTrack = Boolean(track && state.camEnabled);
  const shouldShow = state.mediaReady && state.remoteParticipantPresent && (state.role === 'guest' || hasVideoTrack);
  const wasHidden = tile.classList.contains('hidden');
  tile.classList.toggle('hidden', !shouldShow);
  if (!shouldShow) return;
  if (wasHidden) {
    tile.classList.add('self-tile-animating');
    requestAnimationFrame(() => requestAnimationFrame(() => tile.classList.remove('self-tile-animating')));
  }
  const stream = hasVideoTrack ? (state.previewStream?.getVideoTracks().length ? state.previewStream : state.localStream) : null;
  if (video.srcObject !== stream) video.srcObject = stream;
  const hasCameraImage = Boolean(stream && video.readyState >= 2 && video.videoWidth > 0);
  tile.classList.toggle('camera-placeholder', !hasCameraImage);
  if (stream) video.play().catch(() => {});
}
function syncRemotePortraitLayout() {
  const video = $('#remote-video');
  const parent = video?.parentElement;
  if (!video || !parent) return;
  if (video.dataset.layoutEventsBound !== 'true') {
    video.dataset.layoutEventsBound = 'true';
    video.addEventListener('resize', syncRemotePortraitLayout);
    window.addEventListener('resize', syncRemotePortraitLayout);
  }
  const portraitDesktop = state.role === 'host' && window.matchMedia('(min-width: 701px)').matches && video.videoWidth > 0 && video.videoHeight / video.videoWidth >= 1.45;
  parent.classList.toggle('remote-portrait-layout', portraitDesktop);
  let backdrop = parent.querySelector(':scope > .remote-video-backdrop');
  if (!portraitDesktop) {
    backdrop?.remove();
    return;
  }
  if (!backdrop) {
    backdrop = document.createElement('video');
    backdrop.className = 'remote-video-backdrop';
    backdrop.autoplay = true;
    backdrop.muted = true;
    backdrop.playsInline = true;
    parent.insertBefore(backdrop, video);
  }
  if (backdrop.srcObject !== video.srcObject) backdrop.srcObject = video.srcObject;
  backdrop.play().catch(() => {});
}

function showRemoteParticipantVideo() {
  if (!state.remoteCameraEnabled || !state.remoteVideoStream) return;
  const video = $('#remote-video');
  if (!video) return;
  state.remoteParticipantPresent = true;
  $('.preview-wrap')?.classList.remove('remote-camera-off');
  $('.call-stage')?.classList.remove('remote-camera-off');
  // Voice is played by its own audio element; muted video can autoplay on mobile.
  video.muted = true;
  if (video.srcObject !== state.remoteVideoStream) video.srcObject = state.remoteVideoStream;
  video.classList.add('connected');
  syncRemotePortraitLayout();
  video.play().catch(() => {});
  $('#preview')?.classList.add('local-preview-hidden');
  if (state.mediaReady) $('#preview-state')?.classList.add('gone');
  syncSelfPreviewTile();
  $('#call-invite-overlay')?.remove();
}
function showRemoteParticipantStage() {
  if (!state.remoteParticipantPresent || (state.remoteCameraEnabled && state.remoteVideoStream)) return;
  $('.preview-wrap')?.classList.add('remote-camera-off');
  $('.call-stage')?.classList.add('remote-camera-off');
  ensureRemoteCameraOffOverlay();
  $('#preview')?.classList.add('local-preview-hidden');
  if (state.mediaReady) $('#preview-state')?.classList.add('gone');
  syncSelfPreviewTile();
  $('#call-invite-overlay')?.remove();
}
function ensureRemoteCameraOffOverlay() {
  const container = $('#remote-video')?.parentElement;
  if (!container || container.querySelector(':scope > .remote-camera-off-overlay')) return;
  const overlay = document.createElement('div');
  overlay.className = 'remote-camera-off-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  const mascot = document.createElement('img');
  mascot.src = '/FaceToEar-Secret-Agent.png';
  mascot.alt = '';
  overlay.append(mascot);
  container.append(overlay);
}
function syncRemoteParticipantStage() {
  if (state.remoteCameraEnabled && state.remoteVideoStream) showRemoteParticipantVideo();
  else showRemoteParticipantStage();
}
function setRemoteMusicIndicator(playing) {
  state.remoteMusicPlaying = Boolean(playing);
  const panel = $('#music-volume-wrap');
  panel?.classList.toggle('hidden', !state.remoteMusic && !state.remoteMusicPlaying);
  panel?.classList.toggle('is-playing', state.remoteMusicPlaying);
  if (state.remoteMusicPlaying) tryPlayRemoteMusic();
}
function tryPlayRemoteMusic() {
  const player = state.remoteMusic;
  if (!player || !state.remoteMusicPlaying || !player.paused) return;
  player.play().then(() => { delete player.dataset.autoplayBlocked; }).catch(() => { player.dataset.autoplayBlocked = 'true'; });
}
function sendMusicState(playing = Boolean(state.audio && !state.audio.paused)) {
  if (state.role !== 'host') return;
  const payload = { type: 'music-state', playing: Boolean(playing), title: state.musicTitle || 'Som de fundo', flower: state.musicFlowerIcon };
  sendAnnotation(payload);
  if (state.ws?.readyState === WebSocket.OPEN) state.ws.send(JSON.stringify(payload));
}
function applyMusicState(payload) {
  if (payload.title) {
    const musicName = $('#call-music-name');
    if (musicName) musicName.textContent = payload.title;
  }
  const musicIcon = $('#remote-music-icon');
  if (musicIcon) musicIcon.innerHTML = icon(payload.flower || 'music', 18);
  setMusicEq(Boolean(payload.playing));
  if (state.role === 'guest') setRemoteMusicIndicator(Boolean(payload.playing));
}
function resumeBlockedRemoteVoice() {
  for (const player of state.remoteAudioPlayers) {
    if (player === state.remoteMusic) {
      if (!state.remoteMusicPlaying || !player.paused) continue;
    } else if (player.dataset.autoplayBlocked !== 'true') continue;
    player.play().then(() => { delete player.dataset.autoplayBlocked; }).catch(() => {});
  }
}
function setCameraEnabled(enabled) {
  state.camEnabled = enabled;
  state.localStream?.getVideoTracks().forEach(track => { track.enabled = enabled; });
  state.processedStream?.getVideoTracks().forEach(track => { track.enabled = enabled; });
  syncMediaButtons();
  sendAnnotation({ type: 'camera-state', enabled });
}
function createInviteLink() {
  state.room ||= secureRoomId();
  sessionStorage.setItem('facetoear-host-room', state.room);
  const url = new URL(location.href); url.searchParams.set('room', state.room); url.searchParams.delete('join'); history.replaceState({}, '', url);
  if ($('#start-call')) $('#start-call').disabled = !state.localStream;
}
function syncInviteAvailability() {
  const canShare = state.role === 'host' && state.joined;
  ['#make-link', '#call-invite', '#call-copy', '#call-share'].forEach(selector => {
    const button = $(selector);
    if (button) button.disabled = !canShare;
  });
}
function generateAmbientMusic(autoPlay = false) {
  stopMusicPreview();
  const moods = [
    { title: 'Crystal Keys', style: 'piano', nature: false, beat: 4, pace: 4.8, chords: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]] },
    { title: 'Velvet Strings', style: 'strings', nature: false, beat: 5, pace: 8, chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 18]] },
    { title: 'Rain on Cedar', style: 'rain', nature: true, beat: 4, pace: 8.5, chords: [[0, 4, 7], [5, 9, 12], [9, 12, 16], [0, 4, 7]] },
    { title: 'Moonlit Koto', style: 'koto', nature: false, beat: 6, pace: 2.7, chords: [[0, 2, 7], [5, 7, 12], [7, 9, 14], [0, 2, 7]] },
    { title: 'Temple Garden', style: 'koto', nature: true, beat: 5, pace: 4.1, chords: [[0, 2, 7], [7, 9, 14], [5, 7, 12], [0, 2, 7]] },
    { title: 'Lotus Bansuri', style: 'bansuri', nature: false, beat: 4, pace: 7.4, chords: [[0, 3, 7], [5, 8, 12], [7, 10, 14], [0, 3, 7]] },
    { title: 'Dawn Tabla', style: 'tabla', nature: true, beat: 6, pace: 3.4, chords: [[0, 3, 7], [7, 10, 14], [5, 8, 12], [0, 3, 7]] },
    { title: 'Earth Resonance', style: 'didgeridoo', nature: false, beat: 3, pace: 9, chords: [[0, 7, 12], [5, 12, 17], [7, 14, 19], [0, 7, 12]] },
    { title: 'Mountain Om', style: 'om', nature: true, beat: 4, pace: 11, chords: [[0, 5, 7], [7, 12, 14], [5, 10, 12], [0, 5, 7]] },
  ];
  const choices = moods.filter(mood => mood.title !== state.musicTitle);
  const mood = choices[Math.floor(Math.random() * choices.length)];
  state.musicTitle = mood.title;
  const flowers = ['flowerA', 'flowerB', 'flowerC', 'flowerD'].filter(name => name !== state.musicFlowerIcon);
  state.musicFlowerIcon = flowers[Math.floor(Math.random() * flowers.length)];
  const sampleRate = 22050;
  const duration = 72;
  const count = sampleRate * duration;
  const buffer = new ArrayBuffer(44 + count * 4);
  const view = new DataView(buffer);
  const write = (offset, text) => { for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i)); };
  write(0, 'RIFF'); view.setUint32(4, 36 + count * 4, true); write(8, 'WAVE');
  write(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 2, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 4, true); view.setUint16(32, 4, true); view.setUint16(34, 16, true);
  write(36, 'data'); view.setUint32(40, count * 4, true);
  const rootsMidi = ['didgeridoo', 'om'].includes(mood.style) ? [38, 40, 43, 45, 47] : [43, 45, 47, 48, 50, 52, 53];
  const root = 432 * Math.pow(2, (rootsMidi[Math.floor(Math.random() * rootsMidi.length)] - 69) / 12);
  const chords = [...mood.chords, mood.chords[0]];
  const scale = mood.style === 'koto' ? [12, 14, 17, 19, 21, 24, 26, 29] : ['bansuri', 'tabla'].includes(mood.style) ? [12, 15, 17, 19, 22, 24, 27] : [12, 14, 16, 19, 21, 24];
  const pianoNotes = Array.from({ length: 32 }, () => scale[Math.floor(Math.random() * scale.length)]);
  const noteInterval = mood.pace;
  let windNoise = 0, waterNoise = 0, tablaNoise = 0;
  const chordPad = (semitones, t) => {
    let value = 0;
    for (const semitone of semitones) {
      const frequency = root * Math.pow(2, semitone / 12);
      const drift = .11 * Math.sin(2 * Math.PI * t / 24 + semitone * .2);
      const body = mood.style === 'strings' ? .028 : mood.style === 'piano' || mood.style === 'rain' ? .008 : mood.style === 'koto' ? .004 : mood.style === 'bansuri' ? .007 : mood.style === 'tabla' ? .019 : mood.style === 'didgeridoo' ? .002 : .015;
      value += body * Math.sin(2 * Math.PI * frequency * t + drift);
      if (mood.style === 'strings') value += .012 * Math.sin(2 * Math.PI * frequency * 1.004 * t + drift + .25);
      if (['piano', 'rain', 'strings'].includes(mood.style)) value += .004 * Math.sin(2 * Math.PI * frequency * 2 * t + drift);
    }
    return value;
  };
  for (let i = 0; i < count; i++) {
    const t = i / sampleRate;
    const blockDuration = duration / (chords.length - 1);
    const block = Math.min(chords.length - 1, Math.floor(t / blockDuration));
    const blockProgress = t - block * blockDuration;
    const crossfade = Math.max(0, Math.min(1, (blockProgress - (blockDuration - 1.8)) / 1.8));
    const blend = crossfade * crossfade * (3 - 2 * crossfade);
    const padNow = chordPad(chords[block], t);
    const padNext = blend > 0 ? chordPad(chords[(block + 1) % chords.length], t) : padNow;
    const pad = (padNow * (1 - blend) + padNext * blend) * (.78 + .14 * Math.sin(2 * Math.PI * t / 36) + .08 * Math.sin(2 * Math.PI * t / 24 + .4));
    const bassSemitone = chords[block][0];
    const bassNextSemitone = chords[Math.min(block + 1, chords.length - 1)][0];
    const bassFrequency = root * Math.pow(2, bassSemitone / 12) / 2;
    const bassNextFrequency = root * Math.pow(2, bassNextSemitone / 12) / 2;
    const bassGain = ['piano', 'rain', 'strings'].includes(mood.style) ? .014 : mood.style === 'tabla' ? .02 : .003;
    const bassNow = bassGain * Math.sin(2 * Math.PI * bassFrequency * t) + bassGain * .3 * Math.sin(2 * Math.PI * bassFrequency * 2 * t);
    const bassNext = bassGain * Math.sin(2 * Math.PI * bassNextFrequency * t) + bassGain * .3 * Math.sin(2 * Math.PI * bassNextFrequency * 2 * t);
    const bass = ['didgeridoo', 'om'].includes(mood.style) ? 0 : (bassNow * (1 - blend) + bassNext * blend) * (.88 + .12 * Math.sin(2 * Math.PI * t / 30));
    const noteIndex = Math.floor(t / noteInterval);
    let piano = 0;
    if (['piano', 'rain', 'koto'].includes(mood.style)) {
      const noteStart = noteIndex * noteInterval;
      const elapsed = t - noteStart;
      const frequency = root * Math.pow(2, pianoNotes[noteIndex % pianoNotes.length] / 12);
      const decay = mood.style === 'koto' ? 2.5 : mood.style === 'rain' ? 1.25 : 1.55;
      const envelope = (1 - Math.exp(-elapsed * 34)) * Math.exp(-elapsed * decay);
      const gain = mood.style === 'koto' ? .085 : mood.style === 'rain' ? .028 : .068;
      piano = envelope * (gain * Math.sin(2 * Math.PI * frequency * t) + gain * .46 * Math.sin(2 * Math.PI * frequency * 2 * t + .14) + gain * .19 * Math.sin(2 * Math.PI * frequency * 3 * t + .31));
    }
    let accent = 0;
    if (mood.style === 'koto') {
      const bellCycle = t % 12;
      const bellElapsed = bellCycle - 1.5 - (t % 36 < 18 ? 0 : 4);
      if (bellElapsed > 0) {
        const bellFreq = root * Math.pow(2, [19, 24, 26][Math.floor(t / 12) % 3] / 12);
        const bellEnv = Math.exp(-bellElapsed * .62);
        accent += bellEnv * (.016 * Math.sin(2 * Math.PI * bellFreq * bellElapsed) + .007 * Math.sin(2 * Math.PI * bellFreq * 2.76 * bellElapsed));
      }
    } else if (mood.style === 'bansuri') {
      const fluteCycle = t % 10;
      const fluteElapsed = fluteCycle - 1 - (t % 30 < 15 ? 0 : 3);
      if (fluteElapsed > 0) {
        const fluteFreq = root * Math.pow(2, scale[Math.floor(t / 10) % scale.length] / 12);
        const breath = Math.min(1, fluteElapsed * 1.3) * Math.min(1, (10 - fluteCycle) * .48);
        const vibrato = .008 * Math.sin(2 * Math.PI * 4.6 * t);
        accent += breath * (.039 * Math.sin(2 * Math.PI * fluteFreq * t + vibrato) + .006 * Math.sin(2 * Math.PI * fluteFreq * 2 * t));
      }
    } else if (mood.style === 'tabla') {
      const fluteCycle = t % 13;
      if (fluteCycle > 2 && fluteCycle < 7.5) {
        const fluteFreq = root * Math.pow(2, scale[Math.floor(t / 13) % scale.length] / 12);
        const breath = Math.min(1, (fluteCycle - 2) * 1.2) * Math.min(1, (7.5 - fluteCycle) * .45);
        accent += breath * .026 * Math.sin(2 * Math.PI * fluteFreq * t + .006 * Math.sin(2 * Math.PI * 5 * t));
      }
      const tablaPhase = t % 1.22;
      if (tablaPhase < .14) {
        tablaNoise = tablaNoise * .35 + (Math.random() * 2 - 1) * .65;
        const strokeEnv = Math.exp(-tablaPhase * 19);
        const tablaFreq = tablaPhase < .055 ? 118 : 206;
        accent += strokeEnv * (.008 * tablaNoise + .019 * Math.sin(2 * Math.PI * tablaFreq * t));
      } else tablaNoise *= .92;
    } else if (mood.style === 'didgeridoo') {
      const low = root / 4;
      const pulse = .58 + .42 * (Math.sin(2 * Math.PI * .18 * t) * .5 + .5);
      const throat = .5 + .5 * Math.sin(2 * Math.PI * .31 * t);
      accent += pulse * (.046 * Math.sin(2 * Math.PI * low * t) + (.01 + throat * .018) * Math.sin(2 * Math.PI * low * 2.01 * t) + .009 * Math.sin(2 * Math.PI * low * 3.97 * t));
    } else if (mood.style === 'om') {
      const cycle = t % 20;
      const syllable = cycle / 20;
      const ah = Math.exp(-Math.pow((syllable - .22) / .18, 2));
      const oh = Math.exp(-Math.pow((syllable - .58) / .2, 2));
      const mm = Math.exp(-Math.pow((syllable - .86) / .12, 2));
      const vowel = Math.max(ah, oh, mm);
      const voiceBase = root / 2;
      const formants = (.018 * Math.sin(2 * Math.PI * voiceBase * t) + .012 * Math.sin(2 * Math.PI * voiceBase * 2 * t) + .008 * Math.sin(2 * Math.PI * voiceBase * 3 * t) + (ah * .004 + oh * .008 + mm * .002) * Math.sin(2 * Math.PI * voiceBase * 5 * t));
      accent += vowel * formants;
    }
    let nature = 0;
    if (mood.nature) {
      const random = Math.random() * 2 - 1;
      windNoise = windNoise * .997 + random * .003;
      waterNoise = waterNoise * .94 + random * .06;
      nature = windNoise * .014 + (waterNoise - windNoise) * .004;
    }
    const sample = pad + piano + bass + accent + nature;
    const fade = Math.min(1, t / 4, (duration - t) / 4);
    const left = Math.max(-1, Math.min(1, sample + .0035 * fade * Math.sin(2 * Math.PI * 216 * t)));
    const right = Math.max(-1, Math.min(1, sample + .0035 * fade * Math.sin(2 * Math.PI * (216 + mood.beat) * t)));
    view.setInt16(44 + i * 4, left * 32767, true);
    view.setInt16(46 + i * 4, right * 32767, true);
  }
  state.musicVersion++;
  const fileTitle = state.musicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  state.musicFile = new File([buffer], `facetoear-${fileTitle}.wav`, { type: 'audio/wav' });
  if ($('#music-label')) $('#music-label').textContent = state.musicTitle;
  if ($('#call-music-name')) $('#call-music-name').textContent = state.musicTitle;
  const flower = $('#music-box .music-icon'); if (flower) flower.innerHTML = icon(state.musicFlowerIcon, 20);
  if (state.callStarted && state.audio) setCallMusicSource(state.musicFile, autoPlay);
}
function stopMusicPreview() {
  state.previewAudio?.pause();
  if (state.musicEqFrame) cancelAnimationFrame(state.musicEqFrame);
  state.musicEqFrame = null;
  state.musicEqSource?.disconnect(); state.musicEqSource = null;
  if (state.previewAudioUrl) URL.revokeObjectURL(state.previewAudioUrl);
  state.previewAudio = null; state.previewAudioUrl = null; state.previewAudioFile = null;
  setMusicEq(false);
  const button = $('#music-preview-toggle'); if (button) { button.innerHTML = icon('play', 18); button.title = 'Pré-ouvir música'; button.setAttribute('aria-label', button.title); }
}
async function toggleMusicPreview() {
  if (!state.musicFile) return;
  if (state.previewAudioFile !== state.musicFile) {
    stopMusicPreview(); state.previewAudioFile = state.musicFile;
    state.previewAudioUrl = URL.createObjectURL(state.musicFile);
    state.previewAudio = new Audio(state.previewAudioUrl); state.previewAudio.loop = true;
  }
  if (state.previewAudio.paused) {
    try { startMusicEqMeter(state.previewAudio); await state.musicEqContext?.resume(); await state.previewAudio.play(); setMusicEq(true); const button = $('#music-preview-toggle'); if (button) { button.innerHTML = icon('pause', 18); button.title = 'Pausar música'; button.setAttribute('aria-label', button.title); } }
    catch { stopMusicPreview(); }
  } else { state.previewAudio.pause(); stopMusicEqMeter(); setMusicEq(false); const button = $('#music-preview-toggle'); if (button) { button.innerHTML = icon('play', 18); button.title = 'Pré-ouvir música'; button.setAttribute('aria-label', button.title); } }
}
function startMusicEqMeter(audio) {
  if (!audio || state.musicEqSource) return;
  try {
    state.musicEqContext ||= new AudioContext();
    state.musicEqAnalyser ||= state.musicEqContext.createAnalyser();
    state.musicEqAnalyser.fftSize = 1024;
    state.musicEqAnalyser.smoothingTimeConstant = .68;
    state.musicEqSource = state.musicEqContext.createMediaElementSource(audio);
    state.musicEqSource.connect(state.musicEqAnalyser);
    state.musicEqAnalyser.connect(state.musicEqContext.destination);
  } catch (error) { console.warn('O EQ visual não ficou disponível.', error); }
}
function stopMusicEqMeter() {
  if (state.musicEqFrame) cancelAnimationFrame(state.musicEqFrame);
  state.musicEqFrame = null;
}
function updateMusicEqMeter(audio, analyser = state.musicEqAnalyser) {
  const bars = [...document.querySelectorAll('#music-box .music-eq i')];
  if (!analyser || !bars.length || (audio !== state.previewAudio && audio !== state.audio) || audio.paused) { state.musicEqFrame = null; return; }
  const spectrum = new Uint8Array(analyser.frequencyBinCount);
  const levels = bars.map(() => 0);
  const draw = () => {
    if ((audio !== state.previewAudio && audio !== state.audio) || audio.paused) { state.musicEqFrame = null; return; }
    analyser.getByteFrequencyData(spectrum);
    const maxBin = spectrum.length - 1;
    bars.forEach((bar, i) => {
      const start = Math.floor((Math.pow(2, i / bars.length * 8) - 1) / 255 * maxBin);
      const end = Math.max(start + 1, Math.floor((Math.pow(2, (i + 1) / bars.length * 8) - 1) / 255 * maxBin));
      let total = 0;
      for (let bin = start; bin < Math.min(end, spectrum.length); bin++) total += spectrum[bin];
      const average = total / Math.max(1, Math.min(end, spectrum.length) - start) / 255;
      levels[i] = levels[i] * .72 + Math.min(1, average * 2.4) * .28;
      bar.style.transform = `scaleY(${(.18 + levels[i] * 1.12).toFixed(3)})`;
      bar.style.opacity = (.3 + levels[i] * .7).toFixed(2);
    });
    state.musicEqFrame = requestAnimationFrame(draw);
  };
  draw();
}
function setMusicEq(playing) {
  $('#music-box')?.classList.toggle('is-playing', playing);
  $('#music-volume-wrap')?.classList.toggle('is-playing', playing);
  if (playing && state.previewAudio) updateMusicEqMeter(state.previewAudio, state.musicEqAnalyser);
  else if (playing && state.role === 'host' && state.audio) updateMusicEqMeter(state.audio, state.callMusicAnalyser);
  else if (!playing) stopMusicEqMeter();
}
function updateCallMusicButton(playing) {
  const button = $('#music-preview-toggle') || $('#call-music-toggle'); if (!button) return;
  button.innerHTML = icon(playing ? 'pause' : 'play', 18);
  button.title = playing ? 'Pausar música' : 'Reproduzir música';
  button.setAttribute('aria-label', button.title);
}
function musicModuleMarkup() {
  return `<div class="music-box call-music-box" id="music-box">${musicEqMarkup()}<div class="music-left"><div class="music-icon">${icon('music', 18)}</div><div><b>Som de fundo</b><small id="music-label">A gerar ambiente…</small></div></div><div class="music-actions"><label class="music-module-volume">${icon('sound', 17)}<input id="remote-volume" type="range" min="0" max="100" value="70" aria-label="Volume do som de fundo"><b id="vol-number">70%</b></label><button id="music-preview-toggle" class="generate-ambience icon-only" type="button" title="Reproduzir música" aria-label="Reproduzir música">${icon('play', 18)}</button><button id="generate-ambience" class="generate-ambience icon-only" type="button" title="Gerar outro ambiente" aria-label="Gerar outro ambiente">${icon('shuffle', 18)}</button></div><input id="music-input" type="file" accept="audio/*" hidden><button id="clear-music" class="clear-music" aria-label="Remover música" title="Remover áudio">×</button></div>`;
}
function activateInCallUI() {
  const preview = $('.preview-wrap');
  if (!preview || preview.classList.contains('in-call')) return;
  document.body.classList.add('call-live-mode');
  document.body.classList.remove('mobile-session-compact');
  document.body.classList.toggle('patient-call-mode', state.role === 'guest');
  preview.classList.add('in-call');
  if (window.matchMedia('(max-width: 1200px) and (pointer: coarse)').matches) {
    let touchStart = null;
    preview.addEventListener('touchstart', event => {
      const touch = event.touches[0];
      touchStart = touch ? { x: touch.clientX, y: touch.clientY } : null;
    }, { passive: true });
    preview.addEventListener('touchend', event => {
      const touch = event.changedTouches[0];
      if (!touch || !touchStart) return;
      const deltaX = touch.clientX - touchStart.x;
      const deltaY = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(deltaY) < 48 || Math.abs(deltaX) > Math.abs(deltaY) * .8) return;
      const compactMode = deltaY > 0;
      preview.classList.toggle('mobile-session-compact', compactMode);
      document.body.classList.toggle('mobile-session-compact', compactMode);
      $('#mobile-swipe-hint')?.classList.add('dismissed');
    }, { passive: true });
    preview.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  }
  const endButton = document.createElement('button');
  endButton.id = 'hangup-call'; endButton.className = 'round-control end-preview-control';
  endButton.title = 'Terminar chamada'; endButton.setAttribute('aria-label', 'Terminar chamada'); endButton.innerHTML = icon('end', 18);
  $('.preview-controls')?.append(endButton);
  preview.insertAdjacentHTML('beforeend', `<video id="remote-video" class="remote-call-video" autoplay playsinline></video>${state.role === 'host' ? `<div id="call-invite-overlay" class="call-invite-overlay"><div class="call-invite-content"><button id="call-invite" type="button">${icon('copy', 18)} Partilhar link</button><small>Assim que a outra pessoa aceitar, a chamada começa.</small></div></div>` : ''}<canvas id="annotation-canvas" aria-label="Área partilhada de desenho"></canvas>${state.role === 'host' ? `<div class="drawing-tools" role="toolbar" aria-label="Ferramentas de desenho"><button id="draw-pen" class="drawing-tool" aria-pressed="false" title="Lápis" aria-label="Lápis">${icon('pencil', 18)}</button><input id="draw-width" class="drawing-width-slider" type="range" min="1" max="10" value="2" step="1" title="Espessura do traço" aria-label="Espessura do traço"><button id="draw-eraser" class="drawing-tool" title="Borracha" aria-label="Borracha">${icon('eraser', 18)}</button><div class="drawing-color-group"><button id="draw-color" type="button" class="drawing-color active drawing-color-picker" style="--drawing-swatch:#ffffff" title="Escolher cor" aria-label="Cor do lápis" aria-expanded="false" aria-haspopup="dialog" aria-controls="draw-color-popup"></button><div id="draw-color-popup" class="drawing-color-popup" role="dialog" aria-label="Escolher cor do lápis" hidden><div class="drawing-picker-heading"><span>Cor do lápis</span><button type="button" id="draw-color-close" aria-label="Fechar seletor">×</button></div><div id="draw-color-field" class="drawing-color-field" tabindex="0" aria-label="Saturação e brilho, usa as setas para ajustar"><span id="draw-color-cursor" aria-hidden="true"></span></div><input id="draw-color-hue" class="drawing-color-hue" type="range" min="0" max="359" value="0" aria-label="Matiz"><div class="drawing-color-footer"><span id="draw-color-preview" class="drawing-color-preview" aria-hidden="true"></span><input id="draw-color-hex" type="text" value="#FFFFFF" maxlength="7" spellcheck="false" aria-label="Código hexadecimal da cor"><button type="button" id="draw-color-done">OK</button></div></div></div><button id="draw-clear" class="drawing-tool" title="Apagar tudo" aria-label="Apagar tudo">${icon('trash', 18)}</button></div>` : ''}<div id="self-tile" class="self-tile hidden"><video id="self-video" autoplay muted playsinline></video><div class="self-caption">${icon('check', 13)} Tu</div></div>${state.role === 'guest' ? `<div id="music-volume-wrap" class="music-box call-music-box patient-music-box hidden">${musicEqMarkup()}<div class="music-left"><div class="music-icon" id="remote-music-icon">${icon('music', 18)}</div><div><b>Som de fundo</b><small id="call-music-name">Som de fundo</small></div></div><div class="music-actions patient-music-actions"><label class="music-module-volume">${icon('sound', 17)}<input id="remote-volume" type="range" min="0" max="100" value="70" aria-label="Volume do som de fundo"><b id="vol-number">70%</b></label></div></div>` : ''}`);
  if (window.matchMedia('(max-width: 1200px) and (pointer: coarse)').matches && !sessionStorage.getItem('facetoear-mobile-swipe-hint-seen')) {
    const hint = document.createElement('div');
    hint.id = 'mobile-swipe-hint';
    hint.className = 'mobile-swipe-hint';
    hint.setAttribute('role', 'status');
    hint.innerHTML = `<span>Slide down to gain space. Up to recoup tools and call controls.</span><span class="mobile-swipe-hint-chevron">${icon('chevron', 13)}</span>`;
    preview.append(hint);
    sessionStorage.setItem('facetoear-mobile-swipe-hint-seen', '1');
    window.setTimeout(() => hint.classList.add('dismissed'), 6500);
  }
  syncCallInviteVisibility();
  if (state.role === 'guest') {
    $('.preview-top').innerHTML = `<span class="patient-video-brand"><img class="brand-logo" src="/FaceToEar-Fraunces-tight-dark.svg" alt="Face to ear"></span>`;
    $('#self-tile')?.insertAdjacentHTML('beforeend', `<div class="self-camera-placeholder" aria-hidden="true">${icon('cameraOff', 30)}</div>`);
  }
  syncSelfPreviewTile();
  setupDrawing();
  $('#call-invite')?.addEventListener('click', copyInvite);
  $('#call-music-toggle')?.addEventListener('click', toggleCallMusic);
  $('#remote-volume')?.addEventListener('input', event => {
    const level = Number(event.target.value) / 100;
    if (state.remoteMusic) state.remoteMusic.volume = level;
    if (state.audio) state.audio.volume = level;
    $('#vol-number').textContent = `${event.target.value}%`;
  });
  $('#hangup-call').addEventListener('click', () => endCall());
  if (state.role === 'host') {
    $('.camera-layout')?.insertAdjacentHTML('afterend', musicModuleMarkup());
    $('#remote-volume').addEventListener('input', event => {
      const level = Number(event.target.value) / 100;
      if (state.audio) state.audio.volume = level;
      $('#vol-number').textContent = `${event.target.value}%`;
    });
    $('#generate-ambience').addEventListener('click', () => generateAmbientMusic(true));
    $('#music-preview-toggle').addEventListener('click', toggleCallMusic);
    const box = $('#music-box');
    box.addEventListener('dragover', event => { event.preventDefault(); box.classList.add('drag-over'); });
    box.addEventListener('dragleave', () => box.classList.remove('drag-over'));
    box.addEventListener('drop', event => {
      event.preventDefault(); box.classList.remove('drag-over');
      const file = event.dataTransfer.files?.[0];
      if (!file || !(file.type.startsWith('audio/') || /\.(mp3|wav|m4a|aac|ogg|opus|flac|aiff?)$/i.test(file.name))) return;
      state.musicFile = file; state.musicTitle = file.name; state.musicFlowerIcon = ''; $('#music-label').textContent = file.name; if ($('#call-music-name')) $('#call-music-name').textContent = file.name;
      $('#music-box .music-icon').innerHTML = icon('music', 20); box.classList.add('has-file'); $('#clear-music').classList.add('visible');
      setCallMusicSource(file, false); updateCallMusicButton(false); setMusicEq(false);
    });
    $('#clear-music').addEventListener('click', () => { state.musicTitle = ''; generateAmbientMusic(false); updateCallMusicButton(false); setMusicEq(false); $('#music-box').classList.remove('has-file'); $('#clear-music').classList.remove('visible'); });
  }
  scheduleBrandPosition();
  finishInitialLoading();
}
function endCall(notifyPeer = true) {
  if (state.endingCall) return;
  state.endingCall = true;
  if (notifyPeer && state.joined && state.ws?.readyState === WebSocket.OPEN) {
    // WebSocket delivers this before the close frame; peer-left is the fallback.
    state.ws.send(JSON.stringify({ type: 'session-ended' }));
  }
  state.ws?.close();
  state.pc?.close();
  for (const stream of [state.localStream, state.previewStream, state.processedStream, state.musicCallStream]) {
    stream?.getTracks().forEach(track => track.stop());
  }
  for (const player of [state.audio, state.previewAudio, ...state.remoteAudioPlayers]) player?.pause();
  state.callMusicContext?.close().catch(() => {});
  cancelAnimationFrame(state.raf);
  // Both participants return to the start as hosts, with separate new rooms.
  location.replace('/');
}
function showInviteUnavailable(reason) {
  if (state.roomUnavailable) return;
  state.roomUnavailable = true;
  state.ws?.close();
  state.pc?.close();
  for (const stream of [state.localStream, state.previewStream, state.processedStream, state.musicCallStream]) {
    stream?.getTracks().forEach(track => track.stop());
  }
  for (const player of [state.audio, state.previewAudio, ...state.remoteAudioPlayers]) player?.pause();
  state.callMusicContext?.close().catch(() => {});
  const inviteLanguage = (new URLSearchParams(location.search).get('lang') || deviceLanguage).toLowerCase();
  document.documentElement.lang = inviteLanguage;
  const languageKey = inviteLanguage.startsWith('pt-br') ? 'pt-br' : inviteLanguage.split('-')[0];
  const fallbackCopyByLanguage = {
    en: { expiredTitle: 'This invite is no longer available', expiredDescription: 'The call may have ended or this link may already have been used.', fullTitle: 'This call is already full', fullDescription: 'The call has started and already has two participants.', restart: 'Start another call' },
    pt: { expiredTitle: 'Este convite já não está disponível', expiredDescription: 'A chamada pode ter terminado ou este link já ter sido usado.', fullTitle: 'Esta chamada já tem duas pessoas', fullDescription: 'A chamada já começou e atingiu o limite de participantes.', restart: 'Iniciar outra chamada' },
    'pt-br': { expiredTitle: 'Este convite não está mais disponível', expiredDescription: 'A chamada pode ter terminado ou este link já pode ter sido usado.', fullTitle: 'Esta chamada já tem duas pessoas', fullDescription: 'A chamada já começou e atingiu o limite de participantes.', restart: 'Iniciar outra chamada' },
    es: { expiredTitle: 'Esta invitación ya no está disponible', expiredDescription: 'La llamada puede haber terminado o este enlace ya se ha utilizado.', fullTitle: 'Esta llamada ya tiene dos personas', fullDescription: 'La llamada ha empezado y ya tiene dos participantes.', restart: 'Iniciar otra llamada' },
    fr: { expiredTitle: 'Cette invitation n’est plus disponible', expiredDescription: 'L’appel est peut-être terminé ou ce lien a déjà été utilisé.', fullTitle: 'Cet appel a déjà deux participants', fullDescription: 'L’appel a commencé et la limite de participants est atteinte.', restart: 'Démarrer un autre appel' },
    de: { expiredTitle: 'Diese Einladung ist nicht mehr verfügbar', expiredDescription: 'Der Anruf ist möglicherweise beendet oder dieser Link wurde bereits verwendet.', fullTitle: 'Dieser Anruf ist bereits voll', fullDescription: 'Der Anruf hat begonnen und bereits zwei Teilnehmende.', restart: 'Neuen Anruf starten' },
    it: { expiredTitle: 'Questo invito non è più disponibile', expiredDescription: 'La chiamata potrebbe essere terminata o questo link potrebbe essere già stato usato.', fullTitle: 'Questa chiamata è già al completo', fullDescription: 'La chiamata è iniziata e ci sono già due partecipanti.', restart: 'Avvia un’altra chiamata' },
  };
  const fallbackCopy = fallbackCopyByLanguage[languageKey] || fallbackCopyByLanguage.en;
  const full = reason === 'full';
  document.body.classList.remove('setup-mode', 'call-live-mode', 'brand-loading', 'media-permission-required', 'media-access-needed', 'permission-brand-corner', 'mobile-session-compact');
  document.body.classList.add('invite-unavailable');
  shell(`<main class="invite-unavailable-screen"><section class="invite-unavailable-card"><div class="invite-unavailable-brand"><img class="invite-unavailable-mascot" src="/FaceToEar-Coffee-Break.png" alt="FaceToEar mascot"><img class="invite-unavailable-wordmark" src="/FaceToEar-Fraunces-tight-dark.svg" alt="facetoear"></div><h1>${full ? fallbackCopy.fullTitle : fallbackCopy.expiredTitle}</h1><p>${full ? fallbackCopy.fullDescription : fallbackCopy.expiredDescription}</p><a class="invite-unavailable-home" href="/">${fallbackCopy.restart}</a></section></main>`);
}
function setCallMusicSource(file, autoPlay = false) {
  if (!file || !state.audio) return;
  const oldUrl = state.musicUrl;
  const url = URL.createObjectURL(file);
  state.musicUrl = url;
  state.audio.src = url;
  state.audio.loop = true;
  state.audio.load();
  if (oldUrl) URL.revokeObjectURL(oldUrl);
  if (autoPlay) Promise.resolve(state.callMusicContext?.resume()).then(() => state.audio.play()).then(() => { updateCallMusicButton(true); setMusicEq(true); sendMusicState(true); }).catch(() => { updateCallMusicButton(false); sendMusicState(false); });
  else sendMusicState(false);
}
function prepareCallMusicStream() {
  if (!state.audio) return null;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    state.callMusicContext = new AudioCtx();
    state.callMusicAnalyser = state.callMusicContext.createAnalyser();
    state.callMusicAnalyser.fftSize = 1024;
    state.callMusicAnalyser.smoothingTimeConstant = .68;
    state.callMusicSource = state.callMusicContext.createMediaElementSource(state.audio);
    state.callMusicDestination = state.callMusicContext.createMediaStreamDestination();
    state.callMusicSource.connect(state.callMusicAnalyser);
    state.callMusicAnalyser.connect(state.callMusicContext.destination);
    state.callMusicAnalyser.connect(state.callMusicDestination);
    return state.callMusicDestination.stream;
  } catch (error) {
    console.warn('O envio da música processada não ficou disponível.', error);
    return state.audio.captureStream?.() || state.audio.mozCaptureStream?.() || null;
  }
}
async function toggleCallMusic() {
  const player = state.role === 'host' ? state.audio : state.remoteMusic;
  if (!player) return;
  if (player.paused) {
    try { if (state.role === 'host') await state.callMusicContext?.resume(); await player.play(); delete player.dataset.autoplayBlocked; updateCallMusicButton(true); setMusicEq(true); if (state.role === 'guest') setRemoteMusicIndicator(state.remoteMusicPlaying); if (state.role === 'host') sendMusicState(true); }
    catch {}
  } else {
    delete player.dataset.autoplayBlocked; player.pause(); updateCallMusicButton(false); setMusicEq(false); if (state.role === 'guest') setRemoteMusicIndicator(state.remoteMusicPlaying);
    if (state.role === 'host') sendMusicState(false);
  }
}
function bindSetup() {
  $('#enable-media')?.addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    button.dataset.busy = 'true';
    button.textContent = deviceText.starting;
    try {
      await initMedia({ audioDeviceId: $('#media-microphone')?.dataset.value || '', videoDeviceId: $('#media-camera')?.dataset.value || '' });
    } catch (error) { showMediaError(error); }
    finally { delete button.dataset.busy; button.textContent = deviceText.start; updateMediaDeviceControls(); }
  });
  $('#grant-media-access')?.addEventListener('click', requestMediaDevicePermissions);
  $('.media-device-selectors')?.addEventListener('click', async event => {
    const option = event.target.closest('.media-device-option');
    if (option) {
      const picker = option.closest('.media-device-picker');
      const trigger = picker?.querySelector('.media-device-trigger');
      if (!picker || !trigger) return;
      trigger.dataset.value = option.dataset.value || '';
      trigger.querySelector('.media-device-label').textContent = option.textContent;
      picker.querySelectorAll('.media-device-option').forEach(item => item.setAttribute('aria-selected', String(item === option)));
      closeMediaDeviceMenus();
      return;
    }
    const trigger = event.target.closest('.media-device-trigger');
    if (!trigger) return;
    const picker = trigger.closest('.media-device-picker');
    const shouldOpen = picker.querySelector('.media-device-menu').hidden;
    closeMediaDeviceMenus();
    if (shouldOpen) await populateMediaDeviceSelectors();
    picker.querySelector('.media-device-menu').hidden = !shouldOpen;
    picker.classList.toggle('open', shouldOpen);
    trigger.setAttribute('aria-expanded', String(shouldOpen));
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.media-device-selectors')) closeMediaDeviceMenus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMediaDeviceMenus();
  });
  navigator.mediaDevices?.addEventListener?.('devicechange', populateMediaDeviceSelectors);
  $('#mic-toggle')?.addEventListener('click', () => { state.micEnabled = !state.micEnabled; state.localStream?.getAudioTracks().forEach(t => t.enabled = state.micEnabled); state.meterContext?.resume().catch(() => {}); syncMediaButtons(); });
  $('#cam-toggle')?.addEventListener('click', () => setCameraEnabled(!state.camEnabled));
  $('#generate-ambience')?.addEventListener('click', () => { generateAmbientMusic(); toggleMusicPreview(); });
  $('#music-preview-toggle')?.addEventListener('click', toggleMusicPreview);
  const musicBox = $('#music-box');
  const useMusicFile = file => {
    if (!file) return;
    const audioFile = file.type.startsWith('audio/') || /\.(mp3|wav|m4a|aac|ogg|opus|flac|aiff?)$/i.test(file.name);
    if (!audioFile) { $('#music-label').textContent = 'Escolhe um ficheiro de áudio'; return; }
    stopMusicPreview();
    state.musicFile = file; state.musicTitle = ''; state.musicFlowerIcon = ''; $('#music-label').textContent = file.name; $('#music-box .music-icon').innerHTML = icon('music', 18); musicBox.classList.add('has-file'); $('#music-picker')?.setAttribute('title', 'Trocar áudio'); $('#clear-music').classList.add('visible');
  };
  $('#music-input')?.addEventListener('change', e => useMusicFile(e.target.files?.[0]));
  if (musicBox) {
    let dragDepth = 0;
    musicBox.addEventListener('dragenter', e => { e.preventDefault(); dragDepth++; musicBox.classList.add('drag-over'); });
    musicBox.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    musicBox.addEventListener('dragleave', e => { e.preventDefault(); dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) musicBox.classList.remove('drag-over'); });
    musicBox.addEventListener('drop', e => { e.preventDefault(); dragDepth = 0; musicBox.classList.remove('drag-over'); useMusicFile(e.dataTransfer.files?.[0]); });
  }
  $('#clear-music')?.addEventListener('click', () => { stopMusicPreview(); state.musicFile = null; state.musicTitle = ''; $('#music-input').value = ''; $('#music-label').textContent = 'Arrasta um áudio para aqui'; $('#music-box .music-icon').innerHTML = icon('music', 18); $('#music-box').classList.remove('has-file'); $('#music-picker')?.setAttribute('title', 'Adicionar áudio'); $('#clear-music').classList.remove('visible'); });
  $('#make-link')?.addEventListener('click', copySetupInvite);
  $('#start-call')?.addEventListener('click', () => startCall());
}
async function populateMediaDeviceSelectors() {
  const pickers = [...document.querySelectorAll('.media-device-picker')];
  const startButton = $('#enable-media');
  if (!pickers.length) return;
  if (!navigator.mediaDevices?.enumerateDevices) {
    if (startButton) startButton.dataset.hasMicrophone = 'false';
    updateMediaDeviceControls();
    return;
  }
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const mics = devices.filter(device => device.kind === 'audioinput');
    const cameras = devices.filter(device => device.kind === 'videoinput');
    if (startButton) startButton.dataset.hasMicrophone = String(mics.length > 0);
    const entries = [
      { kind: 'audio', fallback: deviceText.microphone, items: mics.map((device, index) => ({ label: device.label || `${deviceText.microphone} ${index + 1}`, value: device.deviceId })) },
      { kind: 'video', fallback: deviceText.camera, items: cameras.map((device, index) => ({ label: device.label || `${deviceText.camera} ${index + 1}`, value: device.deviceId })) },
    ];
    entries.forEach(({ kind, fallback, items }) => {
      const picker = pickers.find(item => item.dataset.deviceKind === kind);
      if (!picker) return;
      const trigger = picker.querySelector('.media-device-trigger'), menu = picker.querySelector('.media-device-menu');
      trigger.setAttribute('aria-label', kind === 'audio' ? deviceText.selectMicrophone : deviceText.selectCamera);
      menu.setAttribute('aria-label', kind === 'audio' ? deviceText.microphones : deviceText.cameras);
      const selectedValue = trigger.dataset.value || '';
      menu.replaceChildren();
      items.forEach(item => {
        const option = document.createElement('button');
        option.type = 'button'; option.className = 'media-device-option'; option.setAttribute('role', 'option');
        option.dataset.value = item.value; option.textContent = item.label;
        option.setAttribute('aria-selected', String(item.value === selectedValue));
        menu.append(option);
      });
      if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'media-device-empty'; empty.textContent = deviceText.noDevices;
        menu.append(empty);
      }
      const selected = items.find(item => item.value === selectedValue);
      if (selected) trigger.querySelector('.media-device-label').textContent = selected.label;
      else { trigger.dataset.value = ''; trigger.querySelector('.media-device-label').textContent = fallback; }
    });
    updateMediaDeviceControls();
  } catch (error) {
    if (startButton) startButton.dataset.hasMicrophone = 'false';
    updateMediaDeviceControls();
    console.warn('Não foi possível listar os dispositivos multimédia.', error);
  }
}
async function checkMediaDevicePermissions() {
  if (!navigator.permissions?.query) { updateMediaDeviceControls(); return; }
  const statuses = await Promise.all(['microphone', 'camera'].map(async name => {
    try { return await navigator.permissions.query({ name }); }
    catch { return null; }
  }));
  state.deviceAccessGranted = statuses.length === 2 && statuses.every(status => status?.state === 'granted');
  state.devicePermissionBlocked = statuses.some(status => status?.state === 'denied');
  updateMediaDeviceControls();
  if (state.deviceAccessGranted) populateMediaDeviceSelectors();
}
function updateMediaDeviceControls() {
  const accessGranted = state.deviceAccessGranted;
  const accessNote = $('#permission-access-note');
  if (accessNote) accessNote.hidden = accessGranted;
  const messageVisible = Boolean(accessNote && !accessNote.hidden);
  document.body.classList.toggle('media-access-needed', messageVisible);
  const controlsEnabled = accessGranted && !messageVisible;
  document.querySelectorAll('.media-device-trigger').forEach(trigger => { trigger.disabled = !controlsEnabled; });
  const startButton = $('#enable-media');
  if (startButton) startButton.disabled = !controlsEnabled || startButton.dataset.hasMicrophone !== 'true' || startButton.dataset.busy === 'true';
}
async function requestMediaDevicePermissions(event) {
  event?.preventDefault();
  const link = $('#grant-media-access');
  const error = $('#media-prompt-error');
  if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) {
    if (error) error.textContent = !window.isSecureContext ? 'Media access requires HTTPS or localhost.' : 'Media devices are unavailable in this browser.';
    return;
  }
  if (link) link.setAttribute('aria-busy', 'true');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    const hasAudio = stream.getAudioTracks().length > 0;
    const hasVideo = stream.getVideoTracks().length > 0;
    stream.getTracks().forEach(track => track.stop());
    if (!hasAudio || !hasVideo) throw new Error('Both a microphone and a camera are required.');
    state.deviceAccessGranted = true;
    state.devicePermissionBlocked = false;
    if (error) error.textContent = '';
    updateMediaDeviceControls();
    await populateMediaDeviceSelectors();
  } catch (requestError) {
    state.deviceAccessGranted = false;
    state.devicePermissionBlocked = requestError?.name === 'NotAllowedError' || requestError?.name === 'PermissionDeniedError';
    updateMediaDeviceControls();
    if (error) error.textContent = state.devicePermissionBlocked ? deviceText.blockedAccess : 'A camera and microphone are required to continue.';
  } finally {
    if (link) link.removeAttribute('aria-busy');
  }
}
function closeMediaDeviceMenus() {
  document.querySelectorAll('.media-device-picker').forEach(picker => {
    const menu = picker.querySelector('.media-device-menu');
    const trigger = picker.querySelector('.media-device-trigger');
    if (menu) menu.hidden = true;
    picker.classList.remove('open');
    trigger?.setAttribute('aria-expanded', 'false');
  });
}
async function copySetupInvite() {
  const button = $('#make-link');
  if (state.role !== 'host' || !state.joined) return;
  const url = inviteUrl();
  try {
    await navigator.clipboard.writeText(url);
    button.innerHTML = `${icon('check', 20)}<span>Convite copiado</span>`;
    setTimeout(() => { if ($('#make-link')) $('#make-link').innerHTML = `${icon('copy', 20)}<span>Convidar para a Chamada</span>`; }, 1800);
  } catch {
    if (navigator.share) await navigator.share({ title: 'Convite para chamada', url }).catch(() => {});
    else if (button) button.innerHTML = `${icon('copy', 20)}<span>Não foi possível copiar</span>`;
  }
}

function socketConnect() {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}/signal`); state.ws = ws;
    ws.onopen = () => {
      // Join only after the peer connection and all message handlers are ready.
      ws.keepAliveTimer = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: 'keepalive' }));
      }, 25_000);
      resolve(ws);
    };
    ws.onclose = () => clearInterval(ws.keepAliveTimer);
    ws.onerror = error => { clearInterval(ws.keepAliveTimer); reject(error); };
  });
}
async function loadIceServers() {
  try {
    const response = await fetch('/ice-config', { cache: 'no-store', headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`ICE config request returned ${response.status}`);
    const config = await response.json();
    if (Array.isArray(config.iceServers) && config.iceServers.some(server => server?.urls)) return config.iceServers;
  } catch (error) {
    console.warn('Não foi possível carregar configuração TURN; a tentar ligação direta.', error);
  }
  return [{ urls: 'stun:stun.l.google.com:19302' }];
}
async function startCall() {
  if (state.callStarted) return; state.callStarted = true;
  const previewMusicWasPlaying = state.role === 'host' && state.previewAudio && !state.previewAudio.paused;
  state.meterContext?.resume().catch(() => {});
  if (!state.room) { state.room = secureRoomId(); history.replaceState({}, '', `?room=${state.room}`); }
  activateInCallUI();
  if (state.role === 'host') {
    if (!state.musicFile) generateAmbientMusic();
    state.audio = new Audio(); state.audio.loop = true; state.audio.volume = .7; state.audio.preload = 'auto';
    state.musicCallStream = prepareCallMusicStream();
    setCallMusicSource(state.musicFile, Boolean(previewMusicWasPlaying));
  }
  try {
    const ws = await socketConnect();
    const pc = state.pc = new RTCPeerConnection({ iceServers: await loadIceServers() });
    // Only the offerer creates transceivers. An answerer's independently created
    // addTransceiver() instances cannot be associated with an incoming SDP offer.
    if (state.role === 'host') {
      state.videoSender = pc.addTransceiver('video', { direction: 'sendrecv' }).sender;
      state.voiceSender = pc.addTransceiver('audio', { direction: 'sendrecv' }).sender;
    }
    if (state.role === 'host') attachAnnotationChannel(pc.createDataChannel('shared-drawing'));
    pc.ondatachannel = event => {
      if (event.channel.label !== 'shared-drawing') return;
      attachAnnotationChannel(event.channel);
    };
    await syncLocalTracksToPeer();
    if (state.role === 'host' && state.musicFile) {
      const musicTrack = state.musicCallStream?.getAudioTracks()[0];
      if (musicTrack) {
        const musicTransceiver = pc.addTransceiver('audio', { direction: 'sendrecv' });
        state.musicSender = musicTransceiver.sender;
        musicTrack.enabled = true;
        await state.musicSender.replaceTrack(musicTrack);
      }
    }
    const sendSignal = message => {
      if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message));
    };
    const pendingCandidates = [];
    const addRemoteCandidate = async candidate => {
      try { await pc.addIceCandidate(candidate); }
      catch (error) { console.warn('Não foi possível aplicar um candidato ICE.', error); }
    };
    const flushRemoteCandidates = async () => {
      while (pendingCandidates.length) await addRemoteCandidate(pendingCandidates.shift());
    };
    pc.onicecandidate = event => {
      if (event.candidate) sendSignal({ type: 'candidate', candidate: event.candidate });
    };
    pc.onconnectionstatechange = () => {
      const status = $('#call-status');
      if (status && pc.connectionState === 'connected') status.textContent = 'Chamada ligada';
      if (pc.connectionState === 'failed') {
        console.warn('A ligação WebRTC falhou.', pc.iceConnectionState);
        if (status) status.textContent = 'Falha de ligação. Atualiza a página e tenta novamente.';
      }
    };
    pc.ontrack = e => {
      // Keep video and each audio track separate, including the host's music.
      const stream = new MediaStream([e.track]);
      if (e.track.kind === 'video') {
        state.remoteVideoStream = stream;
        // An ontrack event may precede the first decoded video frame.
        // Retry rendering as soon as the track actually starts receiving video.
        e.track.addEventListener('unmute', () => {
          if (state.remoteVideoStream === stream) showRemoteParticipantVideo();
        });
        showRemoteParticipantVideo();
      }
      else if (e.track.kind === 'audio') {
        const audioTransceivers = [...pc.getTransceivers()].filter(transceiver => transceiver.receiver?.track?.kind === 'audio');
        const isMusic = audioTransceivers.indexOf(e.transceiver) > 0;
        const el = document.createElement('audio'); el.autoplay = true; el.srcObject = stream; el.dataset.kind = isMusic ? 'music' : 'voice'; if (isMusic) el.volume = 0.7; document.body.append(el); state.remoteAudioPlayers.push(el);
        if (isMusic) {
          state.remoteMusic = el;
          $('#music-volume-wrap').classList.remove('hidden');
          el.addEventListener('pause', () => { updateCallMusicButton(false); setMusicEq(state.remoteMusicPlaying); setRemoteMusicIndicator(state.remoteMusicPlaying); });
          el.addEventListener('play', () => { updateCallMusicButton(true); setMusicEq(state.remoteMusicPlaying); setRemoteMusicIndicator(state.remoteMusicPlaying); });
          setRemoteMusicIndicator(state.remoteMusicPlaying);
        } else { state.remoteParticipantPresent = true; syncRemoteParticipantStage(); }
        el.play().then(() => { delete el.dataset.autoplayBlocked; if (isMusic) { updateCallMusicButton(true); setMusicEq(state.remoteMusicPlaying); setRemoteMusicIndicator(state.remoteMusicPlaying); } }).catch(() => { el.dataset.autoplayBlocked = 'true'; if (isMusic) setRemoteMusicIndicator(state.remoteMusicPlaying); });
      }
    };
    // Serialize signaling: async SDP operations must never race ICE messages.
    const handleSignal = async message => {
      if (state.roomUnavailable) return;
      if (message.type === 'joined') { state.joined = true; syncInviteAvailability(); }
      if (message.type === 'peer-joined' || (message.type === 'joined' && message.peerPresent)) {
        state.remoteParticipantPresent = true;
        syncRemoteParticipantStage();
        // Both peers announce their current camera state, even before the data channel opens.
        sendSignal({ type: 'annotation', payload: { type: 'camera-state', enabled: state.camEnabled } });
        if (state.role === 'host' && pc.signalingState === 'stable') {
          sendMusicState();
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          sendSignal({ type: 'offer', offer: pc.localDescription });
        }
      }
      if (message.type === 'music-state' && state.role === 'guest') applyMusicState(message);
      if (message.type === 'annotation') applyAnnotationMessage(message.payload);
      if (message.type === 'offer') {
        await pc.setRemoteDescription(message.offer);
        if (state.role === 'guest') {
          // Bind local media to the exact m-lines offered by the host, before answering.
          const offered = pc.getTransceivers().filter(transceiver => transceiver.mid !== null);
          const video = offered.find(transceiver => transceiver.receiver.track.kind === 'video');
          const audio = offered.filter(transceiver => transceiver.receiver.track.kind === 'audio');
          if (video) {
            video.direction = 'sendrecv';
            state.videoSender = video.sender;
          }
          if (audio[0]) {
            audio[0].direction = 'sendrecv';
            state.voiceSender = audio[0].sender;
          }
          // The host's separate ambient track is receive-only for the patient.
          for (const music of audio.slice(1)) music.direction = 'recvonly';
          await syncLocalTracksToPeer();
        }
        await flushRemoteCandidates();
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        sendSignal({ type: 'answer', answer: pc.localDescription });
      }
      if (message.type === 'answer') {
        await pc.setRemoteDescription(message.answer);
        await flushRemoteCandidates();
      }
      if (message.type === 'candidate' && message.candidate) {
        if (pc.remoteDescription) await addRemoteCandidate(message.candidate);
        else pendingCandidates.push(message.candidate);
      }
      if (message.type === 'full' || message.type === 'unavailable') {
        showInviteUnavailable(message.type);
        return;
      }
      if (message.type === 'session-ended' || message.type === 'peer-left') {
        pendingCandidates.length = 0;
        endCall(false);
      }
    };
    let signalQueue = Promise.resolve();
    ws.onmessage = event => {
      signalQueue = signalQueue.then(() => handleSignal(JSON.parse(event.data))).catch(error => {
        console.error('Erro na negociação WebRTC.', error);
        if ($('#call-status')) $('#call-status').textContent = 'Não foi possível ligar. Atualiza a página e tenta novamente.';
      });
      return signalQueue;
    };
    if (ws.readyState !== WebSocket.OPEN) throw new Error('O servidor de sinalização desligou-se.');
    sendSignal({ type: 'join', room: state.room, role: state.role });
    if ($('#call-status')) $('#call-status').textContent = 'À espera da outra pessoa…';
  } catch (e) { console.error(e); if ($('#call-status')) $('#call-status').textContent = 'Não foi possível ligar. Atualiza a página e tenta novamente.'; }
}

function callView() {
  document.body.classList.remove('setup-mode');
  shell(`<main class="call-wrap"><div class="call-topline"><div><div class="eyebrow"><span class="eyebrow-line"></span>CONSULTA PRIVADA</div><h1>Um espaço para <em>estar.</em></h1></div><div class="call-live"><span></span><b id="call-status">A preparar a tua sala…</b><small>LINK PRIVADO</small></div></div><section class="call-stage"><div class="remote-tile"><video id="remote-video" autoplay playsinline></video><div id="remote-wait" class="remote-wait"><div class="wait-orbit"><span></span></div><b>O teu espaço está pronto</b><small>Partilha o link para convidar a outra pessoa</small><button id="call-copy">${icon('copy', 15)} Copiar link</button></div><div class="tile-bottom"><span><i class="audio-dot"></i> Participante</span><span class="voice-tag">${icon('sound', 14)} voz</span></div></div><canvas id="annotation-canvas" aria-label="Área partilhada de desenho"></canvas>${state.role === 'host' ? `<div class="drawing-tools" role="toolbar" aria-label="Ferramentas de desenho"><button id="draw-pen" class="drawing-tool" aria-pressed="false" title="Lápis" aria-label="Lápis">${icon('pencil', 18)}</button><input id="draw-width" class="drawing-width-slider" type="range" min="1" max="10" value="2" step="1" title="Espessura do traço" aria-label="Espessura do traço"><button id="draw-eraser" class="drawing-tool" title="Borracha" aria-label="Borracha">${icon('eraser', 18)}</button><div class="drawing-color-group"><button id="draw-color" type="button" class="drawing-color active drawing-color-picker" style="--drawing-swatch:#ffffff" title="Escolher cor" aria-label="Cor do lápis" aria-expanded="false" aria-haspopup="dialog" aria-controls="draw-color-popup"></button><div id="draw-color-popup" class="drawing-color-popup" role="dialog" aria-label="Escolher cor do lápis" hidden><div class="drawing-picker-heading"><span>Cor do lápis</span><button type="button" id="draw-color-close" aria-label="Fechar seletor">×</button></div><div id="draw-color-field" class="drawing-color-field" tabindex="0" aria-label="Saturação e brilho, usa as setas para ajustar"><span id="draw-color-cursor" aria-hidden="true"></span></div><input id="draw-color-hue" class="drawing-color-hue" type="range" min="0" max="359" value="0" aria-label="Matiz"><div class="drawing-color-footer"><span id="draw-color-preview" class="drawing-color-preview" aria-hidden="true"></span><input id="draw-color-hex" type="text" value="#FFFFFF" maxlength="7" spellcheck="false" aria-label="Código hexadecimal da cor"><button type="button" id="draw-color-done">OK</button></div></div></div><button id="draw-clear" class="drawing-tool" title="Apagar tudo" aria-label="Apagar tudo">×</button></div>` : ''}<div class="self-tile"><video id="self-video" autoplay muted playsinline></video><div class="self-caption">${icon('check', 13)} Tu</div></div><div id="music-volume-wrap" class="music-volume hidden"><span class="vol-icon">${icon('music', 16)}</span><span id="call-music-name">Som de fundo</span><button id="call-music-toggle" class="call-music-toggle" type="button" title="Reproduzir música" aria-label="Reproduzir música">${icon('play', 16)}</button><input id="remote-volume" type="range" min="0" max="100" value="70" aria-label="Volume do som de fundo"><b id="vol-number">70%</b></div></section><div class="call-toolbar"><div class="call-hint"><span class="hint-spark">✳</span> Vai ao teu ritmo. Estás num espaço privado.</div><div class="call-actions"><button id="call-mic" class="call-control">${icon('mic', 19)}<span>Microfone</span></button><button id="call-cam" class="call-control">${icon('camera', 19)}<span>Câmara</span></button><button id="end-call" class="end-control">${icon('end', 18)}<span>Terminar</span></button></div><button id="call-share" class="share-call">${icon('copy', 16)} Copiar convite</button></div></main>`);
  $('#self-video').srcObject = state.canvas.captureStream(24); $('#self-video').play().catch(() => {});
  $('#call-copy').addEventListener('click', copyInvite); $('#call-share').addEventListener('click', copyInvite);
  syncInviteAvailability();
  $('#call-mic').setAttribute('aria-label', 'Microfone'); $('#call-mic').title = 'Microfone';
  $('#call-cam').setAttribute('aria-label', 'Câmara'); $('#call-cam').title = 'Câmara';
  $('#end-call').setAttribute('aria-label', 'Terminar chamada'); $('#end-call').title = 'Terminar chamada';
  setupDrawing();
  if (state.role === 'host') {
    $('.call-toolbar').insertAdjacentHTML('beforebegin', musicModuleMarkup());
    $('#music-label').textContent = state.musicTitle || 'A preparar ambiente…';
    $('#generate-ambience').addEventListener('click', () => generateAmbientMusic(true));
    $('#music-preview-toggle').addEventListener('click', toggleCallMusic);
    const box = $('#music-box');
    box.addEventListener('dragover', event => { event.preventDefault(); box.classList.add('drag-over'); });
    box.addEventListener('dragleave', () => box.classList.remove('drag-over'));
    box.addEventListener('drop', event => {
      event.preventDefault(); box.classList.remove('drag-over');
      const file = event.dataTransfer.files?.[0];
      if (!file || !(file.type.startsWith('audio/') || /\.(mp3|wav|m4a|aac|ogg|opus|flac|aiff?)$/i.test(file.name))) return;
      state.musicFile = file; state.musicTitle = file.name; state.musicFlowerIcon = ''; $('#music-label').textContent = file.name;
      $('#call-music-name').textContent = file.name;
      $('#music-box .music-icon').innerHTML = icon('music', 20); box.classList.add('has-file'); $('#clear-music').classList.add('visible');
      setCallMusicSource(file, false); updateCallMusicButton(false); setMusicEq(false);
    });
    $('#clear-music').addEventListener('click', () => { state.musicTitle = ''; generateAmbientMusic(false); updateCallMusicButton(false); setMusicEq(false); $('#music-box').classList.remove('has-file'); $('#clear-music').classList.remove('visible'); });
  }
  if (state.musicFile) {
    $('#music-volume-wrap').classList.remove('hidden');
    if (state.musicTitle) $('#call-music-name').textContent = state.musicTitle;
  }
  $('#call-music-toggle')?.addEventListener('click', toggleCallMusic);
  $('#remote-volume')?.addEventListener('input', e => {
    const n = Number(e.target.value);
    if (state.remoteMusic) state.remoteMusic.volume = n / 100;
    if (state.audio) state.audio.volume = n / 100;
    $('#vol-number').textContent = `${n}%`;
  });
  $('#call-mic').addEventListener('click', e => { state.micEnabled = !state.micEnabled; state.localStream?.getAudioTracks().forEach(t => t.enabled = state.micEnabled); state.meterContext?.resume().catch(() => {}); e.currentTarget.classList.toggle('muted', !state.micEnabled); });
  $('#call-cam').addEventListener('click', () => setCameraEnabled(!state.camEnabled));
  $('#end-call').addEventListener('click', () => endCall());
}

const drawing = { color: '#ffffff', penWidth: 2 / 720, enabled: false, erase: false, strokes: [], current: null, ctx: null, width: 0, height: 0 };
const PEN_WIDTH_RATIO = 2 / 720;
const MIN_PEN_WIDTH_RATIO = 1 / 720;
const MAX_PEN_WIDTH_RATIO = 10 / 720;
const ERASER_WIDTH_RATIO = .02;
function hsvToDrawingHex(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return '#' + [r, g, b].map(n => Math.round((n + m) * 255).toString(16).padStart(2, '0')).join('');
}
function drawingHexToHsv(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(n => parseInt(n, 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = d === 0 ? 0 : max === r ? 60 * (((g - b) / d) % 6) : max === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4);
  if (h < 0) h += 360;
  return { h, s: max === 0 ? 0 : d / max, v: max };
}
function setupDrawingColorPicker() {
  const button = $('#draw-color'), popup = $('#draw-color-popup'), field = $('#draw-color-field');
  const cursor = $('#draw-color-cursor'), hue = $('#draw-color-hue'), hex = $('#draw-color-hex'), preview = $('#draw-color-preview');
  if (!button || !popup || !field || !cursor || !hue || !hex || !preview) return;
  let { h, s, v } = drawingHexToHsv(drawing.color);
  let dragging = null;
  const clamp = n => Math.max(0, Math.min(1, n));
  const render = () => {
    drawing.color = hsvToDrawingHex(h, s, v);
    button.style.setProperty('--drawing-swatch', drawing.color);
    preview.style.backgroundColor = drawing.color;
    field.style.setProperty('--picker-hue', 'hsl(' + h + ', 100%, 50%)');
    cursor.style.left = (s * 100) + '%';
    cursor.style.top = ((1 - v) * 100) + '%';
    hue.value = String(Math.min(359, Math.round(h)));
    hex.value = drawing.color.toUpperCase();
  };
  const open = () => {
    popup.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    field.focus({ preventScroll: true });
  };
  const close = (focusButton = false) => {
    popup.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (focusButton) button.focus({ preventScroll: true });
  };
  const pointColor = e => {
    const rect = field.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    s = clamp((e.clientX - rect.left) / rect.width);
    v = 1 - clamp((e.clientY - rect.top) / rect.height);
    render();
  };
  button.addEventListener('click', () => popup.hidden ? open() : close());
  $('#draw-color-close')?.addEventListener('click', () => close(true));
  $('#draw-color-done')?.addEventListener('click', () => close(true));
  document.addEventListener('pointerdown', e => {
    if (!popup.hidden && !popup.contains(e.target) && !button.contains(e.target)) close();
  });
  document.addEventListener('keydown', e => {
    if (!popup.hidden && e.key === 'Escape') { e.preventDefault(); close(true); }
  });
  hue.addEventListener('input', () => { h = Number(hue.value); render(); });
  field.addEventListener('pointerdown', e => {
    e.preventDefault(); dragging = e.pointerId; field.setPointerCapture?.(e.pointerId); pointColor(e);
  });
  field.addEventListener('pointermove', e => { if (dragging === e.pointerId) pointColor(e); });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) field.addEventListener(event, () => { dragging = null; });
  field.addEventListener('keydown', e => {
    const step = e.shiftKey ? .05 : .01;
    if (e.key === 'ArrowLeft') s = clamp(s - step);
    else if (e.key === 'ArrowRight') s = clamp(s + step);
    else if (e.key === 'ArrowUp') v = clamp(v + step);
    else if (e.key === 'ArrowDown') v = clamp(v - step);
    else return;
    e.preventDefault(); render();
  });
  const applyHex = () => {
    const raw = hex.value.trim().replace(/^#/, '');
    if (/^[0-9a-f]{6}$/i.test(raw)) ({ h, s, v } = drawingHexToHsv('#' + raw));
    render();
  };
  hex.addEventListener('change', applyHex);
  hex.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyHex(); close(true); } });
  render();
}
function setupDrawing() {
  const canvas = $('#annotation-canvas');
  if (!canvas) return;
  drawing.ctx = canvas.getContext('2d');
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
    const old = drawing.strokes;
    drawing.width = rect.width;
    drawing.height = rect.height;
    canvas.width = Math.max(1, Math.round(rect.width * pixelRatio));
    canvas.height = Math.max(1, Math.round(rect.height * pixelRatio));
    drawing.ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawing.strokes = old; redrawDrawing();
  };
  resize(); window.addEventListener('resize', resize);
  if (state.role !== 'host') return;
  const tools = { pen: $('#draw-pen'), eraser: $('#draw-eraser') };
  const syncTools = () => {
    const penActive = drawing.enabled && !drawing.erase;
    const eraserActive = drawing.enabled && drawing.erase;
    tools.pen.classList.toggle('active', penActive);
    tools.eraser.classList.toggle('active', eraserActive);
    tools.pen.setAttribute('aria-pressed', String(penActive));
    tools.eraser.setAttribute('aria-pressed', String(eraserActive));
    canvas.classList.toggle('drawing-enabled', drawing.enabled);
  };
  tools.pen.addEventListener('click', () => {
    drawing.enabled = !(drawing.enabled && !drawing.erase);
    drawing.erase = false;
    drawing.current = null;
    syncTools();
  });
  tools.eraser.addEventListener('click', () => {
    const wasErasing = drawing.enabled && drawing.erase;
    drawing.enabled = !wasErasing;
    drawing.erase = !wasErasing;
    drawing.current = null;
    syncTools();
  });
  const widthSlider = $('#draw-width');
  widthSlider?.addEventListener('input', () => {
    const value = Number(widthSlider.value);
    drawing.penWidth = Math.max(MIN_PEN_WIDTH_RATIO, Math.min(MAX_PEN_WIDTH_RATIO, value / 720));
    widthSlider.title = `Espessura do traço: ${value} px`;
  });
  setupDrawingColorPicker();
  $('#draw-clear').addEventListener('click', () => {
    drawing.strokes = []; drawing.current = null; redrawDrawing(); sendAnnotation({ type: 'clear' });
  });
  const pointFrom = event => {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
  };
  canvas.addEventListener('pointerdown', event => {
    if (!drawing.enabled || event.target !== canvas) return;
    event.preventDefault(); canvas.setPointerCapture(event.pointerId);
    const point = pointFrom(event);
    drawing.current = { color: drawing.color, erase: drawing.erase, widthRatio: drawing.erase ? ERASER_WIDTH_RATIO : drawing.penWidth, points: [point] };
    drawing.strokes.push(drawing.current); redrawDrawing();
    sendAnnotation({ type: 'start', color: drawing.color, erase: drawing.erase, widthRatio: drawing.current.widthRatio, point });
  });
  canvas.addEventListener('pointermove', event => {
    if (!drawing.current || !canvas.hasPointerCapture(event.pointerId)) return;
    const coalesced = event.getCoalescedEvents?.();
    const samples = coalesced?.length ? coalesced : [event];
    for (const sample of samples) {
      const point = pointFrom(sample);
      drawing.current.points.push(point);
      sendAnnotation({ type: 'point', point });
    }
    redrawDrawing();
  });
  const finish = () => { drawing.current = null; };
  canvas.addEventListener('pointerup', finish); canvas.addEventListener('pointercancel', finish);
}
function sendAnnotation(payload) {
  const channel = state.annotationChannel;
  if (channel?.readyState === 'open') channel.send(JSON.stringify(payload));
  else if (payload.type === 'camera-state' && state.joined && state.ws?.readyState === WebSocket.OPEN) {
    state.ws.send(JSON.stringify({ type: 'annotation', payload }));
  }
}
function attachAnnotationChannel(channel) {
  state.annotationChannel = channel;
  channel.onmessage = message => { try { applyAnnotationMessage(JSON.parse(message.data)); } catch {} };
  channel.onopen = () => {
    channel.send(JSON.stringify({ type: 'camera-state', enabled: state.camEnabled }));
    if (state.role !== 'host') return;
    sendMusicState();
    for (const stroke of drawing.strokes) {
      const [first, ...rest] = stroke.points;
      if (!first) continue;
      channel.send(JSON.stringify({ type: 'start', color: stroke.color, erase: stroke.erase, widthRatio: stroke.widthRatio, point: first }));
      for (const point of rest) channel.send(JSON.stringify({ type: 'point', point }));
    }
  };
}
function applyAnnotationMessage(payload) {
  if (!payload) return;
  if (payload.type === 'camera-state') {
    state.remoteParticipantPresent = true;
    state.remoteCameraEnabled = payload.enabled !== false;
    const cameraOff = !state.remoteCameraEnabled;
    $('.preview-wrap')?.classList.toggle('remote-camera-off', cameraOff);
    $('.call-stage')?.classList.toggle('remote-camera-off', cameraOff);
    syncRemoteParticipantStage();
    return;
  }
  if (!drawing.ctx) return;
  if (payload.type === 'clear') { drawing.strokes = []; drawing.current = null; }
  else if (payload.type === 'start') {
    const erase = Boolean(payload.erase);
    drawing.current = { color: payload.color, erase, widthRatio: payload.widthRatio || (erase ? ERASER_WIDTH_RATIO : PEN_WIDTH_RATIO), points: [payload.point] };
    drawing.strokes.push(drawing.current);
  } else if (payload.type === 'point' && drawing.current) drawing.current.points.push(payload.point);
  else if (payload.type === 'music-state') applyMusicState(payload);
  redrawDrawing();
}
function smoothDrawingPoints(points) {
  if (points.length < 3) return points;
  let smoothed = points;
  for (let pass = 0; pass < 2; pass++) {
    const next = smoothed.map(point => ({ x: point.x, y: point.y }));
    for (let i = 1; i < smoothed.length - 1; i++) {
      next[i] = {
        x: (smoothed[i - 1].x + 2 * smoothed[i].x + smoothed[i + 1].x) / 4,
        y: (smoothed[i - 1].y + 2 * smoothed[i].y + smoothed[i + 1].y) / 4,
      };
    }
    smoothed = next;
  }
  return smoothed;
}
function redrawDrawing() {
  const canvas = $('#annotation-canvas'), ctx = drawing.ctx;
  if (!canvas || !ctx || !drawing.width || !drawing.height) return;
  ctx.clearRect(0, 0, drawing.width, drawing.height);
  const drawingScale = Math.min(drawing.width, drawing.height);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const stroke of drawing.strokes) {
    const rawPoints = stroke.points; if (!rawPoints?.length) continue;
    const points = smoothDrawingPoints(rawPoints);
    const requestedWidth = stroke.widthRatio || (stroke.erase ? ERASER_WIDTH_RATIO : PEN_WIDTH_RATIO);
    const widthRatio = stroke.erase ? ERASER_WIDTH_RATIO : Math.max(MIN_PEN_WIDTH_RATIO, Math.min(MAX_PEN_WIDTH_RATIO, Number(requestedWidth) || PEN_WIDTH_RATIO));
    ctx.lineWidth = Math.max(stroke.erase ? 18 : 1, drawingScale * widthRatio);
    ctx.globalCompositeOperation = stroke.erase ? 'destination-out' : 'source-over';
    ctx.strokeStyle = stroke.color; ctx.fillStyle = stroke.color;
    if (points.length === 1) {
      ctx.beginPath(); ctx.arc(points[0].x * drawing.width, points[0].y * drawing.height, ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(points[0].x * drawing.width, points[0].y * drawing.height);
      for (let i = 0; i < points.length - 1; i++) {
        const previous = points[Math.max(0, i - 1)];
        const start = points[i];
        const end = points[i + 1];
        const next = points[Math.min(points.length - 1, i + 2)];
        const cp1x = (start.x + (end.x - previous.x) / 6) * drawing.width;
        const cp1y = (start.y + (end.y - previous.y) / 6) * drawing.height;
        const cp2x = (end.x - (next.x - start.x) / 6) * drawing.width;
        const cp2y = (end.y - (next.y - start.y) / 6) * drawing.height;
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, end.x * drawing.width, end.y * drawing.height);
      }
      ctx.stroke();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}
async function copyInvite() {
  const button = $('#call-invite');
  if (state.role !== 'host' || !state.joined) return;
  try {
    await navigator.clipboard.writeText(inviteUrl());
    if (!button) return;
    button.innerHTML = `${icon('check', 18)} Link copiado`;
    window.setTimeout(() => {
      if (button.isConnected) button.innerHTML = `${icon('copy', 18)} Partilhar link`;
    }, 1600);
  } catch {
    if (button) button.textContent = 'Não foi possível copiar';
  }
}

setupView();








