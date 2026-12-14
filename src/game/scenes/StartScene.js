import Phaser from 'phaser';
export default class StartScene extends Phaser.Scene {
  constructor(scene) {
    this.scene = scene;

    this.create();
  }

  create() {
    this.createBackground();
    this.createButtons();
    this.setEvents();
  }

  createBackground() {}

  createButtons() {}

  setEvents() {}
}