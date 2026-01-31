const http = require('http');

//importe en utilisant la destructuration
const { add, subtract } = require('./math');

//creation d'un serveur http

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('operations !\n 5 + 3 = ' + add(5, 3) + '\n 5 - 3 = ' + subtract(5, 3));
});

// le serveur ecoute sur le port 3000
server.listen(3000, () => {
    console.log('Serveur en cours sur : http://localhost:3000/');
});