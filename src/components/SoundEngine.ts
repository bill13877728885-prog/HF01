/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundEngine {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    // Resume if suspended (browser security restriction)
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // A generic tone generator
  private playTone(freq: number, type: OscillatorType, duration: number, delay = 0) {
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      // Envelope: start silent, quick attack, decay
      gain.gain.setValueAtTime(0, this.ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + delay + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch (e) {
      console.warn("Sound play failed", e);
    }
  }

  // Play satisfying success ding-ding!
  public playMatchSuccess() {
    // Two high notes in quick succession (e.g., E5 then A5)
    this.playTone(659.25, 'triangle', 0.2, 0); // E5
    this.playTone(880.00, 'triangle', 0.4, 0.08); // A5
  }

  // Play a disappointed bzz-boing!
  public playMatchFailure() {
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      // Pitch slide down (boing effect)
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch (e) {
      console.warn("Sound play failed", e);
    }
  }

  // Play click feedback
  public playClick() {
    this.playTone(523.25, 'sine', 0.08, 0); // C5
  }

  // Level Success Fanfare!
  public playLevelCompleted() {
    // Arpeggio: C5 -> E5 -> G5 -> C6!
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      this.playTone(freq, 'triangle', 0.3, i * 0.12);
    });
    // Add a lingering rich fifth note
    this.playTone(1318.51, 'triangle', 0.6, 0.48); // E6
  }

  // Pronounce spelling sounds or speak word (Optional Speech Synthesis fallback)
  public speak(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // stop current speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85; // slightly slower for third graders
      window.speechSynthesis.speak(utterance);
    }
  }
}

export const sounds = new SoundEngine();
export default sounds;
