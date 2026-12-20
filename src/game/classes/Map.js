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
    
    this.layers = {}; 
    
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
  }

  createLayers() {
    LAYER_LIST.forEach((item) => {
      this.layers[item] = this.tilemap.createLayer(item, this.tileset);
    });
  }

  createCollision() {
    const objectLayer = this.tilemap.getObjectLayer('collisions');
    if (!objectLayer) return;

    objectLayer.objects.forEach(collision => {
      const { x, y, width, height, name } = collision;
      const sprite = this.scene.matter.add.sprite(x + width / 2, y - height / 2, 'objects', name);
      sprite.setStatic(true);
    });
  }

  getPlayerPosition() {
    const objectLayer = this.tilemap.getObjectLayer('player');
    if (!objectLayer || objectLayer.objects.length === 0) {
      return { x: 100, y: 100 };
    }
    const position = objectLayer.objects.find(obj => obj.name === 'player');
    return position ? { x: position.x, y: position.y } : { x: 100, y: 100 };
  }

  getTileFriction(car) {
    for (let layerName in ROAD_FRICTION) {
      const layer = this.layers[layerName];
      if (!layer) continue;

      const tile = layer.getTileAtWorldXY(car.x, car.y, false, this.scene.cameras.main);
      if (tile) {
        return ROAD_FRICTION[layerName];
      }
    }
    return GRASS_FRICTION;
  }

  createCheckpoints() {
    this.checkpoints = [];
    const objectLayer = this.tilemap.getObjectLayer('checkpoints');
    if (!objectLayer) return;

    objectLayer.objects.forEach((checkpoint, index) => {
      const { x, y, width, height, properties } = checkpoint;
      let rectangle = new Phaser.Geom.Rectangle(x, y, width, height);
      const valueProperty = properties?.find(property => property.name === 'value');
      rectangle.index = valueProperty ? valueProperty.value : index + 1;
      this.checkpoints.push(rectangle);
    });
  }

  getCheckpoint(car) {
    const checkpoint = this.checkpoints.find(checkP => checkP.contains(car.x, car.y));
    return checkpoint ? parseInt(checkpoint.index) : false;
  }


  getEnemyPosition() {
    const enemyLayer = this.tilemap.getObjectLayer('enemy');
    if (!enemyLayer || enemyLayer.objects.length === 0) {
      return this.getPlayerPosition();
    }
    const enemy = enemyLayer.objects[0];
    return { x: enemy.x, y: enemy.y };
  }
}