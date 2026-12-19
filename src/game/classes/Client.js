import Phaser from 'phaser';
import io from 'socket.io-client';

const HOST = 'http://localhost:3000';

export default class Client extends Phaser.Events.EventEmitter {
  constructor() {
    super();
    this.socket = io(HOST);
    this.master = false;
    this.sent = {};
    
    this.setupListeners();
  }

  setupListeners() {
    this.socket.on('gameStart', data => {
      if (data && data.master) {
        this.master = data.master;
      } 
      this.emit('game');
    });

    this.socket.on('enemyMove', data => {
      this.emit('data', data);
    });

    this.socket.on('opponentDisconnected', () => {
      this.emit('opponentLeft');
    });
  }

  joinQueue() {
    this.socket.emit('joinQueue');
  }

  cancelSearch() {
    this.socket.emit('cancelSearch');
  }

  send(data) {
    if (this.socket && this.socket.connected) {
      if (JSON.stringify(data) !== JSON.stringify(this.sent)) {
        this.sent = data;
        this.socket.emit('playerMove', data);
      }
    }
  }
}