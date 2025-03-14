import express from 'express';
import {getUserByName, getUsers, 
  getGames, getItems, getWinnings, 
  isAuthenticated, 
  checkSession, getGameByName, getGameById} from '../controllers/controllers.mjs';
import {getLobbies, getRooms, getHand, getChips, 
  getCalled,
  getPlayerFold} from '../controllers/chatroomController.mjs';
const routerGet = express.Router();

/**
 * @swagger
 * /user/{username}:
 *   get:
 *     summary: Get user by username
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User data retrieved successfully
 */
routerGet.get('/user/:username', isAuthenticated, getUserByName);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 */
routerGet.get('/users', isAuthenticated, getUsers);

/**
 * @swagger
 * /games:
 *   get:
 *     summary: Get all games
 *     responses:
 *       200:
 *         description: List of games retrieved successfully
 */
routerGet.get('/games', isAuthenticated, getGames);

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
 */
routerGet.get('/game/:gamename', isAuthenticated, getGameByName);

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
 */
routerGet.get('/game/id/:id', isAuthenticated, getGameById);

/**
 * @swagger
 * /items/{name}:
 *   get:
 *     summary: Get items by name
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Items retrieved successfully
 */
routerGet.get('/items/:name', isAuthenticated, getItems);

/**
 * @swagger
 * /winnings/{userName}/{gameName}:
 *   get:
 *     summary: Get winnings for a user in a game
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: gameName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Winnings data retrieved successfully
 */
routerGet.get('/winnings/:userName/:gameName', isAuthenticated, getWinnings);

/**
 * @swagger
 * /protected:
 *   get:
 *     summary: Protected route
 *     responses:
 *       200:
 *         description: Access granted
 */
routerGet.get('/protected', isAuthenticated, (req, res) => {
  res.sendStatus(200);
});

/**
 * @swagger
 * /logout:
 *   get:
 *     summary: Logout user and destroy session
 *     responses:
 *       200:
 *         description: Logout successful
 */
routerGet.get('/logout', isAuthenticated, (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.sendStatus(500);
    }
    res.clearCookie('id');
    res.sendStatus(200);
  });
});

/**
 * @swagger
 * /checkSession:
 *   get:
 *     summary: Check user session status
 *     responses:
 *       200:
 *         description: Session is active
 */
routerGet.get('/checkSession', checkSession);

/**
 * @swagger
 * /chats:
 *   get:
 *     summary: Get all chat rooms
 *     responses:
 *       200:
 *         description: Chat rooms retrieved successfully
 */
routerGet.get('/chats/', getRooms);

/**
 * @swagger
 * /chats/tables/{gameName}:
 *   get:
 *     summary: Get lobbies for a game
 *     parameters:
 *       - in: path
 *         name: gameName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lobbies retrieved successfully
 */
routerGet.get('/chats/tables/:gameName', getLobbies);

/**
 * @swagger
 * /getHand/{game}/{lobbyNumber}/{username}:
 *   get:
 *     summary: Get player's hand in a game lobby
 */
routerGet.get('/getHand/:game/:lobbyNumber/:username', (req, res) => {
  const { game, lobbyNumber, username } = req.params;
  const hand = getHand(lobbyNumber, game, username);
  res.json(hand);
});

/**
 * @swagger
 * /getChips/{game}/{lobbyNumber}/{username}:
 *   get:
 *     summary: Get player's chips in a game lobby
 */
routerGet.get('/getChips/:game/:lobbyNumber/:username', (req, res) => {
  const { game, lobbyNumber, username } = req.params;
  const hand = getChips(lobbyNumber, game, username);
  res.json(hand);
});

/**
 * @swagger
 * /getCalled/{game}/{lobbyNumber}/{username}:
 *   get:
 *     summary: Get player's call status in a game lobby
 */
routerGet.get('/getCalled/:game/:lobbyNumber/:username', (req, res) => {
  const { game, lobbyNumber, username } = req.params;
  const hand = getCalled(lobbyNumber, game, username);
  res.json(hand);
});

/**
 * @swagger
 * /getFolded/{game}/{lobbyNumber}/{username}:
 *   get:
 *     summary: Get player's fold status in a game lobby
 */
routerGet.get('/getFolded/:game/:lobbyNumber/:username', (req, res) => {
  const { lobbyNumber, username } = req.params;
  const hand = getPlayerFold(lobbyNumber, username);
  res.json(hand);
});

export default routerGet;
