'use strict';

// Deferred until the guide, synthesizer and projects are available.
(function ({ t, floors, getMusicState, getExpert, isTowerTop, isBoosterHyper }) {
  // One-based BeepBox channel numbers.
  const expertTracks = { Home:[6], F0:[7], F1:[7], F2:[6], F3:[7], F4:[7], F5:[8],
    F6:[8], F7:[9], F8:[8], F9:[6], F10:[8], HYPER:[7,8] };
  if (!window.beepbox?.Synth || !window.beepbox?.Song || typeof qp2Songs === 'undefined' ||
      !Object.keys(expertTracks).every(name => qp2Songs[name])) return;

  let music = null;
  let cardPulse;
  document.addEventListener('animationstart', event => {
    if (event.animationName !== 'mod-throb') return;
    cardPulse = event.target.getAnimations().find(a => a.animationName === 'mod-throb');
  });
  document.addEventListener('animationcancel', event => {
    if (event.target === cardPulse?.effect.target && event.animationName === 'mod-throb') cardPulse = null;
  });

  function createMusic() {
    const songs = new Map();
    return new class extends beepbox.Synth {
      constructor() {
        super();
        const process = this.audioProcessCallback;
        this.audioProcessCallback = event => {
          // The playhead still points at the start of this upcoming audio buffer.
          if (cardPulse && this.playing && this.current === 'Home') {
            const period = cardPulse.effect.getTiming().duration;
            const beats = (this.playhead * this.song.beatsPerBar) % 4;
            const audible = beats * period / 4 - (event.playbackTime - this.audioCtx.currentTime) * 1000;
            const drift = audible - cardPulse.currentTime;
            const offset = drift - Math.round(drift / period) * period;
            if (Math.abs(offset) > 30) cardPulse.currentTime = (audible + period) % period;
          }
          process(event);
        };
      }
      select(name) {
        if (!songs.has(name)) songs.set(name, new beepbox.Song(qp2Songs[name]));
        // Home temporarily interrupts the game, including any pending bar-line change.
        if (name === 'Home' && this.current && this.current !== 'Home') {
          this.gameResume = { current: this.current, target: this.target,
            playhead: this.playhead, introSamples: this.introSamples };
        }
        if (this.current === 'Home' && name !== 'Home' && this.gameResume) {
          const resume = this.gameResume;
          this.gameResume = null;
          if (name === resume.current) {
            this.target = name;
            this.resetEffects();
            this.current = resume.current;
            this.setSong(songs.get(this.current));
            this.playhead = resume.playhead;
            this.introSamples = resume.introSamples;
            this.applyTrackMix();
            updateMusicTheme(this.current);
            return;
          }
        }
        this.target = name;
        const switchHome = name !== this.current && (name === 'Home' || this.current === 'Home');
        if (switchHome || (!this.playing && name !== this.current)) this.startSong();
        else this.applyTrackMix();
      }
      applyTrackMix() {
        if (this.current === 'Home') {
          const channels = this.song.channels;
          const mute = isTowerTop();
          if (channels.length === 13) {
            const hyper = isBoosterHyper();
            for (const n of [2, 5]) channels[n - 1].muted = hyper;
            for (const n of [8, 9]) channels[n - 1].muted = !hyper;
            for (const n of [7, 11, 12, 13]) channels[n - 1].muted = mute;
          } else {
            for (const channel of channels.slice(-4)) channel.muted = mute;
          }
        }
        const expert = this.current === 'Home' ? getExpert() : getMusicState()?.expert;
        for (const n of expertTracks[this.current]) this.song.channels[n - 1].muted = !expert;
      }
      startSong() {
        this.resetEffects();
        this.current = this.target;
        updateMusicTheme(this.current);
        this.setSong(songs.get(this.current));
        this.snapToStart();
        this.introSamples = 0;
        if (this.current === 'F0') {
          // Tracks 1 and 5 always play. Pick one from each pair once per start.
          for (const [a, b] of [[2, 3], [4, 6]]) {
            const playFirst = Math.random() < 0.5;
            this.song.channels[a - 1].muted = !playFirst;
            this.song.channels[b - 1].muted = playFirst;
          }
        } else if (this.current === 'F1') {
          // Six four-beat pickups occupy the first three eight-beat bars.
          this.playhead = Math.floor(Math.random() * 6) / 2;
          // null = pending; play() hasn't necessarily opened the audio device yet.
          this.introSamples = null;
        } else if (this.current === 'HYPER') {
          // The first half-block is one second of silence.
          this.playhead = 0.5;
        }
        this.applyTrackMix();
      }
      // Each BeepBox block contains two musical bars. Switch at the next half-block boundary.
      synthesize(left, right, count, playing) {
        if (playing && this.introSamples === null) this.introSamples = Math.ceil(this.getSamplesPerBar() / 2);
        if (playing && (this.introSamples || this.target !== this.current)) {
          const split = this.introSamples || Math.ceil((0.5 - this.playhead % 0.5) * this.getSamplesPerBar());
          if (split <= count) {
            super.synthesize(left.subarray(0, split), right.subarray(0, split), split, true);
            if (this.target !== this.current) this.startSong();
            else {
              this.introSamples = 0;
              this.playhead = this.song.loopStart;
            }
            if (split < count) this.synthesize(left.subarray(split), right.subarray(split), count - split, true);
            return;
          }
          if (this.introSamples) this.introSamples -= count;
        }
        super.synthesize(left, right, count, playing);
      }
    }();
  }
  const musicButton = document.querySelector('.book-music');
  const musicVolume = document.getElementById('music-volume');
  const musicControl = musicButton.closest('.music-control');
  let lastVolume = 62;
  let selectedMusic = 'Home';
  function updateMusicTheme(name) {
    const rainbow = name === 'HYPER' || (name === 'Home' && isBoosterHyper());
    if (musicButton.dataset.song === name && musicControl.classList.contains('hyper') === rainbow) return;
    musicButton.dataset.song = name;
    musicControl.classList.toggle('hyper', rainbow);
    if (rainbow) musicControl.style.removeProperty('--music-color');
    else {
      const floor = name === 'Home' ? floors.length : Math.max(1, Number(name.slice(1)));
      musicControl.style.setProperty('--music-color', floors[floor - 1][4]);
    }
  }
  function syncMusic(home) {
    const live = getMusicState();
    selectedMusic = home ? 'Home' : !live ? 'F0' : live.hyper ? 'HYPER' : 'F' + live.floor;
    if (music?.playing) music.select(selectedMusic);
    updateMusicButton();
  }
  function updateMusicButton() {
    const on = !!music?.playing;
    const homePlaying = on && music.current === 'Home';
    document.documentElement.classList.toggle('home-playing', homePlaying);
    if (!homePlaying) cardPulse = null;
    musicVolume.setAttribute('aria-label', t('Music volume', '音乐音量'));
    updateMusicTheme(on ? music.current : selectedMusic);
    musicButton.setAttribute('aria-pressed', String(on));
    musicButton.setAttribute('aria-label', on ? t('Pause music', '暂停音乐') : music?.current === selectedMusic ? t('Resume music', '继续播放') : t('Play music', '播放音乐'));
  }
  function setMusicVolume(percent) {
    musicVolume.value = percent;
    musicControl.style.setProperty('--volume', `${percent}%`);
    musicVolume.nextElementSibling.textContent = `${percent}%`;
    if (percent === 0) {
      music?.pause();
    } else {
      lastVolume = percent;
      music ??= createMusic();
      music.volume = percent / 100;
      if (!music.playing) {
        music.select(selectedMusic);
        music.play();
      }
    }
    updateMusicButton();
  }
  musicButton.onclick = () => setMusicVolume(music?.playing ? 0 : lastVolume);
  musicVolume.oninput = () => setMusicVolume(musicVolume.valueAsNumber);

  musicPlayer = { sync: syncMusic, applyTrackMix() {
    music?.applyTrackMix();
    updateMusicTheme(music?.playing ? music.current : selectedMusic);
  } };
  syncMusic(musicHome);
  musicControl.hidden = false;
})({ t, floors, getMusicState: () => lab?.musicState(), getExpert: () => booster.expert,
  isTowerTop: () => floorAt(altitude) === 9,
  isBoosterHyper: () => booster.hyper });
