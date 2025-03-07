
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
  Solitaire: [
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
      'commmunityCards': [],
      'pot': 0
    },
    {
      'lobby':2,
      'playerCount':0,
      'players': [],
      'deck': [],
      'commmunityCards': [],
      'pot': 0
    },
    {
      'lobby':3,
      'playerCount':0,
      'players': [],
      'deck': [],
      'commmunityCards': [],
      'pot': 0
    },
    {
      'lobby':4,
      'playerCount':0,
      'players': [],
      'deck': [],
      'commmunityCards': [],
      'pot': 0
    },
    {
      'lobby':5,
      'playerCount':0,
      'players': [],
      'deck': [],
      'commmunityCards': [],
      'pot': 0
    },
  ],
  Roulette: [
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
  Slots: [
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
  ]
};

function getLobbiesPlayerCount(game){
  const lobbyPlayerCount = [];
  lobbies[game].map( (l)=>{
    lobbyPlayerCount.push(
      {
        'lobby':l.lobby,
        'playerCount':l.playerCount
      }
    );
  });
  return lobbyPlayerCount;
}

function getLobbyPlayerNames(game, lobbyNumber){
  const playerNames = [];
  const lobby = lobbies[game].find(l => Number(l.lobby) === Number(lobbyNumber));
  console.log(lobby);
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
  // const lobby = lobbies[game].find(l=> l.lobby === lobbyNumber);
  // console.log(lobby);
}

function updatePokerLobby(user, lobbyNumber, action) {

}

export{getLobbies, getRooms, updateLobby, getLobbiesPlayerCount, getLobbyPlayerNames};