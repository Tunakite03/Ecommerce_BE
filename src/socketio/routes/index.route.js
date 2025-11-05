
const { getStudent } = require('../controllers/index.controller');

module.exports = {
      initRoutesSocket: (io) => {
            io.of('/student').on('connection', getStudent);
            // Ko check route '/'
            // io.of(/.*/).use(checkAuth);
            // io.use(checkAuth);
            // io.of('/location').on('connection', pickupPiece);
      },
};

