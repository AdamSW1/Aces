import Shuffle from 'shuffle';
import {evaluateHand, evaluateHighCard} from '../utils/poker_utils.mjs';
const lobbies = {
  Blackjack: [
    {
      'lobby':1,
      'playerCount':0,
      'players': []
    },
    {
      'lobby':2,
      'playerCount':0,
      'players': []
    },
    {
      'lobby':3,
      'playerCount':0,
      'players': []
    },
    {
      'lobby':4,
      'playerCount':0,
      'players': []
    },
    {
      'lobby':5,
      'playerCount':0,
      'players': []
    },
  ],
  Poker: [
    {
      'lobby':1,
      'playerCount':0,
      'players': [],
      'deck': [],
      'communityCards': [],
      'pot': 0,
      'currentPlayerIndex': 0,
      'winner': null
    },
    {
      'lobby':2,
      'playerCount':0,
      'players': [],
      'deck': [],
      'communityCards': [],
      'pot': 0,
      'currentPlayerIndex': 0,
      'winner': null
    },
    {
      'lobby':3,
      'playerCount':0,
      'players': [],
      'deck': [],
      'communityCards': [],
      'pot': 0,
      'currentPlayerIndex': 0,
      'winner': null
    },
    {
      'lobby':4,
      'playerCount':0,
      'players': [],
      'deck': [],
      'communityCards': [],
      'pot': 0,
      'currentPlayerIndex': 0,
      'winner': null
    },
    {
      'lobby':5,
      'playerCount':0,
      'players': [],
      'deck': [],
      'communityCards': [],
      'pot': 0,
      'currentPlayerIndex': 0,
      'winner': null
    },
  ],
  Roulette: [
    {
      'lobby':1,
      'playerCount':0,
      'players': [],
      'playersData':[],
      'prizeNumber':null,
      'gameInProgress':false,
      'winners' : []
    },
   
  ],
};

function getLobbiesPlayerCount(game){
  const lobbyPlayerCount = [];
  lobbies[game].map( (l)=>{
    lobbyPlayerCount.push(
      {
        'lobby':l.lobbies,
        'playerCount':l.playerCount
      }
    );
  });
  return lobbyPlayerCount;
}

function getLobbyPlayerNames(game, lobbyNumber){
  const playerNames = [];
  const lobby = lobbies[game].find(l => Number(l.lobby) === Number(lobbyNumber));
  lobby.players.forEach(p => playerNames.push(p.username));

  return lobby;
}

async function getRooms(req, res){
  const rooms = ['Red', 'Blue'];
  res.json(rooms);
}

async function getLobbies(req, res){

  const game = req.params.gameName;

  const gameLobbies = [];

  lobbies[game].forEach((lobby)=>{
    gameLobbies.push(lobby);
  });

  res.json(gameLobbies);
}

function updateLobby(game, lobbyNumber, username, action){

  lobbyNumber = Number(lobbyNumber);

  if(action === 'addPlayer'){
    lobbies[game].map(l => {
      if(l.lobby === lobbyNumber){
        l.playerCount = l.playerCount + 1;
        l.players.push(username);
      }
    });
  }

  if(action === 'removePlayer'){
    lobbies[game].map(l => {
      if(l.lobby === lobbyNumber){
        l.playerCount = l.playerCount - 1;
        const index = l.players.indexOf(username);
        l.players.splice(index, 1);
      }
    });
  }
}
const SMALL_BLIND = 10;
const BIG_BLIND = 20;



  




