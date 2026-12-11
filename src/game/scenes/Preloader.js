import { Scene } from 'phaser';

export class Preloader extends Scene {
  constructor () {
    super('Preloader');
  }

  init () {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  preload () {
    // this.load.setPath('assets');
  }

  create () {
    // this.scene.start('MainMenu');
  }
}
