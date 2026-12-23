const photos = [
  {
    file: 'IMG_20261115_202551_759.webp',
    name: 'Mi lugar favorito',
    alt: 'Un beso en la mejilla en una selfie de los dos',
    wide: true,
    usePreview: true,
  },
  {
    file: 'IMG_20261129_193752_225.webp',
    name: 'Sonrisas en blanco y negro',
    alt: 'Los dos posando juntos y sonriendo en una foto en blanco y negro',
    wide: true,
    usePreview: true,
  },
  {
    file: 'IMG-20261125-WA0025.jpg',
    name: 'Nosotros frente al espejo',
    alt: 'Una foto de los dos abrazados frente al espejo',
    position: '50% 34%',
    editorial: 'left',
  },
  {
    file: 'IMG_20261201_002533942.jpg',
    name: 'Mascarillas en pareja',
    alt: 'Una selfie de los dos con mascarillas faciales negras',
    position: '50% 34%',
    editorial: 'lower',
  },
  {
    file: 'Sopa.png',
    name: 'Sopita para compartir',
    alt: 'Sopa con fideos y un plato de plátano junto a las pantallas del escritorio',
    position: '50% 72%',
  },
  {
    file: 'IMG_20261108_122214_358.webp',
    name: 'Un bigote prestado',
    alt: 'Foto jugando a hacer un bigote con un mechón de pelo',
    position: '50% 42%',
  },
  {
    file: 'IMG_20261108_183546_535.webp',
    name: 'Del otro lado de la pantalla',
    alt: 'Una captura con las caras de los dos en distintas ventanitas',
    position: '50% 68%',
  },
  {
    file: 'file_00000000f6bc820e841c9bfd29ad624e.png',
    name: 'Un abrazo tranquilo',
    alt: 'Una cabeza recostada sobre el regazo de la otra persona',
    position: '50% 69%',
  },
  {
    file: 'IMG_20261121_225819_618.webp',
    name: 'El reflejo de los dos',
    alt: 'Una selfie de la pareja frente al espejo, vista en una pantalla sobre la mesa',
    position: '50% 35%',
  },
  {
    file: 'IMG-20261121-WA0040.jpg',
    name: 'Un ratito contigo',
    alt: 'Una mano sobre el brazo de la otra persona en una mesa de madera',
    position: '50% 71%',
  },
  {
    file: 'IMG-20261122-WA0020.jpg',
    name: 'Hasta en lo simple',
    alt: 'Una persona agachada junto a los zapatos de la otra',
  },
  {
    file: 'IMG_20261122_090511_264.webp',
    name: 'Algo rico para compartir',
    alt: 'Un recipiente azul con comida para compartir',
  },
  {
    file: 'IMG_20261214_192510697.jpg',
    name: 'Bien cerquita',
    alt: 'Foto de cerca con una cara asomándose junto al brazo de la otra persona',
    wide: true,
    position: '50% 46%',
  },
  {
    file: 'file_00000000c494820eaa4ed09be3585d6c.png',
    name: 'Pegaditos',
    alt: 'Una foto de cerca de la pareja, con una casaca de jean y una camiseta granate',
  },
  {
    file: 'IMG_20261206_194510_049.webp',
    name: 'Bajo la luz',
    alt: 'Una selfie de noche con una luz brillante al fondo',
    position: '50% 57%',
  },
  {
    file: 'IMG_20261202_181458168.jpg',
    name: 'Un beso entre sombras',
    alt: 'Las siluetas de los dos besándose sobre una pared iluminada en tonos dorados',
    wide: true,
    position: '50% 45%',
  },
  {
    file: 'file_000000001b60820ea2f901a0f9e69b3f.png',
    name: 'De tu mano',
    alt: 'La pareja caminando de la mano de noche',
    position: '50% 79%',
    editorial: 'upper',
  },
  {
    file: 'file_00000000ab90820eac69d2cffcc3276a.png',
    name: 'Un espejito navideño',
    alt: 'Los dos en un espejo decorado con guirnaldas y lazos',
  },
];

