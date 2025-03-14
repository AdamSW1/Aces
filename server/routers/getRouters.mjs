import express from 'express';
import {getUserByName, getUsers, 
  getGames, getItems, getWinnings, 
  isAuthenticated, 
  checkSession, getGameByName, 
  getItemsByName, getItemsByType} from '../controllers/controllers.mjs';
import {getLobbies, getRooms, getHand, getChips, 
  getCalled,
  getPlayerFold} from '../controllers/chatroomController.mjs';
const routerGet = express.Router();

routerGet.get('/user/:username', isAuthenticated, getUserByName);

routerGet.get('/users', isAuthenticated, getUsers);

routerGet.get('/games', isAuthenticated, getGames);

routerGet.get('/items', isAuthenticated, getItems);

routerGet.get('/game/:gamename', isAuthenticated, getGameByName);

routerGet.get('/items/name/:name', isAuthenticated, getItemsByName);

routerGet.get('/items/type/:type', isAuthenticated, getItemsByType);

routerGet.get('/winnings/:userName/:gameName', isAuthenticated, getWinnings);


routerGet.get('/protected',
  isAuthenticated,
  function (req, res) {
    res.sendStatus(200); 
  }
);

routerGet.get('/logout', isAuthenticated, function (req, res) {
  req.session.destroy(function(err) {
    if (err) {
      return res.sendStatus(500);
    }
    res.clearCookie('id');
    res.sendStatus(200);
  });  
});

routerGet.get('/checkSession', checkSession);

routerGet.get('/chats/', getRooms);
routerGet.get('/chats/tables/:gameName', getLobbies);

routerGet.get('/getHand/:game/:lobbyNumber/:username', (req, res) => {
  const { game, lobbyNumber, username } = req.params;
  const hand = getHand(lobbyNumber, game, username);
  res.json(hand);
});

routerGet.get('/getChips/:game/:lobbyNumber/:username', (req, res) => {
  const { game, lobbyNumber, username } = req.params;
  const hand = getChips(lobbyNumber, game, username);
  res.json(hand);
});

routerGet.get('/getCalled/:game/:lobbyNumber/:username', (req, res) => {
  const { game, lobbyNumber, username } = req.params;
  const hand = getCalled(lobbyNumber, game, username);
  res.json(hand);
});

routerGet.get('/getFolded/:game/:lobbyNumber/:username', (req, res) => {
  const { lobbyNumber, username } = req.params;
  const hand = getPlayerFold(lobbyNumber, username);
  res.json(hand);
});

export default routerGet;