const socketIO = require('socket.io');

module.exports = {
  init(server) {
    this.sessions = [];
    this.io = socketIO(server, {
      cors: { origin: "*" }
    });

    this.io.on('connection', socket => {
      socket.on('joinQueue', () => {
        this.handleJoinQueue(socket);
      });

      socket.on('cancelSearch', () => {
        this.handleCancelSearch(socket);
      });

      socket.on('playerMove', data => {
        this.onPlayerMove(socket, data);
      });

      socket.on('disconnect', () => {
        console.log(`[DISCONNECT] Socket left: ${socket.id}`);
        this.handleCancelSearch(socket);
      });
    });
  },

  handleJoinQueue(socket) {
    const alreadyInSession = this.sessions.find(s => 
      s.playerSocket?.id === socket.id || s.enemySocket?.id === socket.id
    );
    
    if (alreadyInSession) {
      console.log(`[INFO] Socket ${socket.id} is already in a session.`);
      return;
    }

    let session = this.getPendingSession();

    if (!session) {
      console.log(`[QUEUE] Socket ${socket.id} is waiting...`);
      this.sessions.push({ playerSocket: socket, enemySocket: null });
    } else {
      console.log(`[MATCH] Socket ${socket.id} joined session!`);
      session.enemySocket = socket;
      this.startGame(session);
    }
  },

  handleCancelSearch(socket) {
    this.sessions = this.sessions.filter(session => {
      const isPlayer = session.playerSocket?.id === socket.id;
      const isEnemy = session.enemySocket?.id === socket.id;
      
      if (isPlayer || isEnemy) {
        const opponent = isPlayer ? session.enemySocket : session.playerSocket;
        if (opponent) {
          opponent.emit('opponentDisconnected');
        }
        return false;
      }
      return true;
    });

  },

  getPendingSession() {
    return this.sessions.find(session => session.playerSocket && !session.enemySocket);
  },

  startGame(session) {
    session.playerSocket.emit('gameStart', { master: true });
    session.enemySocket.emit('gameStart', { master: false });
  },

  onPlayerMove(socket, data) {
    const session = this.sessions.find(session => 
      session.playerSocket?.id === socket.id || session.enemySocket?.id === socket.id
    );

    if (session) {
      const opponentSocket = (session.playerSocket?.id === socket.id) ? session.enemySocket : session.playerSocket;
      if (opponentSocket) {
        opponentSocket.emit('enemyMove', data);
      }
    }
  }
};