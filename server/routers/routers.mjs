import express from 'express';
import {getUserByName, HelloWorld, getUsers, 
<<<<<<< HEAD
  getGames, getItems, getScores, login, isAuthenticated} from './controllers.mjs';
=======
  getGames, getItems, getScores, addUserToDatabase} from './controllers.mjs';
>>>>>>> 791eebf613260429c9d9d5574f4408e42c50c323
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
router.get('/addUser', addUserToDatabase);


export default router;