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

/**
 * Retrieves the player count for each lobby of a given game
 * @param {String} game - Name of the game
 * @returns {Array} - List of lobbies and their player count
 */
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

/**
 * Get list of player names depending of the game and lobby number
 * @param {String} game - Game name 
 * @param {Number} lobbyNumber - Lobby number
 * @returns {Array} - List of player names
 */
function getLobbyPlayerNames(game, lobbyNumber){
  const playerNames = [];
  const lobby = lobbies[game].find(l => Number(l.lobby) === Number(lobbyNumber));
  lobby.players.forEach(p => playerNames.push(p.username));

  return lobby;
}

/**
 * Retrieve available rooms
 * 
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @returns {void} Sends a JSON response containing the list of rooms
 */
async function getRooms(req, res){
  const rooms = ['Red', 'Blue'];
  res.json(rooms);
}

/**
 * Get all possible lobbies from specific game
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
async function getLobbies(req, res){

  const game = req.params.gameName;

  const gameLobbies = [];

  lobbies[game].forEach((lobby)=>{
    gameLobbies.push(lobby);
  });

  res.json(gameLobbies);
}

/**
 * Updates the player count and list of players in a given lobby
 * 
 * @param {string} game - The name of the game
 * @param {number} lobbyNumber - The number of the lobby
 * @param {string} username - The username of the player to be added or removed
 * @param {String} action - The action to perform: 'addPlayer' or 'removePlayer'
 */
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

////////////////////Poker//////////////////////////
const SMALL_BLIND = 10;
const BIG_BLIND = 20;

/**
 * Updates the poker lobby based on the action provided 
 * starting a game, updating the deck
 * 
 * @param {number} lobbyNumber - The number of the poker lobby
 * @param {String} action - The action to perform: 
 * 'startGame' to begin the game, 'updateDeck' to update the deck with community cards.
 */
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
      const playerHands = activePlayers.map(player => ({
        playerName: player.username,
        bestHand: evaluateHand(player.hand, lobby.communityCards),
        hand: player.hand
      }));
    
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
        player.bestHand.highCard.every((value, index) => 
          value === sortedPlayers[0].bestHand.highCard[index]
        )
      );
      if (winners.length > 1) {
        const highCardValues = winners.map(player => ({
          player,
          highCardValue: evaluateHighCard(player.hand)
        }));
    
        const maxHighCard = Math.max(...highCardValues.map(p => p.highCardValue));
        winners = highCardValues.
          filter(p => p.highCardValue === maxHighCard).
          map(p => p.player);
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

/**
 * Handles finding the winner(s) of the poker game
 * Gives or splits the reward to the winner(s)
 * @param {Number} lobbyNumber - Lobby number
 * @returns {Object} The lobby winner
 */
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

/**
 * Handles getting the current pot value
 * @param {Number} lobbyNumber - The lobby winner
 * @returns {Number} - Pot value
 */
function getPot(lobbyNumber) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies['Poker'].find(l => l.lobby === lobbyNumber);
  if (lobby) {
    return lobby.pot;
  } else {
    return `Lobby ${lobbyNumber} not found for game Poker.`;
  }
}

/**
 * Handles getting the lobby's community card
 * @param {Number} lobbyNumber - The lobby number
 * @param {String} game - The game name (Always poker)
 * @returns {Array<Object>}- The current lobby's community cards 
 */
function getCommunityCards(lobbyNumber, game) {
  lobbyNumber = Number(lobbyNumber);
  const lobby = lobbies[game].find(l => l.lobby === lobbyNumber);
  if (lobby) {
    return lobby.communityCards;
  } else {
    return `Lobby ${lobbyNumber} not found for game ${game}.`;
  }
}

/**
 * Handles getting a specific user's poker hand
 * @param {Number} lobbyNumber - The lobby number
 * @param {*} game - The game name (Always poker)
 * @param {*} username - The username of the user
 * @returns {Array<Object>} - The user's poker hand
 */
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

/**
 * Handles getting the specific user's chips
 * @param {Number} lobbyNumber - The lobby number 
 * @param {String} game - The game name (Always poker)
 * @param {String} username - The username of the user
 * @returns {Number} The specific user's chips
 */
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

/**
 * Handles checking if the user called
 * @param {Number} lobbyNumber - The lobby number 
 * @param {*} game - The lobby name
 * @param {*} username - The username of user
 * @returns {Object} - User object with boolean to check if user called
 */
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

/**
 * Handles checking and setting if players have payed
 * @param {Number} lobbyNumber - The lobby number 
 * @param {*} username  - The username of the specif user
 * @returns {Array} - List of players
 */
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

/**
 * Handles the next turn logic in poker
 * Changes the player that can play (active player)
 * @param {Number} lobbyNumber - The lobby number 
 * @param {Number} currentPlayerIndex - The player index in the list
 * @returns {Number} The index of player that can play
 */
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

/**
 * Handles raising the bet amount
 * Increases the pot
 * Removes the bet amount from the user's chips
 * @param {Number} lobbyNumber - The lobby number
 * @param {String} username - The username of the user
 * @param {Number} betAmount - The amount of chips the user wants to bet
 * @returns {Number} The new pot value
 */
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
      player.hasPlayed = false;
    }
  });

  return lobby.pot;

}

/**
 * Handles the call logic
 * Removes chips from the user that called
 * Increases the pot
 * @param {Number} lobbyNumber - the lobby number 
 * @param {String} username - the user's username
 * @param {Number} betAmount - The bet amount the user has to match
 * @returns {Number} - The new pot value
 */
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

/**
 * Handles the folding logic
 * Sets the specific user to folded (not playing)
 * @param {Number} lobbyNumber - The lobby number
 * @param {String} username - The user's username
 */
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

/**
 * Checks if a specific user folded
 * @param {Number} lobbyNumber - The lobby number
 * @param {String} username - The user's username 
 * @returns {Object} User object with the hasFolded boolean
 */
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

/**
 * Checks if every player has played
 * @param {Number} lobbyNumber - Lobby number 
 * @returns {Boolean} - If every user played
 */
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