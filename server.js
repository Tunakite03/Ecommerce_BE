app = require('./src/app');

// const initSocketServer = require('./src/socketio/server.socket.js');

const PORT = process.env.PORT || 3055;
// app = initSocketServer(app);

const server = app.listen(PORT, () => {
      console.log(`WSV eCommerce start with ${PORT}`);
});

process.on('SIGINT', () => {
      server.close(() => {
            console.log('Exist Server');
            // notify.send(ping...)
      });
});
