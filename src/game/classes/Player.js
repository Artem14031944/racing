export default class Player {
  constructor(scene, map) {
    this.scene = scene;
    this.map = map;

    this.create();
  }

  create() {
    this.createCar();
  }

  createCar() {
    const { x, y } = this.map.getPlayerPosition();

    this.car = this.scene.matter.add.sprite(x, y, 'objects', 'car_blue_1');
  }
}