import express from 'express';
import {getUserByName, getUsers, 
  getGames, getItems, getWinnings, 
  isAuthenticated, 
  checkSession, getGameByName} from '../controllers/controllers.mjs';
import {getLobbies, getRooms} from '../controllers/chatroomController.mjs';
const routerGet = express.Router();

routerGet.get('/user/:username', isAuthenticated, getUserByName);

routerGet.get('/users', isAuthenticated, getUsers);

routerGet.get('/games', isAuthenticated, getGames);

routerGet.get('/game/:gamename', isAuthenticated, getGameByName);

routerGet.get('/items/:name', isAuthenticated, getItems);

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


// for unknown /api routes
routerGet.use((req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

export default routerGet;