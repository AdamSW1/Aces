import express from 'express';
import {
  getGames,
  isAuthenticated,
  getGameByName,
  getGameById,
} from '../controllers/controllers.mjs';

const routerGetGames = express.Router();

export default routerGetGames;
