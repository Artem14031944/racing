import Phaser from 'phaser';
import { DIFFICULTY } from '../configs/bots';

export default class SinglePlayerScene extends Phaser.Scene {
  constructor() {
    super('SinglePlayer');
    this.selectedDifficulty = DIFFICULTY.MEDIUM;
    this.selectedLaps = 5;
  }

  create() {
    this.createBack();
    this.createMenuBackground();
    this.createTitle();
    this.createDifficultySelector();
    this.createLapsSelector();
    this.createStartButton();
    this.createBackButton();
  }

  createBack() {
    this.add.sprite(0, 0, 'bg').setOrigin(0);
  }

  createMenuBackground() {
    const width = 700;
    const height = 480;
    const x = this.cameras.main.centerX - width / 2;
    const y = this.cameras.main.centerY - height / 2;

    this.menuBg = this.add.graphics()
      .setScrollFactor(0)
      .fillStyle(0x000000, 0.7)
      .fillRect(x, y, width, height)

  }

  createTitle() {
    this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY - 170,
      'CHOOSE DIFFICULTY',
      {
        font: 'bold 48px Arial',
        fill: '#FAFAD2',
      }
    ).setOrigin(0.5).setDepth(60);
  }

  createDifficultySelector() {
    const difficulties = [DIFFICULTY.EASY, DIFFICULTY.MEDIUM, DIFFICULTY.HARD];
    const startX = this.cameras.main.centerX - 200;
    const y = this.cameras.main.centerY - 70;

    this.difficultyButtons = [];

    difficulties.forEach((diff) => {
      const button = this.add.text(
        startX + (difficulties.indexOf(diff) * 200),
        y,
        diff.name,
        {
          font: 'bold 36px Arial',
          fill: '#888888',
          padding: { x: 25, y: 15 },
        }
      )
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .setDepth(60);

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

  createLapsSelector() {
    this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 10,
      'NUMBER OF LAPS',
      {
        font: 'bold 32px Arial',
        fill: '#FAFAD2',
      }
    ).setOrigin(0.5).setDepth(60);

    const lapsOptions = [3, 5, 7];
    const startX = this.cameras.main.centerX - 150;
    const y = this.cameras.main.centerY + 60;

    this.lapsButtons = [];

    lapsOptions.forEach((laps) => {
      const button = this.add.text(
        startX + (lapsOptions.indexOf(laps) * 150),
        y,
        laps.toString(),
        {
          font: 'bold 42px Arial',
          fill: '#888888',
          padding: { x: 25, y: 10 },
        }
      )
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .setDepth(60);

      button.laps = laps;

      button.on('pointerdown', () => {
        this.selectedLaps = laps;
        this.updateLapsHighlight();
      });

      button.on('pointerover', () => {
        if (this.selectedLaps !== laps) {
          button.setStyle({ fill: '#aaaaaa' });
        }
      });

      button.on('pointerout', () => {
        this.updateLapsHighlight();
      });

      this.lapsButtons.push(button);
    });

    this.updateLapsHighlight();
  }

  updateLapsHighlight() {
    this.lapsButtons.forEach(button => {
      if (button.laps === this.selectedLaps) {
        button.setStyle({ fill: '#FAFAD2' });
      } else {
        button.setStyle({ fill: '#888888' });
      }
    });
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

  createStartButton() {
    this.startButton = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 160,
      'START RACE',
      {
        font: 'bold 46px Arial',
        fill: '#00ff00',
        padding: { x: 40, y: 15 },
      }
    )
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true })
    .setDepth(60);

    this.startButton.on('pointerover', () => this.startButton.setStyle({ fill: '#66ff66' }));
    this.startButton.on('pointerout', () => this.startButton.setStyle({ fill: '#00ff00' }));
    this.startButton.on('pointerdown', () => {
      this.scene.start('Game', { 
        client: null,
        difficulty: this.selectedDifficulty,
        laps: this.selectedLaps,
      });
    });
  }

  createBackButton() {
    this.backButton = this.add.text(
      40,
      40,
      '← BACK TO MAIN MENU',
      {
        font: 'bold 28px Arial',
        fill: '#ffffff',
      }
    )
    .setOrigin(0, 0)
    .setInteractive({ useHandCursor: true })
    .setDepth(100);

    this.backButton.on('pointerover', () => this.backButton.setStyle({ fill: '#FAFAD2' }));
    this.backButton.on('pointerout', () => this.backButton.setStyle({ fill: '#ffffff' }));
    this.backButton.on('pointerdown', () => {
      this.scene.start('Start');
    });
  }
}