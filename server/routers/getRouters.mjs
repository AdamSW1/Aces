import express from 'express';
import {getUserByName, getUsers, 
  getGames, getItems, getScores, 
  isAuthenticated, 
  checkSession, getGameByName} from '../controllers/controllers.mjs';
const routerGet = express.Router();

routerGet.get('/user/:username', isAuthenticated, getUserByName);

routerGet.get('/users', getUsers);

routerGet.get('/game/:gamename', getGameByName);

routerGet.get('/games', isAuthenticated, getGames);

routerGet.get('/items/:name', isAuthenticated, getItems);

routerGet.get('/scores/:userName/:gameName', isAuthenticated, getScores);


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
routerGet.get('/chats/lobbies/:gameName', getLobbies);

export default routerGet;