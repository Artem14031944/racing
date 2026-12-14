import { Scene } from 'phaser';
import LoadingBar from '../classes/LoadingBar';

export default class PreloaderScene extends Scene {
  constructor () {
    super('Preloader');
  }

  preload () {
    this.createBack();
    this.creteLoadingBar();
    this.loadAssets();
  }

  createBack() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  creteLoadingBar() {
    this.loadingBar = new LoadingBar(this);
  }

  loadAssets() {
    this.load.setPath('assets');

    this.load.spritesheet('tileset', 'tileset.png', { frameWidth: 64, frameHeight: 64 });
    this.load.tilemapTiledJSON('tilemap', 'tilemap.json');
    this.load.atlas('objects', 'objects.png', 'objects.json');
  }

  create () {
    this.scene.start('Start');
  }
}
