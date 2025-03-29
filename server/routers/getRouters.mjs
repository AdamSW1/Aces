import express from 'express';
import {
  getUserByName, 
  getUsers,
  isAuthenticated,
  checkSession, 
  getLossesLeaderboard,
  getGameLeaderboard,
  getWinningsByGame,
  getWinningsByUser,
  getLootbox
} from '../controllers/controllers.mjs';
import {
  getLobbies, getRooms, getHand, getChips,
  getCalled,
  getPlayerFold
} from '../controllers/chatroomController.mjs';
import { checkRoleOrSelf } from '../utils/roleMiddleware.mjs';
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
routerGet.get('/user/:username',
  isAuthenticated,
  checkRoleOrSelf(['owner', 'admin']),
  getUserByName);

/**
 * @swagger
 * /lootbox/{userId}:
 *   get:
 *     summary: Get lootbox by userId
 *     parameters:
 *       - in: path
 *         userId: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lootbox data retrieved successfully
 */
routerGet.get('/lootbox/:userId',
  isAuthenticated,
  checkRoleOrSelf(['owner', 'admin']),
  getLootbox);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 */
routerGet.get('/users', isAuthenticated, checkRoleOrSelf(['owner', 'admin']), getUsers);

/**
 * @swagger
 * /leaderboard:
 *   get:
 *     summary: Get 20 users with most balance lost
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 */
routerGet.get('/leaderboard', getLossesLeaderboard);

/**
 * @swagger
 * /leaderboard/{name}:
 *   get:
 *     summary: Get 20 biggest winners for a given game
 *     parameters:
 *       - in: path
 *         name: gameName
 *         required: true
 *         schema:
 *           type: string
 *         description: The name of the game to get the leaderboard for.
 *     responses:
 *       200:
 *         description: Leaderboard retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGet.get('/leaderboard/:gameId', isAuthenticated, getGameLeaderboard);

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
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGet.get('/winnings/:username/:gameName',
  isAuthenticated,
  checkRoleOrSelf(['owner', 'admin']),
  getWinningsByGame);

  /**
 * @swagger
 * /winnings/{userName}:
 *   get:
 *     summary: Get winnings for a user in all ganes
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Winnings data retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGet.get('/winnings/:username',
  isAuthenticated,
  checkRoleOrSelf(['owner', 'admin']),
  getWinningsByUser);

/**
 * @swagger
 * /protected:
 *   get:
 *     summary: Protected route
 *     responses:
 *       200:
 *         description: Access granted
 *       401:
 *         description: Unauthorized, authentication required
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
 *       401:
 *         description: Unauthorized, authentication required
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
