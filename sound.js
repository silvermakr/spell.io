/* ==========================================================================
   SPELL.IO SYNTHESIZED SOUND EFFECTS (WEB AUDIO API)
   ========================================================================== */

class SoundManager {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (this.ctx) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        } catch (e) {
            console.warn("Web Audio API не підтримується цим браузером.");
        }
    }

    resume() {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    createOscillator(type, freq, duration, gainStart) {
        if (!this.ctx || this.muted) return null;
        
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gainNode.gain.setValueAtTime(gainStart, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        return { osc, gainNode };
    }

    // 1. Базова іскра (швидкий спад частоти)
    playShot() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, time);
        osc.frequency.exponentialRampToValueAtTime(150, time + 0.15);
        
        gainNode.gain.setValueAtTime(0.1, time);
        gainNode.gain.linearRampToValueAtTime(0.001, time + 0.15);
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.16);
    }

    // 2. Влучання по ворогу (короткий глухий звук)
    playHit() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, time);
        osc.frequency.linearRampToValueAtTime(40, time + 0.1);
        
        gainNode.gain.setValueAtTime(0.15, time);
        gainNode.gain.linearRampToValueAtTime(0.001, time + 0.1);
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.11);
    }

    // 3. Вогняний вибух (глибокий шум і гуркіт)
    playExplosion() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const duration = 0.5;
        
        // Створення білого шуму для вибуху
        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        
        // Фільтр для зрізу високих частот (щоб вибух був глухим)
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, time);
        filter.frequency.exponentialRampToValueAtTime(100, time + duration);
        
        const gainNode = this.ctx.createGain();
        gainNode.gain.setValueAtTime(0.2, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
        
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        // Додатковий низькочастотний гул
        const subOsc = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        subOsc.type = 'sawtooth';
        subOsc.frequency.setValueAtTime(100, time);
        subOsc.frequency.linearRampToValueAtTime(30, time + 0.3);
        
        subGain.gain.setValueAtTime(0.15, time);
        subGain.gain.linearRampToValueAtTime(0.001, time + 0.3);
        
        subOsc.connect(subGain);
        subGain.connect(this.ctx.destination);
        
        noise.start(time);
        noise.stop(time + duration);
        
        subOsc.start(time);
        subOsc.stop(time + 0.31);
    }

    // 4. Створення кам'яної стіни (важкий кам'яний звук)
    playWall() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(90, time);
        osc.frequency.setValueAtTime(130, time + 0.1);
        osc.frequency.setValueAtTime(70, time + 0.2);
        
        gainNode.gain.setValueAtTime(0.15, time);
        gainNode.gain.linearRampToValueAtTime(0.001, time + 0.3);
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.3);
    }

    // 5. Порив вітру (повітряний шум)
    playWind() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const duration = 0.4;
        
        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(300, time);
        filter.frequency.exponentialRampToValueAtTime(1200, time + 0.2);
        filter.frequency.exponentialRampToValueAtTime(200, time + duration);
        filter.Q.setValueAtTime(3, time);
        
        const gainNode = this.ctx.createGain();
        gainNode.gain.setValueAtTime(0.2, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
        
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        noise.start(time);
        noise.stop(time + duration);
    }

    // 6. Заморожування (кришталевий дзвін)
    playFreeze() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        
        // Два дзвінких генератора для металевого/крижаного ефекту
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(1200, time);
        osc1.frequency.linearRampToValueAtTime(1800, time + 0.4);
        
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1700, time);
        osc2.frequency.linearRampToValueAtTime(1400, time + 0.4);
        
        gainNode.gain.setValueAtTime(0.08, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
        
        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + 0.41);
        osc2.stop(time + 0.41);
    }

    // 7. Збір кристалу досвіду (дзвіночок)
    playGem() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, time); // Нота А5
        osc.frequency.setValueAtTime(1320, time + 0.08); // Квінта E6
        
        gainNode.gain.setValueAtTime(0.05, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.21);
    }

    // 8. Перехід на новий рівень (мажорний акорд)
    playLevelUp() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time + idx * 0.08);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.5, time + idx * 0.08 + 0.3);
            
            gainNode.gain.setValueAtTime(0.06, time + idx * 0.08);
            gainNode.gain.exponentialRampToValueAtTime(0.001, time + idx * 0.08 + 0.35);
            
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);
            
            osc.start(time + idx * 0.08);
            osc.stop(time + idx * 0.08 + 0.36);
        });
    }

    // 9. Перемога в матчі (урочиста мелодія)
    playWin() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const notes = [
            { f: 523.25, d: 0.1 }, // C5
            { f: 587.33, d: 0.1 }, // D5
            { f: 659.25, d: 0.1 }, // E5
            { f: 783.99, d: 0.15 }, // G5
            { f: 659.25, d: 0.1 }, // E5
            { f: 783.99, d: 0.3 }  // G5 (довга)
        ];
        
        let curTime = time;
        notes.forEach(note => {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(note.f, curTime);
            
            gainNode.gain.setValueAtTime(0.08, curTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, curTime + note.d);
            
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);
            
            osc.start(curTime);
            osc.stop(curTime + note.d + 0.01);
            
            curTime += note.d * 1.1;
        });
    }

    // 10. Поразка/падіння (сумний низхідний мотив)
    playLose() {
        this.resume();
        if (!this.ctx || this.muted) return;

        const time = this.ctx.currentTime;
        const notes = [
            { f: 392.00, d: 0.15 }, // G4
            { f: 349.23, d: 0.15 }, // F4
            { f: 311.13, d: 0.15 }, // Eb4
            { f: 246.94, d: 0.4 }   // B3
        ];
        
        let curTime = time;
        notes.forEach(note => {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(note.f, curTime);
            osc.frequency.linearRampToValueAtTime(note.f - 20, curTime + note.d);
            
            gainNode.gain.setValueAtTime(0.08, curTime);
            gainNode.gain.linearRampToValueAtTime(0.001, curTime + note.d);
            
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);
            
            osc.start(curTime);
            osc.stop(curTime + note.d + 0.01);
            
            curTime += note.d * 1.15;
        });
    }
}

// Global Sound Instance
const sound = new SoundManager();
