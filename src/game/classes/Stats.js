export default class Stats {
  constructor(scene, laps) {
    this.scene = scene;
    this.laps = laps;

    this.lap = 1;
    this.time = 0;
    this.timeCurrentLap = 0;
    this.timeBestLap = 0;
    this.timeLastLap = 0;
  }

  get complete() {
    return this.lap > this.laps;
  }

  onLapComplete() {
    ++this.lap;

    if (this.timeLastLap === 0 || this.timeCurrentLap < this.timeBestLap) {
      this.timeBestLap = this.timeCurrentLap;
    }

    this.timeLastLap = this.timeCurrentLap;
    this.timeCurrentLap = 0;
  }

  update(dt) {
    if (!this.complete) {
      const time = dt / 1000;

      this.time += time;
      this.timeCurrentLap += time;
    }
  }
}