const videos = [
  {
    file: 'VID_20261108_122806_540.mp4',
    source: 'media/VID_20261108_122806_540.mp4',
    name: 'Jugando con tu pelo',
    duration: '0:02',
    position: '50% 51%',
  },
  {
    file: 'VID_20261115_123209_032.mp4',
    name: 'Un paseo contigo',
    duration: '0:18',
    position: '50% 62%',
  },
  {
    file: 'VID-20261115-WA0012.mp4',
    name: 'Un abrazo más',
    duration: '0:02',
    position: '50% 41%',
  },
  {
    file: '2026-12-01-184711824.mp4',
    name: 'Entre filtros y risas',
    duration: '0:10',
    position: '50% 39%',
  },
  {
    file: 'VID-20261205-WA0001.mp4',
    name: 'Un beso en la mejilla',
    duration: '0:13',
  },
];

const viewer = document.querySelector('.viewer');
const viewerMedia = viewer.querySelector('.viewer-media');
const viewerTitle = document.querySelector('#viewer-title');
const viewerCount = viewer.querySelector('.viewer-count');
const cardTemplate = document.querySelector('#media-card');
let currentGallery;
let currentIndex = 0;

function previewFor(file) {
  return `media/previews/${file.slice(0, file.lastIndexOf('.'))}.webp`;
}

function createMediaCard(item, index) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const image = card.querySelector('.media-preview');
  card.dataset.index = index;
  card.classList.toggle('media-card-wide', Boolean(item.wide));
  card.setAttribute('aria-label', `${item.duration ? 'Reproducir video' : 'Ver foto'} · ${item.name}`);
  image.src = previewFor(item.file);
  if (item.position) image.style.setProperty('--media-position', item.position);
  card.querySelector('.media-name').textContent = item.name;

  if (item.duration) {
    image.loading = 'eager';
    image.fetchPriority = 'low';
    const duration = card.querySelector('.media-duration');
    duration.textContent = item.duration;
    duration.hidden = false;
  }

  return card;
}

function bindMediaViewer(container, items) {
  container.addEventListener('click', (event) => {
    const card = event.target.closest('.media-card');
    if (!card) return;

    currentGallery = items;
    currentIndex = Number(card.dataset.index);
    showMemory();
    viewer.showModal();
    viewerMedia.querySelector('video')?.play().catch(() => {});
  });
}

function mountGallery(gridId, countId, items, label) {
  const grid = document.getElementById(gridId);
  const cards = document.createDocumentFragment();

  items.forEach((item, index) => {
    const card = createMediaCard(item, index);
    card.querySelector('.media-preview').dataset.depth = index % 2 === 0 ? '61' : '-49';
    cards.append(card);
  });

  document.getElementById(countId).textContent = `${items.length} ${label}`;
  grid.append(cards);
  bindMediaViewer(grid, items);
}

function mountEditorialPhotos() {
  const container = document.querySelector('#editorial-photos');
  const editorialPhotos = [];

  for (const slot of container.querySelectorAll('[data-editorial-slot]')) {
    const photo = photos.find((item) => item.editorial === slot.dataset.editorialSlot);
    if (!photo) continue;

    slot.append(createMediaCard(photo, editorialPhotos.length));
    editorialPhotos.push(photo);
  }

  bindMediaViewer(container, editorialPhotos);
}

function clearViewerMedia() {
  viewerMedia.querySelector('video')?.pause();
  viewerMedia.replaceChildren();
}

function showMemory() {
  const item = currentGallery[currentIndex];
  const isVideo = Boolean(item.duration);
  const media = document.createElement(isVideo ? 'video' : 'img');

  clearViewerMedia();
  viewerTitle.textContent = item.name;
  viewerCount.textContent = `${currentIndex + 1} de ${currentGallery.length}`;

  if (isVideo) {
    media.controls = true;
    media.playsInline = true;
    media.preload = 'metadata';
    media.poster = previewFor(item.file);
    media.setAttribute('aria-label', item.name);
  } else {
    media.alt = item.alt;
  }

  media.addEventListener('error', () => {
    if (media.parentElement === viewerMedia) {
      viewerMedia.textContent = 'No se pudo abrir este recuerdo.';
    }
  }, { once: true });

  media.src = item.usePreview ? previewFor(item.file) : item.source ?? item.file;
  viewerMedia.append(media);
}

