import { Scene } from 'phaser';
import Map from '../classes/Map';

export class Game extends Scene {
  constructor () {
    super('Game');
  }

  preload() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  create () {
    this.map = new Map(this);
  }
}
