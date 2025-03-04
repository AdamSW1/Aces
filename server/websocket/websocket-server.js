import { Server } from 'socket.io';
import { getLobbiesPlayerCount, updateLobby } from '../controllers/chatroomController.mjs';

function setup(server) {
  const io = new Server(server);
  //Sockets
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinRoom', (roomId, gameName, lobbyNumber) => {
      updateLobby(gameName, lobbyNumber, 'addPlayer');
      socket.join(roomId);
    });

    socket.on('sendMessage', (roomId, message) => {
      //console.log('sendMessage ' + roomId + message);
      io.to(roomId).emit('receiveMessage', message);
    });

    socket.on('leaveRoom', (roomId, gameName, lobbyNumber) => {
      updateLobby(gameName, lobbyNumber, 'removePlayer');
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

