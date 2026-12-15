import { Scene } from 'phaser';

export default class GameOverScene extends Scene {
  constructor () {
    super('GameOver');
  }

  create () {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }
}
