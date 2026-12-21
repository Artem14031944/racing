export default class StatsPopup {
  constructor(scene, stats) {
    this.scene = scene;
    this.stats = stats;
    this.create();
  }

  create() {
    const style = {
      font: '40px Arial',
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
      .fillStyle(0x000000, 0.8)
      .fillRect(
        (this.scene.sys.game.config.width - popupWidth) / 2, 
        (this.scene.sys.game.config.height - popupHeight) / 2, 
        popupWidth, 
        popupHeight
      );

    let isWin = true;
    let positionText = '1st Place';
    let positionColor = '#FFD700';
    let titleText = 'VICTORY!';
    let titleColor = '#00FF00';

    if (this.scene.isSinglePlayer && this.scene.bot) {
      if (this.scene.bot.laps >= this.scene.laps) {
        isWin = false;
        positionText = '2nd Place';
        positionColor = '#FF4444';
        titleText = 'DEFEAT';
        titleColor = '#FF4444';
      }
    }
    this.title = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY - 180, 
      titleText, 
      { font: 'bold 56px Arial', fill: titleColor }
    ).setOrigin(0.5).setScrollFactor(0);

    this.positionText = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY - 100, 
      positionText, 
      { font: 'bold 46px Arial', fill: positionColor }
    ).setOrigin(0.5).setScrollFactor(0);

    this.timeText = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY - 20, 
      `Total Time: ${this.stats.time.toFixed(2)}s`, 
      style
    ).setOrigin(0.5).setScrollFactor(0);

    this.timeBestLap = this.scene.add.text(
      this.scene.cameras.main.centerX, 
      this.scene.cameras.main.centerY + 40, 
      `Best Lap: ${this.stats.timeBestLap.toFixed(2)}s`, 
      style
    ).setOrigin(0.5).setScrollFactor(0);

    this.restartButton = this.scene.add.text(
      this.scene.cameras.main.centerX - 150, 
      this.scene.cameras.main.centerY + 160, 
      'Restart', 
      buttonStyle
    ).setOrigin(0.5).setScrollFactor(0).setInteractive({ useHandCursor: true });

    this.menuButton = this.scene.add.text(
      this.scene.cameras.main.centerX + 150, 
      this.scene.cameras.main.centerY + 160, 
      'Menu', 
      buttonStyle
    ).setOrigin(0.5).setScrollFactor(0).setInteractive({ useHandCursor: true });

    this.restartButton.on('pointerover', () => this.restartButton.setStyle({ fill: '#FAFAD2' }));
    this.restartButton.on('pointerout', () => this.restartButton.setStyle({ fill: '#ffffff' }));
    this.menuButton.on('pointerover', () => this.menuButton.setStyle({ fill: '#FAFAD2' }));
    this.menuButton.on('pointerout', () => this.menuButton.setStyle({ fill: '#ffffff' }));

    this.restartButton.on('pointerdown', () => this.scene.scene.start('Game'));
    this.menuButton.on('pointerdown', () => this.scene.scene.start('Start'));
  }
}