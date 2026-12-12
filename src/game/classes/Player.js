import Phaser from 'phaser';

const DIRECTIONS = Object.freeze({
  BACKWARD: -1,
  NONE: 0,
  FORWARD: 1,
});

const SPEED = 10;

export default class Player {
  constructor(scene, map) {
    this.scene = scene;
    this.map = map;

    this.init();
    this.create();
  }

  init() {
    this.cursors = this.scene.input.keyboard.createCursorKeys();
  }

  create() {
    this.createCar();
  }

  createCar() {
    const { x, y } = this.map.getPlayerPosition();

    this.car = this.scene.matter.add.sprite(x, y, 'objects', 'car_blue_1');
  }

  get direction() {
    let direction = DIRECTIONS.NONE;

    if (this.cursors.up.isDown) { 
      direction = DIRECTIONS.FORWARD;
    } else if (this.cursors.down.isDown) { 
      direction = DIRECTIONS.BACKWARD;
    } 

    return direction;
  }

  get velocity() {
    return this.direction * SPEED;
  }

  getVelocityFromAngle() {
    const vec2 = new Phaser.Math.Vector2();
    
    return vec2.setToPolar(this.car.rotation - Math.PI/2, this.velocity);
  }

  move() {
    const { x, y } = this.getVelocityFromAngle();

    this.car.setVelocity(x, y);
  }
}