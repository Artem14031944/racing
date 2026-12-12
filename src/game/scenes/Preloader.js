import { Scene } from 'phaser';
import LoadingBar from '../classes/LoadingBar';

export class Preloader extends Scene {
  constructor () {
    super('Preloader');
  }

  init () {}

  preload () {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
    this.loadingBar = new LoadingBar(this);


    this.load.setPath('assets');

    this.load.spritesheet('tileset', 'tileset.png', {
      frameWidth: 64,
      frameHeight: 64,
    });

    this.load.tilemapTiledJSON('tilemap', 'tilemap.json');
  }

  create () {
    this.scene.start('Game');
  }
}
