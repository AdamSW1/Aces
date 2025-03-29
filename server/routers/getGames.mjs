import express from 'express';
import {
  getGames,
  isAuthenticated,
  getGameByName,
  getGameById,
} from '../controllers/controllers.mjs';

const routerGetGames = express.Router();

// Add browser caching to cache games for two weeks
routerGetGames.use(function (req, res, next) {
  res.set('Cache-control', 'public, max-age=1209600');
  next();
});

/**
 * @swagger
 * /games:
 *   get:
 *     summary: Get all games
 *     responses:
 *       200:
 *         description: List of games retrieved successfully
 */
routerGetGames.get('/games', isAuthenticated, getGames);

/**
 * @swagger
 * /game/{gamename}:
 *   get:
 *     summary: Get game by name
 *     parameters:
 *       - in: path
 *         name: gamename
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Game data retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGetGames.get('/game/:gamename', isAuthenticated, getGameByName);

/**
 * @swagger
 * /game/id/{id}:
 *   get:
 *     summary: Get game by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Game data retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGetGames.get('/game/id/:id', isAuthenticated, getGameById);

export default routerGetGames;
