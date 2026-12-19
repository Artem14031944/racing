import { formatTime } from '../utils/formatTime';

export default class StatsPanel {
  constructor(scene, stats) {
    this.scene = scene;
    this.stats = stats;

    this.create();
  }

  create() {
    const style = {
      font: '24px Arial',
      fill: '#ffffff',
    };

    this.laps = this.scene.add.text(10, 10, `Laps: ${this.stats.lap}/${this.stats.laps}`, style).setScrollFactor(0);
    this.time = this.scene.add.text(10, 50, 'Time: 00:00.00', style).setScrollFactor(0);
    this.timeCurrentLap = this.scene.add.text(10, 90, 'Lap time: 00:00.00', style).setScrollFactor(0);
    this.timeBestLap = this.scene.add.text(10, 130, 'Best lap: 00:00.00', style).setScrollFactor(0);
  }

  render() {
    this.laps.setText(`Laps: ${this.stats.lap}/${this.stats.laps}`);
    this.time.setText(`Time: ${formatTime(this.stats.time)}`);
    this.timeCurrentLap.setText(`Lap time: ${formatTime(this.stats.timeCurrentLap)}`);
    this.timeBestLap.setText(`Best lap: ${formatTime(this.stats.timeBestLap)}`);
  }
}