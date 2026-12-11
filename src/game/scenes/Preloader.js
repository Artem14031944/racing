import { Scene } from 'phaser';
import LoadingBar from '../classes/LoadingBar';

export class Preloader extends Scene {
  constructor () {
    super('Preloader');
  }

  init () {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
    this.loadingBar = new LoadingBar(this);
  }

  preload () {
    // this.load.setPath('assets');
  }

  create () {
    // this.scene.start('MainMenu');
  }
}
