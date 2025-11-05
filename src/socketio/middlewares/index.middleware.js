
module.exports = {
    checkLogin: (socket, next) => {
        return next();
    },

    checkAuth: (socket, next) => {
        const { token } = socket.handshake.auth;

        if (token) {
            socket.mess = 'valid'
            console.log(">>> Token", token);
            next();
        }
        socket.disconnect();
    },
}