function updatePokerLobby(lobbyNumber, action) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if(action === 'startGame') {
    lobby.winner = null;
    lobby.deck = Shuffle.shuffle();
    lobby.players.forEach(player => {
      player.hand = [];
      for (let i = 0; i < 2; i++) {
        player.hand = lobby.deck.draw(2);
      }
    });
    lobby.communityCards = [];
    if(lobby.players.length > 1) {
      lobby.players[0].chips -= SMALL_BLIND;
      lobby.players[1].chips -= BIG_BLIND;
      lobby.pot = BIG_BLIND + SMALL_BLIND;
    } else {
      lobby.players[0].chips -= SMALL_BLIND;
      lobby.pot = SMALL_BLIND;
    }

  }
  if(action === 'updateDeck') {
    if (lobby.communityCards.length < 3) {
      lobby.communityCards = lobby.deck.draw(3);
    } else if (lobby.communityCards.length === 3) {
      lobby.communityCards = lobby.communityCards.concat(lobby.deck.draw(1));
    } else if (lobby.communityCards.length === 4) {
      lobby.communityCards = lobby.communityCards.concat(lobby.deck.draw(1));
    } else {
      const activePlayers = lobby.players.filter(player => !player.hasFolded);
      const playerHands = activePlayers.map((player) => {
        const bestHand = evaluateHand(player.hand, lobby.communityCards);
        return { playerName: player.username, bestHand: bestHand, hand: player.hand };
      });
    
      const sortedPlayers = playerHands.sort((a, b) => {
        if (b.bestHand.rank !== a.bestHand.rank) {
          return b.bestHand.rank - a.bestHand.rank;
        }
        for (let i = 0; i < a.bestHand.highCard.length; i++) {
          if (b.bestHand.highCard[i] !== a.bestHand.highCard[i]) {
            return b.bestHand.highCard[i] - a.bestHand.highCard[i]; 
          }
        }
        return 0;
      });
      
      const highestRank = sortedPlayers[0].bestHand.rank;
      let winners = sortedPlayers.filter(player => 
        player.bestHand.rank === highestRank && 
        JSON.stringify(player.bestHand.highCard) === 
        JSON.stringify(sortedPlayers[0].bestHand.highCard)
      );
      console.log(winners);
      if(winners.length > 1) {
        let most = evaluateHighCard(winners[0].hand);
        for(let i = 1; i < winners.length; i++) {
          if(evaluateHighCard(winners[i].hand) > most) {
            most = evaluateHighCard(winners[i].hand);
          }
        }
        winners = winners.filter(player => evaluateHighCard(player.hand) !== most);
        console.log('I am in here');
      }
      lobby.winner = winners.length === 1 ? winners[0] : winners;
    }
  }

  if (action === 'payBuyIn') {
    lobby.players.forEach(player => {
      if (player.balance >= 1000 && !player.hasPaid) {
        player.balance -= 1000;
        player.hasPaid = true;
      }
    });
  }

}

function getWinner(lobbyNumber) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (lobby) {
    if(lobby.winner) {
      if (Array.isArray(lobby.winner)) {
        const winners = lobby.winner.map(w => lobby.players.find(p => p.username === w.playerName));
        const splitPot = Math.floor(lobby.pot / winners.length);
        let remainingChips = lobby.pot % winners.length;
    
        winners.forEach((winner) => {
          winner.chips += splitPot;
          if (remainingChips > 0) {
            winner.chips += 1;
            remainingChips--;
          }
        });
    
        return lobby.winner;
      } else {
        const winner = lobby.players.find(p => p.username === lobby.winner.playerName);
        winner.chips += lobby.pot;
        return lobby.winner;
      }

    }
    return lobby.winner;
  } else {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }
}

function getPot(lobbyNumber) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (lobby) {
    return lobby.pot;
  } else {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }
}

function getCommunityCards(lobbyNumber, game) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies[game].find(l => l.lobby === lobbyNumber);
  if (lobby) {
    return lobby.communityCards;
  } else {
    return `Lobby ${lobbyNumber} not found for game ${game}.`;
  }
}

function getHand(lobbyNumber, game, username) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies[game].find(l => l.lobby === lobbyNumber);

  if (!lobby) {
    return { error: `Lobby ${lobbyNumber} not found in game ${game}` };
  }

  const player = lobby.players.find(p => p.username === username);

  if (!player) {
    return { error: `Player ${username} not found in lobby ${lobbyNumber}` };
  }

  return { username: player.username, hand: player.hand };
}

