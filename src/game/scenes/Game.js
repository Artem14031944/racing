import { Scene } from 'phaser';

export class Game extends Scene {
  constructor () {
    super('Game');
  }

  preload() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  create () {
    
  }
}
