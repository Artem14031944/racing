import { Boot } from './scenes/Boot';
import GameScene from './scenes/GameScene';
import { GameOver } from './scenes/GameOver';
import PreloaderScene from './scenes/Preloader';
import StartScene from './scenes/StartScene';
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
    Boot,
    PreloaderScene,
    StartScene,
    GameScene,
    GameOver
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
