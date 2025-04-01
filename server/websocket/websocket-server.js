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

let io = null;

/**
 * Creates a socket server
 * @param {Object} - The server object (app.js)
 */
function setup(server) {
  if (!io) {
    io = new Server(server);
    //Sockets
    io.on('connection', (socket) => {
      console.log('A user connected:', socket.id);
      //This is commented out due to issues in azures this is to emit back to the header component 
      //for global messages.
      // socket.join('GlobalMessageLoot');
      // socket.on('GlobalMessages', (message) => {    
      //   // Emit the message to all clients in the "GlobalMessageLoot" room
      //   io.to('GlobalMessageLoot').emit('GlobalMessageLoot', message);
      // });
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

      socket.on('leaveRouletteRoom', (roomId, gameName, lobbyNumber, username) => {
        if (gameName === 'Roulette') {
          const lobby = lobbies.Roulette[0];
          if (lobby) {
            // Remove the player from the roulette game data
            lobby.playersData = lobby.playersData.filter(p => p.username !== username);
            
            // Check if all remaining players are ready
            const allPlayersReady = lobby.playersData.length > 0 && 
              lobby.playersData.every(player => player.isReady);
      
            // If all players are ready, start the game
            if (allPlayersReady) {
              lobby.gameInProgress = true;
              startRouletteGame(io, lobby); 
            }
      
            // Notify all players in the room that a player has left
            io.to('Roulette-1').emit('receiveMessage', {
              userId: 'server',
              text: `${username} left the roulette game!`
            });
          }
        }
      
        // Update the lobby data and notify other players
        updateLobby(gameName, lobbyNumber, username, 'removePlayer');
        // Leave the room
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
        const winners = lobbies.Roulette[0].winners;
        winners.push(
          {'name':username, 'payout': payout, 'betamount':betAmount});
        //send the winner list back
        io.to('Roulette-1').emit('receiveMessage', {
          userId: 'server', 
          text: `${username} won ${payout} betting ${betAmount}!`
        });
        //io.to('1').emit('gameResults', winners);  
     
      });
   

      socket.on('joinRoulette', ( user) => {
        const lobby = lobbies.Roulette[0];
        if(!user.username){
          return;
        }

        // Remove any existing instance of this user first
        lobby.playersData = lobby.playersData.filter(p => p.username !== user.username);
      
        socket.join('RouletteGame');
        lobby.playersData.push({
          ...user,
          isReady: false
        });

        io.to('Roulette-1').emit('receiveMessage', {
          userId: 'server', 
          text: `${user.username} joined the roulette game!`
        });
      });

      function startRouletteGame(io, lobby) {
        io.to('Roulette-1').emit('receiveMessage', {
          userId: 'server', 
          text: `All players are ready, starting the game!`
        });
        lobby.prizeNumber = 0; 
        lobby.winners = [];
        const prizeNumber = Math.floor(Math.random() * 36);
    
        io.to('RouletteGame').emit('startSpin', true);   
        io.to('RouletteGame').emit('listenRoulettePrizeNumber', prizeNumber);
        lobby.prizeNumber = parseInt(rouletteData[prizeNumber]?.option);
      
        setTimeout(() => {
          io.to('RouletteGame').emit('startSpin', false); 
          io.to('RouletteGame').emit('spinTime', 5);
          lobby.gameInProgress = false;
          lobby.playersData.forEach(player => {
            player.isReady = false;
          });
        }, 20000);
      }

      socket.on('startRouletteSpin', ( username, isReady, lobbyNumber ) => {
        const lobby = lobbies.Roulette[0];
     
        if (!lobby) {
          console.error(`Lobby with number ${lobbyNumber} not found!`);
          return;
        }

        if (lobby.gameInProgress) {
          return;
        }

        if(username){
          const player = lobby.playersData.find(p => p.username === username);
          if (!player) {
            console.error(`Player with username ${username} not found in lobby ${lobbyNumber}`);
            return;
          }
          player.isReady = isReady;
        }
      
        const allPlayersReady = lobby.playersData.length > 0 && 
                             lobby.playersData.every(p => p.isReady);
                             
        if(allPlayersReady){
          lobby.gameInProgress = true;
          startRouletteGame(io, lobby);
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
          if (Array.isArray(winner)) {
            const winnerNames = winner.map(w => w.playerName).join(', ');
            const bestHand = winner[0].bestHand.name || 'BY DEFAULT';
      
            io.to(room).
              emit('newText', `It's a tie! The winners are ${winnerNames} with a ${bestHand}`);
          } else {
            const bestHand = winner.bestHand.name || 'BY DEFAULT';
            io.to(room).emit('newText', `The winner is ${winner.playerName} with a ${bestHand}`);
          }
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
  return io;
}

export default setup;
