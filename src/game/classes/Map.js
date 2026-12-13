import Phaser from 'phaser';

const LAYER_LIST = ['grass', 'road', 'sand', 'ground'];

const GRASS_FRICTION = 0.3;
const ROAD_FRICTION = {
  road: 1,
  sand: 0.5,
  ground: 0.4,
};

export default class Map {
  
  constructor(scene) {
    this.scene = scene;
    this.init();
    this.create();
  }

  init() {
    this.tilemap = this.scene.make.tilemap({ key: 'tilemap' });
    this.tileset = this.tilemap.addTilesetImage('tileset', 'tileset', 64, 64, 0, 1);
  }

  create() {
    this.createLayers();
    this.createCollision();
    this.createCheckpoints();
    this.crateOils();
  }

  createLayers() {
    LAYER_LIST.forEach((item) => (
      this.tilemap.createLayer(item, this.tileset)
    ));
  }

  createCollision() {
    this.tilemap.findObject('collisions', collision => {
      const { x, y, width, height, name } = collision;
      const sprite = this.scene.matter.add.sprite(x + width /2, y - height / 2, 'objects', name);
      sprite.setStatic(true);
    });
  }

  crateOils() {
    this.tilemap.findObject('oils', oil => {
      const { x, y, width, height, name } = oil;
      const sprite = this.scene.matter.add.sprite(x + width /2, y - height / 2, 'objects', name);
      sprite.setStatic(true);
      sprite.setSensor(true);
    });
  }

  getPlayerPosition() {
    const name = 'player';

    return this.tilemap.findObject(name, position => {
      return position.name === name;
    });
  }

  getTileFriction(car) {
    for (let road in ROAD_FRICTION) {
      const { x, y } = car;

      let tile = this.tilemap.getTileAtWorldXY(x, y, false, this.scene.cameras.main, road);

      if (tile) {
        return ROAD_FRICTION[road];
      }
    }

    return GRASS_FRICTION;
  }

  createCheckpoints() {
    this.checkpoints = [];

    this.tilemap.findObject('checkpoints', checkpoint => {
      const { x, y, width, height, properties } = checkpoint;

      let rectangle = new Phaser.Geom.Rectangle(x, y, width, height);
      rectangle.index = properties?.find(property => property.name === 'value').value;

      this.checkpoints.push(rectangle);
    });
  }

  getCheckpoint(car) {
    const checkpoint = this.checkpoints.find(checkP => checkP.contains(car.x, car.y));

    return checkpoint ? parseInt(checkpoint.index) : false;
  }
} 