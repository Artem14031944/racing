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
    this.createCollision();
    this.createLayers();
  }

  createLayers() {
    this.LAYER_LIST.map((item) => (
      this.tilemap.createLayer(item, this.tileset)
    ));
  }

  createCollision() {
    this.tilemap.findOject('collisions', collision => {
      const sprite = this.scene.matter.add.sprite();
    });
  }
} 