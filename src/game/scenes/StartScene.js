import Phaser from 'phaser';
import Client from '../classes/Client';

export default class StartScene extends Phaser.Scene {
  constructor() {
    super('Start')
  }

  create() {
    this.createBack();
    this.createButtons();
    this.setEvents();
  }

  createBack() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  createButtons() {
    const style = { 
      font: 'bold 46px Arial', 
      fill: '#FAFAD2'
    };

    this.button1 = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY - 50,
      'ONE PLAYER',
      style
    )
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true });

    this.button2 = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 50,
      'TWO PLAYER',
      style
    )
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true });
  }

  setEvents() {
    this.button1.on('pointerover', () => {
      this.button1.setStyle({ fill: '#ffffff' });
    });
    
    this.button1.on('pointerout', () => {
      this.button1.setStyle({ fill: '#FAFAD2' });
    });

    this.button2.on('pointerover', () => {
      this.button2.setStyle({ fill: '#ffffff' });
    });
    
    this.button2.on('pointerout', () => {
      this.button2.setStyle({ fill: '#FAFAD2' });
    });

    this.button1.on('pointerdown', this.startGame, this);
    this.button2.on('pointerdown', this.requestGame, this);
  }

  startGame() {
    this.scene.start('Game', { client: this.client });
  }

  requestGame() {
    this.client = new Client();
    this.client.init();
    this.client.on('game', this.startGame, this);
  }
}