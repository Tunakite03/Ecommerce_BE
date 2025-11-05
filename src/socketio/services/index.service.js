module.exports = {
    getStudent: (socket) => {
          return async (data) => {
                console.log('Check::: ', data);
                socket.emit('mess', { mess: 'OKIIII' });
          };
    },
};