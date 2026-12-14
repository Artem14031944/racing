import { Scene } from 'phaser';

export default class BootScene extends Scene {
  constructor () {
    super('Boot');
  }

  preload () {
    this.load.image('bg', 'assets/bg.png');
  }

  create () {
    this.scene.start('Preloader');
  }
}
