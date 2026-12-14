export default class StartScene {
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