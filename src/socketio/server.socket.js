const { initRoutesSocket } = require('./routes/index.route');

module.exports = initSocketServer = (app) => {
      const server = require('http').createServer(app);
      const io = require('socket.io')(server, {
            cors: {
                  origin: '*',
            },
      });
      initRoutesSocket(io);
      console.log('Connect Socket success>>>>');
      return server;
};

