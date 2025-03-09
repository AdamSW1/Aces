import { Server } from 'socket.io';
import { getLobbiesPlayerCount, updateLobby, getLobbyPlayerNames, updatePokerLobby, 
  getDeck, getHand } 
  from '../controllers/chatroomController.mjs';

function setup(server) {
  const io = new Server(server);
  //Sockets
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinRoom', (roomId, gameName, lobbyNumber, username) => {
      updateLobby(gameName, lobbyNumber, username, 'addPlayer');
      socket.join(roomId);
    });

    socket.on('sendMessage', (roomId, message) => {
      io.to(roomId).emit('receiveMessage', message);
    });

    socket.on('leaveRoom', (roomId, gameName, lobbyNumber, username) => {
      updateLobby(gameName, lobbyNumber, username, 'removePlayer');
      const lobby = getLobbyPlayerNames(gameName, lobbyNumber);
      io.to(roomId).emit('pokerOtherPlayers', lobby);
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

    socket.on('joinPoker', (gameId, gameName, lobbyNumber, user) => {
      socket.join(gameId);
      updateLobby(gameName, lobbyNumber, user, 'addPlayer');
      const lobby = getLobbyPlayerNames(gameName, lobbyNumber);
      console.log(lobby);
      io.to(gameId).emit('pokerOtherPlayers', lobby);
    });

    socket.on('updateDeck', (gameId, gameName, lobbyNumber) => {
      updatePokerLobby(lobbyNumber, 'updateDeck');
      const deck = getDeck(lobbyNumber, gameName);
      // const hands = getHand
      io.to(gameId).emit('updateDeck', deck);
      // io.to(gameId).emit('updateHands', )
    }); 


  });
}

export default setup;

