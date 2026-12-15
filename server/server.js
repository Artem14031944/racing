const http = require('http');
const path = require('path');
const express = require('express');
const socketIO = require('socket.io'); 

const PORT = 3000;
const DOC_ROOT = './../dist/';

const app = express();
const server = http.createServer(app);

const docRoot = path.join(__dirname, DOC_ROOT);
const staticContent = express.static(docRoot);

app.use(staticContent);

server.listen(PORT, () => {
  console.log(`Started server ${PORT}`);
});

const io = socketIO(server);
io.on('connection', (socket) => {
  socket.emit('gameStart');

  console.log(`new user => ${socket.id}`);
});