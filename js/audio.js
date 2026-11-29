/**
 * Wedding BGM Engine
 * HTML5 Audio 기반으로 모바일 및 데스크톱 브라우저에서 가장 안정적이고 즉각적인 배경음악 재생을 지원합니다.
 */
class WeddingAudioPlayer {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.bgmSrc = 'assets/bgm.mp3';
    this._initAudioElement();
  }

  _initAudioElement() {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.src = this.bgmSrc;
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0.5;

      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this._updateUiState(true);
      });

      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this._updateUiState(false);
      });

      this.audio.addEventListener('ended', () => {
        this.isPlaying = false;
        this._updateUiState(false);
      });
    }
  }

  _updateUiState(playing) {
    const bgmBtn = document.getElementById('bgmBtn');
    if (!bgmBtn) return;
    const currentLang = document.documentElement.getAttribute('lang') || 'ko';
    const labelText = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[currentLang])
      ? (playing ? TRANSLATIONS[currentLang].bgmOn : TRANSLATIONS[currentLang].bgmOff)
      : (playing ? 'BGM ON' : 'BGM');

    if (playing) {
      bgmBtn.classList.add('playing');
    } else {
      bgmBtn.classList.remove('playing');
    }
    const labelEl = bgmBtn.querySelector('.bgm-label');
    if (labelEl) labelEl.textContent = labelText;
  }

  play(src) {
    if (src && this.audio && this.audio.src !== src) {
      this.bgmSrc = src;
      this.audio.src = src;
    }
    this._initAudioElement();

    const promise = this.audio.play();
    if (promise !== undefined) {
      return promise
        .then(() => {
          this.isPlaying = true;
          this._updateUiState(true);
          return true;
        })
        .catch(err => {
          console.warn('Audio play prevented or waiting for interaction:', err);
          this.isPlaying = false;
          this._updateUiState(false);
          return false;
        });
    }
    this.isPlaying = true;
    this._updateUiState(true);
    return Promise.resolve(true);
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
      this._updateUiState(false);
    }
  }

  toggle(src) {
    if (this.audio && !this.audio.paused) {
      this.stop();
      return false;
    } else {
      this.play(src);
      return true;
    }
  }

  setVolume(volume) {
    if (this.audio) {
      this.audio.volume = Math.max(0, Math.min(1, volume));
    }
  }
}

window.weddingAudio = new WeddingAudioPlayer();
