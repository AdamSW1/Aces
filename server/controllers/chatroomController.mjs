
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

function updateLobby(game, lobbyNumber, action){

  lobbyNumber = Number(lobbyNumber);

  if(action === 'addPlayer'){
    lobbies[game].map(l => {
      if(l.lobby === lobbyNumber){
        l.playerCount = l.playerCount + 1;
      }
    });
  }

  if(action === 'removePlayer'){
    lobbies[game].map(l => {
      if(l.lobby === lobbyNumber){
        l.playerCount = l.playerCount - 1;
      }
    });
  }
  // const playerCount = lobbies[game].find(l=> l.lobby === lobbyNumber);
  // console.log(playerCount);
}

export{getLobbies, getRooms, updateLobby, getLobbiesPlayerCount};