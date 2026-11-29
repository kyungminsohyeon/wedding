class WeddingAudioPlayer {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = true;
    this.gainNode = null;
    this.melodyTimer = null;
    this.step = 0;
    this.bgmSource = null;

    this.notes = {
      'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F#4': 369.99, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
      'C#5': 554.37, 'D5': 587.33, 'E5': 659.25, 'F#5': 739.99, 'G5': 783.99, 'A5': 880.00, 'B5': 987.77,
      'D3': 146.83, 'A2': 110.00, 'B2': 123.47, 'F#2': 92.50, 'G2': 98.00, 'D2': 73.42, 'A3': 220.00
    };

    this.sequence = [
      { chord: ['D3', 'F#4', 'A4', 'D5'], melody: 'F#5', duration: 1.2 },
      { chord: ['A2', 'E4', 'A4', 'C#5'], melody: 'E5', duration: 1.2 },
      { chord: ['B2', 'D4', 'F#4', 'B4'], melody: 'D5', duration: 1.2 },
      { chord: ['F#2', 'C#4', 'F#4', 'A4'], melody: 'C#5', duration: 1.2 },
      { chord: ['G2', 'D4', 'G4', 'B4'], melody: 'B4', duration: 1.2 },
      { chord: ['D2', 'D4', 'F#4', 'A4'], melody: 'A4', duration: 1.2 },
      { chord: ['G2', 'D4', 'G4', 'B4'], melody: 'B4', duration: 1.2 },
      { chord: ['A2', 'E4', 'A4', 'C#5'], melody: 'C#5', duration: 1.2 }
    ];
  }

  initAudio() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      this.gainNode.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playTone(freq, time, duration, isMelody = false) {
    if (!this.audioCtx) return;

    const osc1 = this.audioCtx.createOscillator();
    const osc2 = this.audioCtx.createOscillator();
    const noteGain = this.audioCtx.createGain();

    osc1.type = isMelody ? 'triangle' : 'sine';
    osc2.type = 'sine';

    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2.002, time);

    const baseVol = isMelody ? 0.35 : 0.15;

    noteGain.gain.setValueAtTime(0.0001, time);
    noteGain.gain.exponentialRampToValueAtTime(baseVol, time + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(baseVol * 0.4, time + duration * 0.4);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.3);

    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(this.gainNode);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.4);
    osc2.stop(time + duration + 0.4);
  }

  playNextStep() {
    if (!this.isPlaying || !this.audioCtx) return;

    // const current = this.sequence[this.step % this.sequence.length];
    // const now = this.audioCtx.currentTime;

    // if (current.chord) {
    //   current.chord.forEach((noteName, idx) => {
    //     const freq = this.notes[noteName];
    //     if (freq) {
    //       this.playTone(freq, now + idx * 0.03, current.duration * 1.5, false);
    //     }
    //   });
    // }

    // if (current.melody && this.notes[current.melody]) {
    //   this.playTone(this.notes[current.melody], now, current.duration, true);
    // }

    // this.step++;
    // this.melodyTimer = setTimeout(() => {
    //   this.playNextStep();
    // }, current.duration * 1000);
  }

  toggle(src) {
    // this.initAudio();
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.play(src);
      return true;
    }
  }

  play(src) {
    // this.initAudio();
    this.isPlaying = true;
    this.playBackgroundMusic(src);
    // this.step = 0;
    // this.playNextStep();
    // if (this.bgmSource) {
    //   bgmSource.start();
    //   this.bgmSource = bgmSource;
    // }
  }

  stop() {
    this.isPlaying = false;
    // if (this.melodyTimer) {
    //   clearTimeout(this.melodyTimer);
    //   this.melodyTimer = null;
    // }
    if (this.bgmSource) {
      this.bgmSource.stop(); // 기존 배경음악 중지
    }
  }

  playBackgroundMusic(src) {
    this.initAudio();
    fetch(src)
      .then(response => response.arrayBuffer())
      .then(data => this.audioCtx.decodeAudioData(data))
      .then(buffer => {
        if (this.bgmSource) {
          this.bgmSource.stop(); // 기존 배경음악 중지
        }
        const bgmSource = this.audioCtx.createBufferSource();
        bgmSource.buffer = buffer;
        bgmSource.loop = true;
        bgmSource.connect(this.gainNode);
        bgmSource.start(0);
        this.bgmSource = bgmSource;
      })
      .catch(err => console.error('Error loading background music:', err));
  }

  setVolume(volume) {
    if (this.gainNode) {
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