function moveViewer(direction) {
  const total = currentGallery.length;
  currentIndex = (currentIndex + direction + total) % total;
  showMemory();
}

viewer.querySelector('.viewer-prev').addEventListener('click', () => moveViewer(-1));
viewer.querySelector('.viewer-next').addEventListener('click', () => moveViewer(1));
viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => {
  if (!viewer.open) clearViewerMedia();
});

function closeOnBackdrop(dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
      dialog.close();
    }
  });
}

closeOnBackdrop(viewer);

viewer.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLVideoElement) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

  event.preventDefault();
  moveViewer(event.key === 'ArrowLeft' ? -1 : 1);
});

function initBirthdaySurprise(pauseMusicForActivity) {
  const footer = document.querySelector('.site-footer');
  const gift = footer.querySelector('.birthday-gift');
  const surprise = document.querySelector('#birthday-surprise');
  const resetCandles = initBirthdayCandles(surprise, pauseMusicForActivity);
  let footerVisible = false;
  let timer;

  function scheduleGift() {
    clearTimeout(timer);
    if (!footerVisible || document.hidden || !gift.hidden) return;

    timer = setTimeout(() => {
      gift.hidden = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', scheduleGift);
    }, 5000);
  }

  const observer = new IntersectionObserver(([entry]) => {
    footerVisible = entry.intersectionRatio >= .75;
    scheduleGift();
  }, { threshold: .75 });

  observer.observe(footer);
  document.addEventListener('visibilitychange', scheduleGift);
  gift.addEventListener('click', () => {
    resetCandles();
    surprise.showModal();
  });
  surprise.querySelector('.birthday-close').addEventListener('click', () => surprise.close());
  closeOnBackdrop(surprise);
}

