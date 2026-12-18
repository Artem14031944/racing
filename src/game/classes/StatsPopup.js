export default class StatsPopup {
  constructor(scene, stats) {
    this.scene = scene;
    this.stats = stats;

    this.create();
  }

  create() {
    const style = {
      font: '46px Arial',
      fill: '#FAFAD2',
    };

    const buttonStyle = {
      font: 'bold 40px Arial',
      fill: '#ffffff',
      backgroundColor: '#333333',
      padding: { x: 30, y: 15 },
    };

    const popupWidth = 800;
    const popupHeight = 600;

    this.popup = this.scene.add.graphics()
      .setScrollFactor(0)
      .fillStyle(0x000000, 0.7)
      .fillRect(
        (this.scene.sys.game.config.width - popupWidth) / 2, 
        (this.scene.sys.game.config.height - popupHeight) / 2, 
        popupWidth, 
        popupHeight
      );

    this.title = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY - 200, 
      'Level complete!', 
      style
    )
    .setOrigin(0.5)
    .setScrollFactor(0);

    this.timeText = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY - 50, 
      `Time total: ${this.stats.time.toFixed(2)}`, 
      style
    )  
    .setOrigin(0.5)
    .setScrollFactor(0);

    this.timeBestLap = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY + 50, 
      `Best lap: ${this.stats.timeBestLap.toFixed(2)}`, 
      style
    )  
    .setOrigin(0.5)
    .setScrollFactor(0);

    this.restartButton = this.scene.add.text(
      this.scene.cameras.main.centerX - 150, 
      this.scene.cameras.main.centerY + 180, 
      'Restart', 
      buttonStyle
    )
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setInteractive({ useHandCursor: true });

    this.menuButton = this.scene.add.text(
      this.scene.cameras.main.centerX + 150, 
      this.scene.cameras.main.centerY + 180, 
      'Menu', 
      buttonStyle
    )
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setInteractive({ useHandCursor: true });


    this.restartButton.on('pointerover', () => {
      this.restartButton.setStyle({ fill: '#FAFAD2' });
    });

    this.restartButton.on('pointerout', () => {
      this.restartButton.setStyle({ fill: '#ffffff' });
    });

    this.menuButton.on('pointerover', () => {
      this.menuButton.setStyle({ fill: '#FAFAD2' });
    });

    this.menuButton.on('pointerout', () => {
      this.menuButton.setStyle({ fill: '#ffffff' });
    });

    this.restartButton.on('pointerdown', () => {
      this.scene.scene.start('Game');
    });

    this.menuButton.on('pointerdown', () => {
      this.scene.scene.start('Start');
    });
  }
}