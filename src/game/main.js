import BootScene from './scenes/BootScene';
import PreloaderScene from './scenes/PreloaderScene';
import StartScene from './scenes/StartScene';
import SinglePlayerScene from './scenes/SinglePlayerScene';
import GameScene from './scenes/GameScene';
import GameOverScene from './scenes/GameOverScene';
import { AUTO, Game } from 'phaser';
import Phaser from 'phaser';

const config = {
  type: AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [
    BootScene,
    PreloaderScene,
    StartScene,
    SinglePlayerScene,
    GameScene,
    GameOverScene
  ],
  physics: {
    default: 'matter',
    matter: {
      debug: false,
      gravity: { x: 0, y: 0 },
    },
  }
};

const StartGame = (parent) => {
  return new Game({ ...config, parent });
}

export default StartGame;
