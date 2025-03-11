import { Server } from 'socket.io';
import {lobbies} from '../controllers/chatroomController.mjs';
import { getLobbiesPlayerCount, updateLobby, getLobbyPlayerNames, updatePokerLobby, 
  getCommunityCards, pokerPay, nextTurn, getWinner, 
  getPot,
  pokerRaise,
  pokerCall,
  pokerFold,
  everyonePlayed} 
  from '../controllers/chatroomController.mjs';
import  rouletteData  from './rouletteData.mjs';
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

    socket.on('isWinner', (username, payout, betAmount) =>{
      console.log("inside iswinner");
      const winningUser = lobbies.Roulette[0].players.find(username);
      winningUser.betAmount = betAmount;
      winningUser.payout = payout;
    });

    socket.on('joinRoulette', (gameId, gameName, lobbyNumber, user) => {
      socket.join(1);
      //add to my lobby list
      lobbies.Roulette[0].players.push(user);
      
      if(lobbies.Roulette[0].playerCount === 1){
        console.log('Emitting socket to start the game one player has joined ');
        lobbyNumber = Number(lobbyNumber);
        console.log('Lobbies:', lobbies['Roulette']);
        
        const lobby = lobbies['Roulette'].find(l => l.lobby === lobbyNumber);
        
        if (!lobby) {
          console.error(`Lobby with number ${lobbyNumber} not found!`);
          return;
        }
        
        lobby.prizeNumber = 0; 
        lobby.spinning = true;
        lobby.winners = [];
        
        const prizeNumber = Math.floor(Math.random() * 36);
        console.log(lobby.winningNumber + ' lobby winning number');
        
        io.to(1).emit('startSpin', true);   
        io.to(1).emit('listenRoulettePrizeNumber', prizeNumber);
        lobby.prizeNumber =  parseInt(rouletteData[prizeNumber]?.option);
        console.log('actual prize number' + lobby.prizeNumber);
        // Simulate spin completion with a timeout
        setTimeout(() => {
          // Emit stopSpin event to notify the client that the spin has ended
          io.to(1).emit('startSpin', false); 
          io.to(1).emit('spinTime', 5);
        }, 21000);
      }else{
        io.to(1).emit('startSpin', false); 
      }
      const lobbyNames = getLobbyPlayerNames(gameName, lobbyNumber);
      console.log(lobbyNames);
      io.to(1).emit('rouletteOtherPlayers', lobbyNames);
    });


    socket.on('startRouletteSpin', (gameId, gameName, lobbyNumber) => {
      lobbyNumber = Number(lobbyNumber);
      console.log('Lobbies:', lobbies['Roulette']);
      
      const lobby = lobbies['Roulette'].find(l => l.lobby === lobbyNumber);
      
      if (!lobby) {
        console.error(`Lobby with number ${lobbyNumber} not found!`);
        return;
      }
      
      lobby.prizeNumber = 0; 
      lobby.spinning = true;
      // lobby.players.forEach(player => {
      //   // Handle player updates if needed
      // });
      lobby.winners = [];
      
      const prizeNumber = Math.floor(Math.random() * 36);
      console.log(lobby.winningNumber + ' lobby winning number');
      
      io.to(1).emit('startSpin', true);   
      io.to(1).emit('listenRoulettePrizeNumber', prizeNumber);
      lobby.prizeNumber =  parseInt(rouletteData[prizeNumber]?.option);
      console.log('actual prize number' + lobby.prizeNumber);
      // Simulate spin completion with a timeout
      setTimeout(() => {
        // Emit stopSpin event to notify the client that the spin has ended
        io.to(1).emit('startSpin', false); 
        io.to(1).emit('spinTime', 5);
      }, 19000);
    });
    


    socket.on('joinPoker', (gameId, gameName, lobbyNumber, user) => {
      socket.join(gameId);
      updateLobby(gameName, lobbyNumber, user, 'addPlayer');
      const lobby = getLobbyPlayerNames(gameName, lobbyNumber);
      io.to(gameId).emit('pokerOtherPlayers', lobby);
    });

    socket.on('updatePokerDeck', (gameId, gameName, lobbyNumber) => {
      updatePokerLobby(lobbyNumber, 'updateDeck');
      const deck = getCommunityCards(lobbyNumber, gameName);
      io.to(gameId).emit('updatePokerDeck', deck);
    }); 

    socket.on('startPokerGame', (gameId, gameName, lobbyNumber) => {
      updatePokerLobby(lobbyNumber, 'startGame');
      io.to(gameId).emit('startPokerGame');
      const pot = getPot(lobbyNumber);
      io.to(gameId).emit('potUpdate', pot);
    }); 

    socket.on('playerPaid', (room, gameName, lobbyNumber, username) => {
      const players = pokerPay(lobbyNumber, username);
      io.to(room).emit('playerPaidUpdate', players);
    });

    socket.on('pokerNextTurn', (room, lobbyNumber, currentPlayerIndex, text) => {
      const currentIndex = nextTurn(lobbyNumber, currentPlayerIndex);
      const allPlayed = everyonePlayed(lobbyNumber);
      const winner = getWinner(lobbyNumber);
      if(winner) {
        io.to(room).emit('chipsUpdate');
        const bestHand = winner.bestHand.name || 'BY DEFAULT';
        io.to(room).
          emit('newText', `The winner is ${winner.playerName} with a ${bestHand}`);
        io.to(room).emit('endGame', false);
        return;
      }
      if(allPlayed) {
        updatePokerLobby(lobbyNumber, 'updateDeck');
        const communityCards = getCommunityCards(lobbyNumber, 'Poker');
        io.to(room).emit('updatePokerDeck', communityCards);
      }
      io.to(room).emit('nextTurn', currentIndex);
      io.to(room).emit('newText', text);
    });

    socket.on('pokerRaise', (room, lobbyNumber, username, betAmount) => {
      const pot = pokerRaise(lobbyNumber, username, betAmount);
      io.to(room).emit('betUpdate', betAmount);
      io.to(room).emit('potUpdate', pot);
      io.to(room).emit('chipsUpdate');
      io.to(room).emit('hasCalled');
    });

    socket.on('pokerCall', (room, lobbyNumber, username, betAmount) => {
      const pot = pokerCall(lobbyNumber, username, betAmount);
      io.to(room).emit('potUpdate', pot);
      io.to(room).emit('chipsUpdate');
      io.to(room).emit('hasCalled');
    });

    socket.on('pokerFold', (room, lobbyNumber, username,) => {
      pokerFold(lobbyNumber, username);  
      io.to(room).emit('playerFolded');
    });
  });
}

export default setup;

