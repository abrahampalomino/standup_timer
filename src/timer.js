const EventEmitter = require('events');

const STATES = { IDLE: 'idle', RUNNING: 'running', PAUSED: 'paused', ALARMED: 'alarmed' };

class Timer extends EventEmitter {
  constructor(durationMinutes) {
    super();
    this.durationMs = durationMinutes * 60 * 1000;
    this.remainingMs = this.durationMs;
    this.state = STATES.IDLE;
    this.interval = null;
  }

  start() {
    if (this.state === STATES.RUNNING || this.state === STATES.ALARMED) return;
    this.state = STATES.RUNNING;
    this._clearInterval();
    this.interval = setInterval(() => this._tick(), 1000);
    this.emit('stateChange', this.state);
  }

  pause() {
    if (this.state !== STATES.RUNNING) return;
    this.state = STATES.PAUSED;
    this._clearInterval();
    this.emit('stateChange', this.state);
  }

  reset() {
    this._clearInterval();
    this.remainingMs = this.durationMs;
    this.state = STATES.IDLE;
    this.emit('tick', this.remainingMs);
    this.emit('stateChange', this.state);
  }

  setDuration(minutes) {
    this.durationMs = minutes * 60 * 1000;
    if (this.state === STATES.IDLE) {
      this.remainingMs = this.durationMs;
      this.emit('tick', this.remainingMs);
    }
  }

  _tick() {
    this.remainingMs -= 1000;
    if (this.remainingMs <= 0) {
      this.remainingMs = 0;
      this._clearInterval();
      this.emit('tick', this.remainingMs);
      this.state = STATES.ALARMED;
      this.emit('stateChange', this.state);
      this.emit('alarm');
      this.remainingMs = this.durationMs;
      this.state = STATES.IDLE;
      this.emit('tick', this.remainingMs);
      this.emit('stateChange', this.state);
      return;
    }
    this.emit('tick', this.remainingMs);
  }

  _clearInterval() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

module.exports = { Timer, STATES };
