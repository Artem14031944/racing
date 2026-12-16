const http = require('http');
const path = require('path');
const express = require('express');
const sockets = require('./sockets');

const PORT = 3000;
const DOC_ROOT = './../dist/';

const app = express();
const server = http.createServer(app);

const docRoot = path.join(__dirname, DOC_ROOT);
const staticContent = express.static(docRoot);

app.use(staticContent);

sockets.init(server);

server.listen(PORT, () => {
  console.log(`Started server ${PORT}`);
});
