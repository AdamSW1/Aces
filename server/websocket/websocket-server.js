import { Server } from 'socket.io';

function setup(server) {
  const io = new Server(server);
  //Sockets
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinRoom', (roomId) => {
      //console.log('joined ' + roomId);
      socket.join(roomId);
    });

    socket.on('sendMessage', (roomId, message) => {
      //console.log('sendMessage ' + roomId + message);
      io.to(roomId).emit('receiveMessage', message);
    });

    socket.on('leaveRoom', (roomId) => {
      //console.log('leaveRoom ' + roomId);
      socket.leave(roomId);
    });

    socket.on('disconnect', () => {
      console.log('A user disconnected');
    });

    socket.on('getLobbyPlayers', (game)=>{
      const playerCounts = getLobbiesPlayerCount(game);
      io.to(game).emit('receivePlayerCount', playerCounts);
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('Error:', error);
    });
  });
}

export default setup;

