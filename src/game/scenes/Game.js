import { Scene } from 'phaser';
import Map from '../classes/Map';
import Player from '../classes/Player';
import Stats from '../classes/Stats';

const LAPS = 3;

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
    this.createStats();
    this.settingsCameras();
    this.addEvents();
  }

  update(time, dt) {
    this.stats.update(dt);
    this.player.move();
  }

  createMap() {
    this.map = new Map(this);
  }

  createPlayer() {
   this.player = new Player(this, this.map);
  }

  createStats() {
    this.stats = new Stats(this, LAPS)
  }

  settingsCameras() {
    this.cameras.main.setBounds(0, 0, this.map.tilemap.widthInPixels, this.map.tilemap.heightInPixels);
    this.cameras.main.startFollow(this.player.car);
  }

  onLapComplete(lap) {
    this.stats.onLapComplete();

    if (this.stats.complete) {
      this.scene.restart();
    }
  }

  addEvents() {
    this.player.car.on('lap', this.onLapComplete, this);

    this.matter.world.on('collisionactive', (event, a, b) => {
      if (b.gameObject === this.player.car && a.gameObject.frame.name === 'oil') {
        this.player.slide();
      }
    });
  }
}
