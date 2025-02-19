import express from 'express';
import {getUserByName, HelloWorld, getUsers, 
  getGames, getItems, getScores, login, 
  isAuthenticated, addUserToDatabase, 
  checkSession, updateUser, updateUserInventory, 
  updateUserFavGames, updateUserBalance} from './controllers.mjs';
const router = express.Router();

router.get('/HelloWorld', HelloWorld);

router.get('/users/:username', getUserByName);

router.get('/users', getUsers);

router.get('/games', getGames);

router.get('/items/:name', getItems);

router.get('/scores/:userName/:gameName', getScores);

router.post('/auth', login);

router.get('/protected',
  isAuthenticated,
  function (req, res) {
    res.sendStatus(200); 
  }
);

router.get('/logout', isAuthenticated, function (req, res) {
  req.session.destroy(function(err) {
    if (err) {
      return res.sendStatus(500);
    }
    res.clearCookie('id');
    res.sendStatus(200);
  });  
});

router.post('/addUser', addUserToDatabase);

router.put('/user/inventory', updateUserInventory);

router.put('/user/favGame', updateUserFavGames);

router.put('/user/balance', updateUserFavGames);

router.get('/checkSession', checkSession);

router.put('/user/update', updateUser);

export default router;