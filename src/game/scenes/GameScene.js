import Phaser from 'phaser';
import Map from '../classes/Map';
import Player from '../classes/Player';
import Bot from '../classes/Bot';
import Stats from '../classes/Stats';
import StatsPanel from '../classes/StatsPanel';
import StatsPopup from '../classes/StatsPopup';
import { DIFFICULTY } from '../configs/bots';

const LAPS = 3;
const CARS = {
  BLUE: { sprite: 'car_blue_1', position: 'player' },
  RED: { sprite: 'car_red_1', position: 'enemy' },
}

export default class GameScene extends Phaser.Scene {
  constructor () {
    super('Game');
    this.isCountingDown = false;
    
    this.pathRecorder = [];
    this.recordTimer = 0;
    this.keyP = null;
  }

  init(data) {
    this.client = data.client || null;
    this.difficulty = data.difficulty || DIFFICULTY.MEDIUM;
    this.laps = data.laps || LAPS; 
    this.isSinglePlayer = !this.client;
  }
 
  preload() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  create () {
    this.createMap();
    this.createPlayer();
    
    if (this.isSinglePlayer) {
      this.createBot();
    }
    
    this.createStats();
    this.createStatsPanel();
    this.settingsCameras();
    this.addEvents();
    this.createCountdown();
  }

  update(time, dt) {
    if (this.isCountingDown) return;

    this.stats.update(dt);
    this.statsPanel.render();
    this.player.move();

    if (this.isSinglePlayer && this.bot) {
      this.bot.update();
    } else {
      this.sync();
    }
  }

  sync() {
    if (this.client) {
      this.client.send({
        x: this.player.car.x,
        y: this.player.car.y,
        angle: this.player.car.angle,
      });
    }
  }

  createMap() {
    this.map = new Map(this);
  }

  getCarsConfig() {
    let config = { player: CARS.BLUE, enemy: CARS.RED };

    if (this.client && !this.client.master) {
      config = { player: CARS.RED, enemy: CARS.BLUE };
    }
    return config;
  }

  createPlayer() {
    const car = this.getCarsConfig();
    this.player = new Player(this, this.map, car.player);

    if (this.client) {
      this.enemy = new Player(this, this.map, car.enemy);
      this.client.on('data', data => {
        this.enemy.car.setX(data.x);
        this.enemy.car.setY(data.y);
        this.enemy.car.setAngle(data.angle);
      });
    }
  }

  createBot() {
    this.bot = new Bot(this, this.map, CARS.RED, this.difficulty);
  }

  createStats() {
    this.stats = new Stats(this, this.laps);
  }

  createStatsPanel() {
    this.statsPanel = new StatsPanel(this, this.stats);
  }

  createStatsPopup() {
    this.statsPopup = new StatsPopup(this, this.stats);
  }

  settingsCameras() {
    this.cameras.main.setBounds(0, 0, this.map.tilemap.widthInPixels, this.map.tilemap.heightInPixels);
    this.cameras.main.startFollow(this.player.car);
  }

  addEvents() {
    this.player.car.on('lap', this.onLapComplete, this);

    this.matter.world.on('collisionactive', (event, a, b) => {
      if (b.gameObject === this.player.car && a.gameObject.frame.name === 'oil') {
        this.player.slide();
      }
    });
  }

  onLapComplete(lap) {
    this.stats.onLapComplete();

    if (this.stats.complete) {
      this.statsPanel.hidden();
      this.createStatsPopup();
    } 
  }

  createCountdown() {
    this.isCountingDown = true;
    this.countdownValue = 3;

    this.countdownText = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      this.countdownValue.toString(),
      {
        font: 'bold 120px Arial',
        fill: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
      }
    )
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setDepth(1000);

    this.animateCountdown();
  }

  animateCountdown() {
    this.tweens.add({
      targets: this.countdownText,
      scale: { from: 0.5, to: 1.5 },
      alpha: { from: 1, to: 0 },
      duration: 900,
      ease: 'Power2',
      onComplete: () => {
        if (this.countdownValue > 1) {
          this.countdownValue--;
          this.countdownText.setText(this.countdownValue.toString());
          this.countdownText.setScale(0.5);
          this.countdownText.setAlpha(1);
          this.animateCountdown();
        } else {
          this.countdownText.setText('GO!');
          this.countdownText.setColor('#00ff00');
          this.countdownText.setScale(1);
          this.countdownText.setAlpha(1);

          this.tweens.add({
            targets: this.countdownText,
            scale: { from: 1, to: 2 },
            alpha: { from: 1, to: 0 },
            duration: 500,
            ease: 'Power2',
            onComplete: () => {
              this.countdownText.destroy();
              this.isCountingDown = false;
            }
          });
        }
      }
    });
  }
}