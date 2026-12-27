'use strict';
(() => {
  const cards = [...document.querySelectorAll('.track')];
  const status = document.querySelector('#now-playing');
  let sharedContext = null;
  // Decode the original FLAC bytes once. Chromium's streaming FLAC demuxer can
  // fail after repeated seeks near EOF; AudioBuffer playback avoids that path.
  class DecodedRecording extends EventTarget {
    constructor(element, duration) {
      super(); this.element = element; this.duration = duration;
      this.offset = 0; this.startedAt = 0; this.playing = false;
      this.ended = false; this.error = null; this.generation = 0; this._muted = false;
    }
    get currentSrc() { return this.element.querySelector('source').src; }
    get currentTime() { return this.playing ? Math.min(this.duration, this.offset + this.context.currentTime - this.startedAt) : this.offset; }
    set currentTime(value) {
      const next = Math.min(this.duration, Math.max(0, value));
      const resume = this.playing; this.stopSource(); this.offset = next;
      this.ended = false; if (resume) this.startSource();
      this.dispatchEvent(new Event('timeupdate'));
    }
    get paused() { return !this.playing; }
    get readyState() { return this.buffer ? 4 : 1; }
    get muted() { return this._muted; }
    set muted(value) { this._muted = !!value; if (this.gain) this.gain.gain.value = value ? 0 : 1; }
    stopSource() {
      const source = this.source; this.source = null; this.playing = false;
      clearInterval(this.timer);
      if (source) { source.onended = null; source.stop(); source.disconnect(); }
    }
    startSource() {
      const source = this.context.createBufferSource();
      source.buffer = this.buffer; source.connect(this.gain);
      this.source = source; this.startedAt = this.context.currentTime; this.playing = true;
      source.onended = () => {
        if (this.source !== source) return;
        this.source = null; this.playing = false; this.offset = this.duration;
        this.ended = true; clearInterval(this.timer); source.disconnect();
        this.dispatchEvent(new Event('timeupdate')); this.dispatchEvent(new Event('ended'));
      };
      source.start(0, this.offset);
      this.timer = setInterval(() => this.dispatchEvent(new Event('timeupdate')), 150);
    }
    async play() {
      if (this.playing) return;
      const generation = ++this.generation;
      this.error = null;
      this.context = sharedContext || (sharedContext = new AudioContext());
      const resumed = this.context.resume();
      if (!this.gain) { this.gain = this.context.createGain(); this.gain.gain.value = this._muted ? 0 : 1; this.gain.connect(this.context.destination); }
      try {
        if (!this.buffer) {
          if (!this.loading) this.loading = fetch(this.currentSrc).then(response => {
            if (!response.ok) throw new Error(`Audio HTTP ${response.status}`);
            return response.arrayBuffer();
          }).then(bytes => this.context.decodeAudioData(bytes)).catch(error => { this.loading = null; throw error; });
          this.buffer = await this.loading;
          this.duration = this.buffer.duration;
          this.dispatchEvent(new Event('loadedmetadata')); this.dispatchEvent(new Event('durationchange'));
        }
        await resumed;
        if (generation !== this.generation) return;
        if (this.offset >= this.duration) this.offset = 0;
        this.ended = false; this.startSource(); this.dispatchEvent(new Event('play'));
      } catch (error) { this.error = error; throw error; }
    }
    pause() {
      ++this.generation;
      const wasPlaying = this.playing;
      this.offset = this.currentTime; this.stopSource();
      if (wasPlaying) this.dispatchEvent(new Event('pause'));
    }
  }
  const audios = cards.map(card => {
    const element = card.querySelector('audio');
    const player = element.querySelector('source').type === 'audio/flac'
      ? new DecodedRecording(element, Number(card.querySelector('.seek').max)) : element;
    card.playback = player;
    return player;
  });
  let desired = null;
  let playVersion = 0;
  const clock = value => {
    const seconds = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  };
  for (const card of cards) {
    const audio = card.playback;
    const button = card.querySelector('.play');
    const slider = card.querySelector('.seek');
    const elapsed = card.querySelector('.elapsed');
    const total = card.querySelector('.total');
    const error = card.querySelector('.error');
    const title = card.dataset.title;
    let dragging = false;
    let pendingCue = null;
    const refresh = () => {
      const playing = !audio.paused && !audio.ended;
      button.textContent = playing ? 'Pause' : 'Play';
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${title}`);
      elapsed.textContent = clock(audio.currentTime);
      if (Number.isFinite(audio.duration)) {
        slider.max = String(audio.duration);
        slider.disabled = false;
        total.textContent = clock(audio.duration);
      }
      if (!dragging) slider.value = String(audio.currentTime);
      slider.setAttribute('aria-valuetext', `${clock(audio.currentTime)} of ${total.textContent}`);
    };
    const seek = seconds => {
      if (!Number.isFinite(audio.duration)) { pendingCue = seconds; return; }
      audio.currentTime = Math.min(Math.max(seconds, 0), audio.duration);
      refresh();
    };
    button.addEventListener('click', async () => {
      const version = ++playVersion;
      error.hidden = true;
      if (!audio.paused) { audio.pause(); refresh(); return; }
      desired = audio;
      audios.forEach(other => { if (other !== audio) other.pause(); });
      button.textContent = 'Loading…';
      try {
        if (audio.error && typeof audio.load === 'function') audio.load();
        await audio.play();
        if (version !== playVersion || desired !== audio) audio.pause();
      } catch (failure) {
        if (version === playVersion && failure.name !== 'AbortError') {
          error.textContent = 'Playback could not start. Try Play again, or use the download link.';
          error.hidden = false;
        }
      }
      refresh();
    });
    audio.addEventListener('play', () => {
      if (desired && desired !== audio) { audio.pause(); return; }
      desired = audio;
      audios.forEach(other => { if (other !== audio) other.pause(); });
      status.textContent = `Playing: ${title}`;
      refresh();
    });
    audio.addEventListener('pause', () => {
      if (desired === audio) status.textContent = `Paused: ${title}`;
      refresh();
    });
    audio.addEventListener('ended', () => { status.textContent = `Finished: ${title}`; refresh(); });
    audio.addEventListener('timeupdate', refresh);
    audio.addEventListener('durationchange', refresh);
    audio.addEventListener('loadedmetadata', () => {
      if (pendingCue !== null) { const seconds = pendingCue; pendingCue = null; seek(seconds); }
      refresh();
    });
    audio.addEventListener('error', () => {
      error.textContent = 'This recording could not load. Try Play again, or download the original file.';
      error.hidden = false;
      refresh();
    });
    slider.addEventListener('pointerdown', () => { dragging = true; });
    slider.addEventListener('pointerup', () => { dragging = false; });
    slider.addEventListener('pointercancel', () => { dragging = false; refresh(); });
    slider.addEventListener('input', () => seek(Number(slider.value)));
    card.querySelectorAll('[data-seek]').forEach(cue => {
      cue.addEventListener('click', () => seek(Number(cue.dataset.seek)));
    });
    card.querySelector('.transport').hidden = false;
    card.classList.add('enhanced');
    refresh();
  }
  const highlightTarget = () => {
    cards.forEach(card => card.classList.toggle('is-target', `#${card.id}` === location.hash));
  };
  window.addEventListener('hashchange', highlightTarget);
  highlightTarget();
})();