function stopMicrophone(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

function measureBreathNoise(analyser, spectrum, firstBin, lastBin) {
  analyser.getFloatFrequencyData(spectrum);
  let totalDecibels = 0;
  let totalPower = 0;
  let previousPower = 0;
  let strongestPair = 0;

  for (let bin = firstBin; bin < lastBin; bin++) {
    const decibels = Math.max(-100, spectrum[bin]);
    const power = 10 ** (decibels / 10);
    totalDecibels += decibels;
    totalPower += power;
    strongestPair = Math.max(strongestPair, previousPower + power);
    previousPower = power;
  }

  // Reject a strong tone even if background noise fills the rest of the spectrum.
  if (strongestPair > totalPower * .56) return 0;

  const binCount = lastBin - firstBin;
  const geometricMean = 10 ** (totalDecibels / (10 * binCount));
  return geometricMean / (totalPower / binCount);
}

function listenForBlow(capture, onReady, onBlow) {
  const { context, stream } = capture;
  const analyser = context.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0;
  context.createMediaStreamSource(stream).connect(analyser);

  const samples = new Float32Array(analyser.fftSize);
  const spectrum = new Float32Array(analyser.frequencyBinCount);
  const hertzPerBin = context.sampleRate / analyser.fftSize;
  const firstBin = Math.ceil(95 / hertzPerBin);
  const lastBin = Math.min(spectrum.length, Math.ceil(1500 / hertzPerBin));
  const startedAt = performance.now();
  const calibratedAt = startedAt + 300;
  const minimumPower = .0055 ** 2;
  const noiseMargin = .0038 ** 2;
  const requiredBlowTime = 80;
  let previousSampleAt = startedAt;
  let ambientPower = 0;
  let blowTime = 0;
  let ready = false;

  function sample(now) {
    const elapsed = Math.min(32, now - previousSampleAt);
    previousSampleAt = now;
    analyser.getFloatTimeDomainData(samples);
    const power = samples.reduce((sum, value) => sum + value * value, 0) / samples.length;
    const threshold = Math.max(minimumPower, ambientPower * 1.26 + noiseMargin);

    if (now < calibratedAt) {
      ambientPower = ambientPower * .85 + power * .15;
    } else {
      if (!ready) {
        ready = true;
        onReady();
      }

      if (power >= threshold && measureBreathNoise(analyser, spectrum, firstBin, lastBin) >= .05) {
        blowTime += elapsed;
        if (blowTime >= requiredBlowTime) {
          onBlow();
          return;
        }
      } else {
        // A brief dip should not discard a breath that is already in progress.
        blowTime = Math.max(0, blowTime - elapsed);
        if (power < threshold) ambientPower = ambientPower * .98 + power * .02;
      }
    }

    capture.frame = requestAnimationFrame(sample);
  }

  capture.frame = requestAnimationFrame(sample);
}

function initBirthdayCandles(surprise, pauseMusicForActivity) {
  const actions = surprise.querySelector('.birthday-actions');
  const microphone = surprise.querySelector('.birthday-microphone');
  const tap = surprise.querySelector('.birthday-tap');
  const status = surprise.querySelector('#birthday-status');
  const image = surprise.querySelector('.birthday-cake img');
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
  const canListen = Boolean(AudioContextClass && navigator.mediaDevices?.getUserMedia);
  let activeCapture;

  function stopListening() {
    if (!activeCapture) return;

    const { frame, stream, context, resumeMusic } = activeCapture;
    activeCapture = undefined;
    cancelAnimationFrame(frame);
    stopMicrophone(stream);
    context.close().catch(() => {});
    resumeMusic();
    microphone.textContent = 'Activar micrófono';
  }

  function extinguishCandles() {
    const hadFocus = actions.contains(document.activeElement);
    stopListening();
    surprise.dataset.candles = 'out';
    image.alt = 'Torta de cumpleaños con las velas apagadas';
    actions.hidden = true;
    status.textContent = 'Que se cumpla tu deseo, mi amor.';
    if (hadFocus) status.focus({ preventScroll: true });
  }

  async function toggleMicrophone() {
    if (activeCapture) {
      stopListening();
      status.textContent = 'Micrófono detenido.';
      return;
    }

    let capture;
    try {
      const context = new AudioContextClass();
      capture = { context, frame: 0, resumeMusic: pauseMusicForActivity() };
      activeCapture = capture;
      microphone.textContent = 'Detener micrófono';
      status.textContent = 'Esperando acceso al micrófono…';

      const resumed = context.resume().then(() => true, () => false);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        video: false,
      });
      if (activeCapture !== capture) {
        stopMicrophone(stream);
        return;
      }

      capture.stream = stream;
      const running = await resumed;
      if (activeCapture !== capture) return;
      if (!running || context.state !== 'running') throw new Error('El micrófono no está activo');

      stream.getAudioTracks()[0].addEventListener('ended', () => {
        if (activeCapture !== capture) return;
        stopListening();
        status.textContent = 'El micrófono se desconectó.';
      }, { once: true });

      status.textContent = 'Ajustando el micrófono…';
      listenForBlow(capture, () => {
        status.textContent = 'Te escucho. Sopla cerca del micrófono.';
      }, extinguishCandles);
    } catch {
      if (capture && activeCapture !== capture) return;
      stopListening();
      status.textContent = 'No se pudo activar el micrófono.';
    }
  }

  microphone.hidden = !canListen;
  microphone.addEventListener('click', toggleMicrophone);
  tap.addEventListener('click', extinguishCandles);

  surprise.addEventListener('close', () => {
    if (!surprise.open) stopListening();
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden || !activeCapture) return;
    stopListening();
    status.textContent = 'Micrófono detenido.';
  });

  return () => {
    stopListening();
    delete surprise.dataset.candles;
    image.alt = 'Torta de cumpleaños con velas encendidas';
    actions.hidden = false;
    status.textContent = canListen ? '' : 'El micrófono no está disponible en este navegador.';
  };
}

