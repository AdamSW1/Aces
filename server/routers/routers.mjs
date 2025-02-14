import express from 'express';
import {getUserByName, HelloWorld, getUsers, 
  getGames, getItems, getScores} from './controllers.mjs';
const router = express.Router();

router.get('/HelloWorld', HelloWorld);

router.get('/users/:username', getUserByName);

router.get('/users', getUsers);

router.get('/games', getGames);

router.get('/items/:name', getItems);

router.get('/scores/:userName/:gameName', getScores);


export default router;