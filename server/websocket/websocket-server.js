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
      console.log(payout + ' ' + betAmount);
      console.log('inside iswinner');
      const winners = lobbies.Roulette[0].winners;
      winners.push(
        {'name':username, 'payout': payout, 'betamount':betAmount});
      //send the winner list back
      io.to('Roulette-1').emit('receiveMessage', {
        userId: 'server', 
        text: `${username} won ${payout} betting ${betAmount}!`
      });
      io.to('1').emit('gameResults', winners);  
     
    });

    socket.on('joinRoulette', (gameId, gameName, lobbyNumber, user) => {
     
      
      const lobby = lobbies.Roulette[0];
   
      if(!user.username){
        return;
      }
      const existingUser = lobby.playersData.find(p => p.username === user.username);
      if (existingUser) {
        return;
      }
      socket.join('1');
      lobby.playersData.push(user);
      //add to my lobby list
      io.to('Roulette-1').emit('receiveMessage', {
        userId: 'server', 
        text: `${user.username} joined the roulette game!`
      });
  
    });


    socket.on('startRouletteSpin', ( username, isReady, lobbyNumber ) => {
      
      console.log('Lobbies:', lobbies['Roulette']);
      
      const lobby = lobbies.Roulette[0];
     
      if (!lobby) {
        console.error(`Lobby with number ${lobbyNumber} not found!`);
        return;
      }
      const player = lobby.playersData.find(p => p.username === username);
      if (!player) {
        console.error(`Player with username ${username} not found in lobby ${lobbyNumber}`);
        return;
      }
      console.log('found player and ready up');
      player.isReady = isReady;
      
      const allPlayersReady = lobby.playersData.every(p => p.isReady);
      if(allPlayersReady){

        console.log('All players are ready, starting the game!');
        io.to('Roulette-1').emit('receiveMessage', {
          userId: 'server', 
          text: `All players are ready, starting the game!`
        });
        lobby.prizeNumber = 0; 
        lobby.winners = [];
        const prizeNumber = Math.floor(Math.random() * 36);
      
        io.to('1').emit('startSpin', true);   
        io.to('1').emit('listenRoulettePrizeNumber', prizeNumber);
        lobby.prizeNumber =  parseInt(rouletteData[prizeNumber]?.option);
        console.log('actual prize number' + lobby.prizeNumber);
        // Simulate spin completion with a timeout
        setTimeout(() => {
        // Emit stopSpin event to notify the client that the spin has ended
          io.to('1').emit('startSpin', false); 
          io.to('1').emit('spinTime', 5);
        }, 20000);

        lobby.playersData.forEach(player => {
          player.isReady = false;
        });
      }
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

