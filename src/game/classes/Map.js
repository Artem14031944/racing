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
} 