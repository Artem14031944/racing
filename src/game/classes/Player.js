import Phaser from 'phaser';
import { CAR_PHYSICS, DIRECTIONS, TURNS } from '../configs/player';
export default class Player {
  constructor(scene, map, config) {
    this.scene = scene;
    this.map = map;
    this.config = config;

    this.init();
    this.create(config);

    this._velocity = 0;
    this.checkpoint = 0;
  }

  init() {
    this.cursors = this.scene.input.keyboard.createCursorKeys();
  }

  create(config) {
    this.createCar(config);
  }

  createCar(config) {
    const { x, y } = this.map.getPlayerPosition();

    this.car = this.scene.matter.add.sprite(x, y, 'objects', config.sprite);
    this.car.setFixedRotation(true);
    this.car.setFrictionAir(0);
  }

  get direction() {
    if (this.cursors.up.isDown) return DIRECTIONS.FORWARD;
    if (this.cursors.down.isDown) return DIRECTIONS.BACKWARD;
    return DIRECTIONS.NONE;
  }

  get velocity() {
    const speed = Math.abs(this._velocity);
    const max = this.getMaxSpeed();

    if (this.direction !== DIRECTIONS.NONE) {
      if (speed < max) {
        this._velocity += CAR_PHYSICS.ACCELERATION * Math.sign(this.direction);
      } else {
        this._velocity = max * Math.sign(this.direction);
      }
    } else {
      if (speed > 0) {
        this._velocity -= CAR_PHYSICS.DECELERATION * Math.sign(this._velocity);
        if (Math.abs(this._velocity) < 0.1) this._velocity = 0;
      }
    }

    return this._velocity;
  }

  get turn() {
    if (this.cursors.left.isDown) return TURNS.LEFT;
    if (this.cursors.right.isDown) return TURNS.RIGHT;
    return TURNS.NONE;
  }

  get rotation() {
    if (Math.abs(this._velocity) > 0.5) {
      const turnDirection = this._velocity < 0 ? -1 : 1;
      return this.car.rotation + (this.turn * CAR_PHYSICS.TURN_SPEED * turnDirection);
    }
    return this.car.rotation;
  }

  getVelocityFromAngle() {
    const vec2 = new Phaser.Math.Vector2();

    return vec2.setToPolar(this.car.rotation - Math.PI / 2, this.velocity);
  }

  getMaxSpeed() {
    return CAR_PHYSICS.MAX_SPEED * this.map.getTileFriction(this.car);
  }

  move() {
    this.car.setRotation(this.rotation);

    const currentVelX = this.car.body.velocity.x;
    const currentVelY = this.car.body.velocity.y;

    const { x: desiredX, y: desiredY } = this.getVelocityFromAngle();

    const tileFriction = this.map.getTileFriction(this.car);
    const currentGrip = tileFriction >= 0.9 ? CAR_PHYSICS.GRIP_ASPHALT : CAR_PHYSICS.GRIP_OFFROAD;

    const newX = Phaser.Math.Linear(currentVelX, desiredX, currentGrip);
    const newY = Phaser.Math.Linear(currentVelY, desiredY, currentGrip);

    this.car.setVelocity(newX, newY);

    this.checkPositions();
  }

  slide() {}

  checkPositions() {
    const checkpoint = this.map.getCheckpoint(this.car);
    if (checkpoint) {
      this.onCheckpoint(checkpoint);
    } 
  }

  onCheckpoint(checkpoint) {
    if (checkpoint === 1 && this.checkpoint === this.map.checkpoints.length) {
      this.checkpoint = 1;
      this.car.emit('lap');
    } else if (checkpoint === this.checkpoint + 1) {
      ++this.checkpoint;
    }
  }
}