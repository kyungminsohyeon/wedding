class WeddingAudioPlayer {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.gainNode = null;
    this.audioBuffer = null;
    this.bgmSource = null;
    this.bgmSrc = 'assets/bgm.mp3';
    this.isLoading = false;
  }

  initAudio() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      this.gainNode.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      return this.audioCtx.resume();
    }
    return Promise.resolve();
  }

  loadAudioBuffer(src) {
    if (src) this.bgmSrc = src;
    if (this.audioBuffer) return Promise.resolve(this.audioBuffer);
    if (this.isLoading) return Promise.resolve(null);

    this.isLoading = true;
    return fetch(this.bgmSrc)
      .then(response => response.arrayBuffer())
      .then(data => {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!this.audioCtx) {
          this.audioCtx = new AudioContext();
          this.gainNode = this.audioCtx.createGain();
          this.gainNode.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
          this.gainNode.connect(this.audioCtx.destination);
        }
        return this.audioCtx.decodeAudioData(data);
      })
      .then(buffer => {
        this.audioBuffer = buffer;
        this.isLoading = false;
        return buffer;
      })
      .catch(err => {
        this.isLoading = false;
        console.error('Error loading background music:', err);
      });
  }

  toggle(src) {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.play(src);
      return true;
    }
  }

  play(src) {
    if (src) this.bgmSrc = src;
    this.isPlaying = true;

    this.initAudio().then(() => {
      if (this.audioBuffer) {
        this._startSource();
      } else {
        this.loadAudioBuffer(this.bgmSrc).then(buffer => {
          if (this.isPlaying && buffer) {
            this._startSource();
          }
        });
      }
    });
  }

  _startSource() {
    if (!this.audioBuffer || !this.audioCtx || !this.isPlaying) return;
    if (this.bgmSource) {
      try { this.bgmSource.stop(); } catch (e) {}
    }
    this.bgmSource = this.audioCtx.createBufferSource();
    this.bgmSource.buffer = this.audioBuffer;
    this.bgmSource.loop = true;
    this.bgmSource.connect(this.gainNode);
    this.bgmSource.start(0);
  }

  stop() {
    this.isPlaying = false;
    if (this.bgmSource) {
      try {
        this.bgmSource.stop();
      } catch (e) {}
      this.bgmSource = null;
    }
  }

  setVolume(volume) {
    if (this.gainNode && this.audioCtx) {
      this.gainNode.gain.setValueAtTime(volume, this.audioCtx.currentTime);
    }
  }

  destroy() {
    this.stop();
    if (this.audioCtx) {
      this.audioCtx.close();
      this.audioCtx = null;
    }
  }
}

window.weddingAudio = new WeddingAudioPlayer();
