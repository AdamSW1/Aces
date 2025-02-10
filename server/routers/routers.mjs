import express from 'express';
import {getUserByName, HelloWorld, getUsers, getGames} from './controllers.mjs';
const router = express.Router();

router.get('/HelloWorld', HelloWorld);

router.get('/users/:username', getUserByName);

router.get('/users', getUsers);

router.get('/games', getGames);


export default router;