export default class Stats {
  constructor(scene, laps) {
    this.scene = scene;
    this.laps = laps;

  }

  get complete() {
    return false;
  }

  onLapComplete() {}

  update(dt) {}
}