async function showLoadingScreen() {
  const root = document.documentElement;
  if (root.dataset.intro !== 'loading') return;

  const loader = document.querySelector('.intro-loader');
  const cover = document.querySelector('.hero .pinned-photo img');
  const music = document.querySelector('#birthday-music');
  const events = new AbortController();
  const listenOnce = { once: true, signal: events.signal };
  const audioReady = new Promise((resolve) => {
    if (music.error || music.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      resolve();
      return;
    }
    music.addEventListener('canplay', resolve, listenOnce);
    music.addEventListener('error', resolve, listenOnce);
  });

  let deadline;
  await Promise.race([
    Promise.allSettled([cover.decode(), audioReady, new Promise((resolve) => setTimeout(resolve, 650))]),
    new Promise((resolve) => { deadline = setTimeout(resolve, 2800); }),
  ]);
  clearTimeout(deadline);
  events.abort();

  if (root.dataset.intro !== 'loading') return;
  root.dataset.intro = 'leaving';
  await Promise.allSettled(loader.getAnimations().map((animation) => animation.finished));
  delete root.dataset.intro;
}

function initBirthdayMusic(introReady) {
  const music = document.querySelector('#birthday-music');
  const toggle = document.querySelector('.music-toggle');
  const firstInteraction = new AbortController();
  let resumeAfterVideo;
  let suspendedForActivity = false;
  let introFinished = false;

  function isReadyToPlay() {
    return music.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
  }

  function updateToggle() {
    const playing = !music.paused;
    const loading = !isReadyToPlay() && music.networkState === HTMLMediaElement.NETWORK_LOADING;
    const label = playing ? 'Pausar música' : 'Reproducir música';
    toggle.toggleAttribute('data-playing', playing);
    toggle.toggleAttribute('data-loading', loading);
    toggle.setAttribute('aria-label', label);
    toggle.title = loading ? `Cargando música · ${label}` : label;
  }

  function playMusic() {
    if (introFinished && !suspendedForActivity && !music.error) music.play().catch(updateToggle);
  }

  function pauseMusicForActivity() {
    const wasPlaying = !music.paused;
    suspendedForActivity = true;
    if (wasPlaying) music.pause();
    return () => {
      suspendedForActivity = false;
      if (wasPlaying || (!firstInteraction.signal.aborted && isReadyToPlay())) playMusic();
    };
  }

  function playAfterInteraction(event) {
    if (toggle.contains(event.target)) return;
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    playMusic();
  }

  music.volume = .55;
  toggle.hidden = false;
  updateToggle();

  const activationOptions = { capture: true, signal: firstInteraction.signal };
  document.addEventListener('click', playAfterInteraction, activationOptions);
  document.addEventListener('keydown', playAfterInteraction, activationOptions);

  music.addEventListener('play', () => {
    firstInteraction.abort();
    updateToggle();
  });
  for (const event of ['loadstart', 'canplay', 'waiting', 'suspend', 'pause']) {
    music.addEventListener(event, updateToggle);
  }
  music.addEventListener('error', () => {
    firstInteraction.abort();
    toggle.removeAttribute('data-loading');
    toggle.disabled = true;
    toggle.setAttribute('aria-label', 'Música no disponible');
    toggle.title = 'Música no disponible';
  });

  toggle.addEventListener('click', () => {
    firstInteraction.abort();
    if (music.paused) playMusic();
    else music.pause();
  });

  viewer.addEventListener('play', (event) => {
    if (event.target instanceof HTMLVideoElement) resumeAfterVideo ??= pauseMusicForActivity();
  }, true);

  viewer.addEventListener('close', () => {
    resumeAfterVideo?.();
    resumeAfterVideo = undefined;
  });

  introReady.then(() => {
    introFinished = true;
    if (isReadyToPlay()) playMusic();
    else if (!firstInteraction.signal.aborted) {
      music.addEventListener('canplay', playMusic, { once: true, signal: firstInteraction.signal });
    }
  });
  return pauseMusicForActivity;
}

