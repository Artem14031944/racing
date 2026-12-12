import { Scene } from 'phaser';
import Map from '../classes/Map';
import Player from '../classes/Player';

export class Game extends Scene {
  constructor () {
    super('Game');
  }

  preload() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  create () {
    this.createMap();
    this.createPlayer();
    this.settingsCameras();
  }

  update() {
    this.player.move();
  }

  createMap() {
    this.map = new Map(this);
  }

  createPlayer() {
   this.player = new Player(this, this.map);
  }

  settingsCameras() {
    this.cameras.main.setBounds(0, 0, this.map.tilemap.widthInPixels, this.map.tilemap.heightInPixels);
    this.cameras.main.startFollow(this.player.car);
  }
}
