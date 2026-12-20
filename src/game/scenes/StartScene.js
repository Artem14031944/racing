import Phaser from 'phaser';
import Client from '../classes/Client';
import { DIFFICULTY } from '../configs/bots';

export default class StartScene extends Phaser.Scene {
  constructor() {
    super('Start');
    this.isSearching = false;
    this.client = null;
    this.selectedDifficulty = DIFFICULTY.MEDIUM; // По умолчанию средняя
  }

  create() {
    this.createBack();
    this.createButtons();
    this.createDifficultySelector(); // НОВОЕ
    this.setEvents();
    this.createSearchPopup();
  }

  createBack() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  createButtons() {
    const buttonStyle = {
      font: 'bold 46px Arial',
      fill: '#ffffff',
      padding: { x: 30, y: 15 },
    };

    this.button1 = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY - 100,
      'ONE PLAYER',
      buttonStyle
    ).setOrigin(0.5).setInteractive({ useHandCursor: true });

    this.button2 = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 100,
      'TWO PLAYER',
      buttonStyle
    ).setOrigin(0.5).setInteractive({ useHandCursor: true });
  }

  // НОВОЕ: Селектор сложности
  createDifficultySelector() {
    const difficulties = [DIFFICULTY.EASY, DIFFICULTY.MEDIUM, DIFFICULTY.HARD];
    const startX = this.cameras.main.centerX - 200;
    const y = this.cameras.main.centerY;

    this.difficultyButtons = [];

    difficulties.forEach((diff, index) => {
      const button = this.add.text(
        startX + index * 200,
        y,
        diff.name,
        {
          font: 'bold 32px Arial',
          fill: '#888888',
          padding: { x: 20, y: 10 },
        }
      )
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

      button.difficulty = diff;

      button.on('pointerdown', () => {
        this.selectedDifficulty = diff;
        this.updateDifficultyHighlight();
      });

      button.on('pointerover', () => {
        if (this.selectedDifficulty !== diff) {
          button.setStyle({ fill: '#aaaaaa' });
        }
      });

      button.on('pointerout', () => {
        this.updateDifficultyHighlight();
      });

      this.difficultyButtons.push(button);
    });

    this.updateDifficultyHighlight();
  }

  updateDifficultyHighlight() {
    this.difficultyButtons.forEach(button => {
      if (button.difficulty === this.selectedDifficulty) {
        button.setStyle({ fill: '#FAFAD2' });
      } else {
        button.setStyle({ fill: '#888888' });
      }
    });
  }

  createSearchPopup() {
    const popupWidth = 600;
    const popupHeight = 300;

    this.searchPopupBg = this.add.graphics()
      .setScrollFactor(0)
      .fillStyle(0x000000, 0.7)
      .fillRect(this.cameras.main.centerX - popupWidth / 2, this.cameras.main.centerY - popupHeight / 2, popupWidth, popupHeight)
      .setDepth(100);

    this.searchText = this.add.text(
      this.cameras.main.centerX, 
      this.cameras.main.centerY - 30, 
      'Searching for a friend', 
      { font: 'bold 36px Arial', fill: '#FAFAD2' }
    ).setOrigin(0.5).setScrollFactor(0).setDepth(101);

    this.dotsText = this.add.text(
      this.cameras.main.centerX + 188,
      this.cameras.main.centerY - 30, 
      '', 
      { font: 'bold 36px Arial', fill: '#FAFAD2' }
    ).setOrigin(0, 0.5).setScrollFactor(0).setDepth(101);

    this.cancelButton = this.add.text(
      this.cameras.main.centerX, 
      this.cameras.main.centerY + 60, 
      'Cancel', 
      { font: 'bold 30px Arial', fill: '#ffffff', padding: { x: 25, y: 10 } }
    ).setOrigin(0.5).setScrollFactor(0).setInteractive({ useHandCursor: true }).setDepth(101);

    this.searchPopupBg.setVisible(false);
    this.searchText.setVisible(false);
    this.dotsText.setVisible(false);
    this.cancelButton.setVisible(false);

    this.dotsTimer = this.time.addEvent({
      delay: 500,
      loop: true,
      callback: () => {
        const dots = this.dotsText.text;
        this.dotsText.text = dots.length >= 3 ? '' : dots + '.';
      },
    });
    this.dotsTimer.paused = true;

    this.cancelButton.on('pointerover', () => this.cancelButton.setStyle({ fill: '#FAFAD2' }));
    this.cancelButton.on('pointerout', () => this.cancelButton.setStyle({ fill: '#ffffff' }));
    this.cancelButton.on('pointerdown', () => this.cancelSearch());
  }

  showSearchPopup() {
    this.searchPopupBg.setVisible(true);
    this.searchText.setVisible(true);
    this.dotsText.setVisible(true);
    this.cancelButton.setVisible(true);
    this.dotsTimer.paused = false;
    
    this.button1.setInteractive(false);
    this.button2.setInteractive(false);
  }

  hideSearchPopup() {
    this.searchPopupBg.setVisible(false);
    this.searchText.setVisible(false);
    this.dotsText.setVisible(false);
    this.cancelButton.setVisible(false);
    this.dotsTimer.paused = true;
  
    this.button1.setInteractive({ useHandCursor: true });
    this.button2.setInteractive({ useHandCursor: true });
  }

  cancelSearch() {
    if (this.client) {
      this.client.cancelSearch(); 
    }
    this.isSearching = false;
    this.hideSearchPopup();
  }

  setEvents() {
    this.button1.on('pointerover', () => this.button1.setStyle({ fill: '#FAFAD2' }));
    this.button1.on('pointerout', () => this.button1.setStyle({ fill: '#ffffff' }));
    this.button2.on('pointerover', () => this.button2.setStyle({ fill: '#FAFAD2' }));
    this.button2.on('pointerout', () => this.button2.setStyle({ fill: '#ffffff' }));

    this.button1.on('pointerdown', this.startGameOnePlayer, this);
    this.button2.on('pointerdown', this.requestGame, this);
  }

  startGameOnePlayer() {
    if (this.client) this.client = null;
    // Передаем выбранную сложность в GameScene
    this.scene.start('Game', { 
      client: null,
      difficulty: this.selectedDifficulty,
    });
  }

  requestGame() {
    if (this.isSearching) return;

    this.isSearching = true;
    this.showSearchPopup();

    if (!this.client) {
      this.client = new Client();
    }

    this.client.joinQueue();

    this.client.on('game', () => {
      this.isSearching = false;
      this.hideSearchPopup();
      // Для мультиплеера сложность не нужна
      this.scene.start('Game', { client: this.client });
    });
  }
}