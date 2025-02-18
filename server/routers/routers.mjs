import express from 'express';
import {getUserByName, HelloWorld, getUsers, 
  getGames, getItems, getScores, 
  addUserToDatabase, updateUserInventory} from './controllers.mjs';
const router = express.Router();

router.get('/HelloWorld', HelloWorld);

router.get('/users/:username', getUserByName);

router.get('/users', getUsers);

router.get('/games', getGames);

router.get('/items/:name', getItems);

router.get('/scores/:userName/:gameName', getScores);

router.post('/addUser', addUserToDatabase);

router.put('/user/inventory', updateUserInventory);


export default router;