import express from 'express';
import {getUserByName, HelloWorld, getUsers, 
  getGames, getItems, getScores, login, isAuthenticated} from './controllers.mjs';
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

router.get('/api/logout', isAuthenticated, function (req, res) {
  req.session.destroy(function(err) {
    if (err) {
      return res.sendStatus(500);
    }
    res.clearCookie('id');
    res.sendStatus(200);
  });  
});

export default router;