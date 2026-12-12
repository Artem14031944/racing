const GRASS_FRICTION = 0.3;
const ROAD_FRICTION = {
  road: 1,
  sand: 0.5,
  ground: 0.4,
};

export default class Map {
  LAYER_LIST = ['grass', 'road', 'sand', 'ground'];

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
  }

  createLayers() {
    this.LAYER_LIST.forEach((item) => (
      this.tilemap.createLayer(item, this.tileset)
    ));
  }

  createCollision() {
    this.tilemap.findObject('collisions', collision => {
      const { width, height, x, y, name } = collision;
      const sprite = this.scene.matter.add.sprite(x + width /2, y - height / 2, 'objects', name);

      sprite.setStatic(true);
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
} 