function addFloatingHearts() {
  const container = document.querySelector('.floating-hearts');
  const hearts = [
    [3, 16, 23, -6, 20], [8, 11, 29, -19, -17], [13, 15, 31, -15, 18],
    [26, 11, 27, -26, 32], [46, 13, 26, -4, -20], [66, 12, 29, -23, 22],
    [82, 13, 27, -9, 20], [88, 22, 31, -25, -25], [94, 13, 28, -17, 15],
    [97, 17, 25, -6, -24],
  ];

  for (const [left, size, duration, delay, drift] of hearts) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = '♥';
    heart.style.setProperty('--heart-x', `${left}%`);
    heart.style.setProperty('--heart-size', `${size}px`);
    heart.style.setProperty('--heart-time', `${duration}s`);
    heart.style.setProperty('--heart-delay', `${delay}s`);
    heart.style.setProperty('--heart-drift', `${drift}px`);
    container.append(heart);
  }
}

function initParallax() {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = new Map();
  const visible = new Set();
  let animationFrame = 0;

  function updateDepth() {
    animationFrame = 0;
    if (reducedMotion.matches) return;

    const viewportCenter = innerHeight / 2;
    const scale = innerWidth <= 680 ? .64 : 1;
    const positions = Array.from(visible, (layer) => {
      const { top, height } = layer.anchor.getBoundingClientRect();
      // A media frame stays fixed while its preview moves inside it.
      const restingTop = layer.isPreview ? top : top - layer.offset;
      const relativePosition = (restingTop + height / 2 - viewportCenter) / (viewportCenter + height / 2);
      const progress = Math.max(-1, Math.min(1, relativePosition));
      const travel = layer.isPreview
        ? Math.min(height * .165, Math.abs(layer.depth)) * Math.sign(layer.depth)
        : layer.depth * scale;
      return [layer, Math.round(progress * travel * 10) / 10, progress];
    });

    for (const [layer, offset, progress] of positions) {
      if (offset !== layer.offset) {
        layer.element.style.setProperty('--depth-shift', `${offset}px`);
        layer.offset = offset;
      }
      if (layer.reveal) {
        const opacity = Math.max(.35, Math.min(1, (1 - progress) / .38));
        layer.element.style.setProperty('--entry-opacity', opacity.toFixed(2));
      }
    }
  }

  function requestUpdate() {
    if (!animationFrame && !reducedMotion.matches) {
      animationFrame = requestAnimationFrame(updateDepth);
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const layer = layers.get(target);
      if (isIntersecting) visible.add(layer);
      else visible.delete(layer);
    }
    requestUpdate();
  }, { rootMargin: '140px' });

  for (const element of document.querySelectorAll('[data-depth]')) {
    const mediaFrame = element.closest('.media-frame');
    const anchor = mediaFrame ?? element;
    layers.set(anchor, {
      anchor,
      element,
      isPreview: Boolean(mediaFrame),
      depth: Number(element.dataset.depth),
      reveal: element.hasAttribute('data-reveal'),
      offset: 0,
    });
    observer.observe(anchor);
  }

  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate);
  document.fonts.ready.then(requestUpdate);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      for (const layer of layers.values()) {
        layer.element.style.removeProperty('--depth-shift');
        if (layer.reveal) layer.element.style.removeProperty('--entry-opacity');
        layer.offset = 0;
      }
    }
    requestUpdate();
  });
}

const introReady = showLoadingScreen();

const featuredPhotoSources = new Set(
  Array.from(document.querySelectorAll('img[data-featured-photo]'), (image) => image.getAttribute('src')),
);
const galleryPhotos = photos.filter((photo) => !photo.editorial && !featuredPhotoSources.has(previewFor(photo.file)));

mountGallery('photos', 'photo-count', galleryPhotos, 'fotos');
mountGallery('films', 'video-count', videos, 'videos');
mountEditorialPhotos();

const sceneTemplate = document.querySelector('#parallax-scene');
for (const section of document.querySelectorAll('[data-parallax-scene]')) {
  section.prepend(sceneTemplate.content.cloneNode(true));
}

addFloatingHearts();
initParallax();
initBirthdaySurprise(initBirthdayMusic(introReady));