function getChips(lobbyNumber, game, username) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies[game].find(l => l.lobby === lobbyNumber);

  if (!lobby) {
    return { error: `Lobby ${lobbyNumber} not found in game ${game}` };
  }

  const player = lobby.players.find(p => p.username === username);

  if (!player) {
    return { error: `Player ${username} not found in lobby ${lobbyNumber}` };
  }

  return { username: player.username, chips: player.chips };
}

function getCalled(lobbyNumber, game, username) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies[game].find(l => l.lobby === lobbyNumber);

  if (!lobby) {
    return { error: `Lobby ${lobbyNumber} not found in game ${game}` };
  }

  const player = lobby.players.find(p => p.username === username);

  if (!player) {
    return { error: `Player ${username} not found in lobby ${lobbyNumber}` };
  }

  return { username: player.username, hasCalled: player.hasCalled };
}


function pokerPay(lobbyNumber, username) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (lobby) {
    const player = lobby.players.find(p => p.username === username);
    if (player) {
      player.hasPaid = true;
    }
  }
  return lobby.players;
}

function nextTurn(lobbyNumber, currentPlayerIndex) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);

  if (!lobby) {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }

  lobby.players[currentPlayerIndex].hasPlayed = true;

  const activePlayers = lobby.players.filter(player => !player.hasFolded);
  let nextIndex = (currentPlayerIndex + 1) % lobby.players.length;
  while (lobby.players[nextIndex].hasFolded) {
    nextIndex = (nextIndex + 1) % lobby.players.length;
  }

  if(activePlayers.length === 1) {
    lobby.winner = { playerName: lobby.players[nextIndex].username, bestHand: 'default' };
  }

  lobby.currentPlayerIndex = nextIndex;
  return lobby.currentPlayerIndex;
}

function pokerRaise(lobbyNumber, username, betAmount) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (!lobby) {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }

  lobby.players.forEach((player) => {
    if(player.username === username) {
      player.chips -= betAmount;
      lobby.pot += betAmount;
    } else {
      player.hasCalled = false;
    }
  });

  return lobby.pot;

}

function pokerCall(lobbyNumber, username, betAmount) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (!lobby) {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }

  const player = lobby.players.find(p => p.username === username);
  if (player) {
    player.hasCalled = true;
    player.chips -= betAmount;
    lobby.pot += betAmount;
  }

  return lobby.pot;
}

function pokerFold(lobbyNumber, username) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (!lobby) {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }

  const player = lobby.players.find(p => p.username === username);
  if (player) {
    player.hasFolded = true;
  }
}
function getPlayerFold(lobbyNumber, username) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);

  if (!lobby) {
    return { error: `Lobby ${lobbyNumber} not found in game Poker` };
  }

  const player = lobby.players.find(p => p.username === username);

  if (!player) {
    return { error: `Player ${username} not found in lobby ${lobbyNumber}` };
  }

  return { username: player.username, hasFolded: player.hasFolded };
}

function everyonePlayed(lobbyNumber) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (!lobby) {
    return { error: `Lobby ${lobbyNumber} not found in game Poker` };
  }

  const activePlayers = lobby.players.filter(player => !player.hasFolded);
  const allPlayed = activePlayers.every(player => player.hasPlayed);

  if (allPlayed) {
    lobby.players.forEach(player => player.hasPlayed = false);
    console.log(`All players have played. Starting a new round.`);
  }

  return allPlayed;
}

export{getLobbies, getRooms, updateLobby, getLobbiesPlayerCount, getLobbyPlayerNames, 
  updatePokerLobby, getCommunityCards, getHand, pokerPay, nextTurn, getWinner, getChips,
  getPot, pokerRaise, getCalled, pokerCall, pokerFold, getPlayerFold, everyonePlayed, lobbies};