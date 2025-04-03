import User from '../models/User.mjs';
import Game from '../models/Game.mjs';
import Item from '../models/Item.mjs';
import Lootbox from '../models/Lootboxes.mjs';
import Winning from '../models/Winning.mjs';
import {OAuth2Client} from 'google-auth-library';
import dotenv from 'dotenv';
import cache from 'memory-cache';
dotenv.config();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
// 1 week time to live for caching
const CACHE_TTL = 300000; 

/**
 * gets a specific user from db depending on a name input
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns that user object if it exists
 */
async function getUserByName(req, res, next){
  const username = req.params.username;
  try {
    const userData = await User.find({name: username});
    if (userData.length === 0) {
      const error =  new Error('User not found');
      error.status = 404;
      next(error);
    }

    res.json({userData}); 
  }catch (e) {
    console.error(`Error while fetching user for name ${username}: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * gets a specific game from db depending on a gamename input
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns that game object if it exists
 */
async function getGameByName(req, res, next){
  const gamename = req.params.gamename;
  try {
    const gameData = await Game.find({name: gamename});
    if (gameData.length === 0) {
      const error =  new Error('Game not found');
      error.status = 404;
      next(error);
    }

    res.json({gameData}); 
  }catch (e) {
    console.error(`Error while fetching game for name ${gamename}: `, e.message);
    const error =  new Error('Server error while fetching game');
    error.status = 500;
    next(error);
  }
}

/**
 * gets a specific game from db depending on a id input
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns that game object if it exists
 */
async function getGameById(req, res, next){
  const id = req.params.id;
  try {
    const gameData = await Game.find({_id: id});
    if (gameData.length === 0) {
      const error =  new Error('Game not found');
      error.status = 404;
      next(error);
    }

    res.json({gameData}); 
  }catch (e) {
    console.error(`Error while fetching game for name ${id}: `, e.message);
    const error =  new Error('Server error while fetching game');
    error.status = 500;
    next(error);
  }
}

/**
 * get all user objects from the db
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an object of an array of user objects 
 */
async function getUsers(req, res, next){
  try {
    const userData = await User.find();
    
    if (userData.length === 0) {
      const error =  new Error('User not found');
      error.status = 404;
      next(error);
    }
    res.json({userData}); 
  }catch (e) {
    console.error(`Error while fetching users: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * get all games objects from the db
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an object of an array of games objects 
 */
async function getGames(req, res, next) {
  const cacheKey = `all-games`;
  
  // Check cache
  const cachedData = cache.get(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }

  try {
    const games = await Game.find();

    if (games.length === 0) {
      const error =  new Error('Games not found');
      error.status = 404;
      next(error);
    }
    
    // Cache the result
    cache.put(cacheKey, {games}, CACHE_TTL);

    res.json({games}); 
  }catch (e) {
    console.error(`Error while fetching games: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * get all items objects from the db
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an object of an array of items objects 
 */
async function getItems(req, res, next) {
  const cacheKey = `all-items`;

  // Check cache
  const cachedData = cache.get(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }

  try {
    const items = await Item.find();

    if (items.length === 0) {
      const error =  new Error('Items not found');
      error.status = 404;
      next(error);
    }

    // Cache the result
    cache.put(cacheKey, {items}, CACHE_TTL);

    res.json({items}); 
  }catch (e) {
    console.error(`Error while fetching games: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * get item object by name
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an item object
 */
async function getItemsByName(req, res, next) {
  const name = req.params.name;
  try {
    const itemData = await Item.find({name: name});
    if (itemData.length === 0) {
      const error =  new Error('Items not found');
      error.status = 404;
      next(error);
    }
    res.json({itemData});
  } catch (e){
    console.error(`Error while fetching items: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}


/**
 * Get item object by ID
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * Returns an item object
 */
async function getItemsById(req, res, next) {
  const itemId = req.params.id; 
  const cacheKey = `item-${itemId}`;

  // Check cache
  const cachedData = cache.get(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }
  try {
    const itemData = await Item.find({_id: itemId});
    
    if (!itemData) {
      const error = new Error('Item not found');
      error.status = 404;
      return next(error);
    }

    // Cache the result
    cache.put(cacheKey, {itemData}, CACHE_TTL);

    res.json({ itemData });
  } catch (e) {
    console.error(`Error while fetching item: `, e.message);
    const error = new Error('Server error while fetching item');
    error.status = 500;
    next(error);
  }
}

/**
 * get all items with a certain type
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * return list of item objects
 */
async function getItemsByType(req, res, next) {
  const type = req.params.type;
  try {
    const itemData = await Item.find({type: type});
    if (itemData.length === 0) {
      const error =  new Error('Items not found');
      error.status = 404;
      next(error);
    }
    res.json({itemData});
  } catch (e){
    console.error(`Error while fetching items: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * Gets the 20 users who have lost the most money on the site.
 * @param {*} req 
 * @param {*} res 
 * @param {*} next
 * returns an array of Users. 
 */
async function getLossesLeaderboard(req, res, next){
  try {
    const leaderboardData = await User.find({'losses': { $gt: 0 } }).limit(10).sort({'losses': -1});

    if (leaderboardData.length === 0) {
      const error =  new Error('No Users found for the leaderboard');
      error.status = 404;
      next(error);
    }
    res.json({leaderboardData}); 
  }catch (e) {
    console.error(`Error while fetching losses leaderboard: `, e.message);
    const error =  new Error('Server error while fetching losses leaderboard');
    error.status = 500;
    next(error);
  }
}

/**
 * Gets the top 20 winners for a provided game
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns the top 20 users with the most winnings
 */
async function getGameLeaderboard(req, res, next){
  const gameId = req.params.gameId;
  try {
    const winnings = await Winning.
      find({gameId: gameId, 'winning': { $gt: 0 }}).
      limit(10).
      sort({'winning': -1});
    if (!winnings) {
      const error =  new Error('Winnings not found');
      error.status = 404;
      next(error);
    }
    // Query user data that isn't in the Winnings table. (specifically need usernames)
    const leaderboardData = await Promise.all(
      winnings.map(async (winner) => {
        const user = await User.find({ _id: winner.userId });
        return {
          username: user[0].name,
          winnings: winner
        };
      })
    );

    res.json({leaderboardData});
  } catch (e) {
    console.error(`Error while fetching game leaderboard: `, e.message);
    const error =  new Error(`Server error while fetching game leaderboard`);
    error.status = 500;
    next(error);
  }
}

/**
 * get all winnings objects for a user
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an object of an array of winnings objects 
 */
async function getWinningsByGame(req, res, next) {
  const game = req.params.gameName;
  const user = req.params.username;
  try {
    const gameData = await Game.find({name: game});
    const userData = await User.find({name: user});
    if (gameData === 0 || userData === 0){
      const error =  new Error('Games or Users not found');
      error.status = 404;
      next(error);
    }
    const winnings = await Winning.find({gameId: gameData[0]._id, 
      userId: userData[0]._id});
    if (!winnings) {
      const error =  new Error('winnings not found');
      error.status = 404;
      next(error);
    }
    res.json({winnings});
  } catch (e) {
    console.error(`Error while fetching winnings: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * get all winnings objects for a user in a specific game
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an object of an array of winnings objects 
 */
async function getWinningsByUser(req, res, next) {
  const user = req.params.username;
  try {
    const userData = await User.find({name: user});
    if (userData === 0){
      const error =  new Error(' User not found');
      error.status = 404;
      next(error);
    }
    const winnings = await Winning.find({userId: userData[0]._id});
    if (!winnings) {
      const error =  new Error('winnings not found');
      error.status = 404;
      next(error);
    }
    res.json({winnings});
  } catch (e) {
    console.error(`Error while fetching winnings: `, e.message);
    const error =  new Error('Server error while fetching users');
    error.status = 500;
    next(error);
  }
}

/**
 * get user specific lootbox object from the db
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns an object of an array of lootbox objects 
 */
async function getLootbox(req, res, next) {
  const Id = req.params.userId;
  try {
    const lootbox = await Lootbox.find({userId: Id});
    if (!lootbox) {
      const error =  new Error('lootbox not found');
      error.status = 404;
      next(error);
    }
    res.json({lootbox});
  } catch (e) {
    console.error(`Error while fetching lootbox: `, e.message);
    const error =  new Error('Server error while fetching lootbox');
    error.status = 500;
    next(error);
  }
}

/**
 * logs in a user
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns a user object
 */
async function login(req, res, next) {
  const {token} = req.body;
  if (!token) {
    return res.sendStatus(400);
  }

  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID
  });
  if (!ticket) {
    return res.sendStatus(401);
  }

  const { name, email, picture, role } = ticket.getPayload();

  try {
    const user = await User.findOneAndUpdate(
      { email: email },
      {
        $setOnInsert: { name: name },
        email: email,
        pfp: picture,
        role: role
      },
      { upsert: true, returnDocument: 'after' }
    );
    if (!user) {
      const error =  new Error('Failed to create or retrieve user');
      error.status = 500;
      next(error);
    }
    req.session.regenerate(err => {
      if (err) {
        const error =  new Error('Failed to create token');
        error.status = 500;
        next(error);
      }
    
      req.session.user = user;
      req.session.save(err => {
        if (err) {
          const error =  new Error('Failed to save session');
          error.status = 500;
          next(error);
        }
        return res.json({user: user});
      });
    });

  } catch (e) {
    console.error('Error while logging in the user:', e.message);
    const error =  new Error('Server error during login');
    error.status = 500;
    next(error);
  }
}

/**
 * checks to see if a user is logged in 
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns an error if user is not logged in
 */
function isAuthenticated(req, res, next) {
  if (!req.session.user){
    return res.sendStatus(401);
  }
  next();
}

/**
 * Adds a new user to the database
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * returns that new user object
 */
async function addUserToDatabase(req, res, next) {
  const newUser = req.body;
  try {
    const userToAdd = new User({
      name:newUser.name, email:newUser.email, age:newUser.age, losses: newUser.losses,  
      pfp: newUser.pfp, balance: newUser.balance, 
      favGames: newUser.favGames, inventory: newUser.inventory
    });
    await userToAdd.save();
    res.json({userToAdd}); 
  } catch (e) {
    console.error(`Error while saving the user ${newUser.username}: `, e.message);
    const error =  new Error('Server error while adding new User');
    error.status = 500;
    next(error);
  }
}

/**
 * Checks if their is a current user session
 * @param {*} req 
 * @param {*} res 
 * returns the user in the session as an object
 */
function checkSession(req, res) {
  res.json({user: req.session.user});
}

/**
 * updates a specific winning object
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns the newly updated winning object
 */
async function updateWinning(req, res, next) {
  const { userId, gameId, winning } = req.body;
  if (!userId || !gameId || winning === undefined) {
    const error =  new Error('name and email are required to identify the winning');
    error.status = 400;
    return next(error);
  }

  const updates = {};
  if (winning !== undefined) updates.winning = winning;

  try {
    const updatedWinning = await Winning.findOneAndUpdate(
      { userId: userId, gameId: gameId },
      { $set: updates},
      { new: true, upsert: true }
    );
    res.json({ winning: updatedWinning });
  } catch (errorM) {
    console.error('Error updating winning:', errorM.message);
    const error =  new Error('Server error while updating winning');
    error.status = 500;
    return next(error);
  }
}

/**
 * updates a specific lootbox object
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns the newly updated lootbox object
 */
async function updateLootbox(req, res, next) {
  const { userId, casesOpened, valueLost, valueWon } = req.body;
  if (!userId) {
    const error =  new Error('userId is required to identify the lootbox');
    error.status = 400;
    return next(error);
  }

  const updates = {};
  if (casesOpened !== undefined) updates.casesOpened = casesOpened;
  if (valueLost !== undefined) updates.valueLost = valueLost;
  if (valueWon !== undefined) updates.valueWon = valueWon;

  try {
    const updatedLootbox = await Lootbox.findOneAndUpdate(
      { userId: userId },
      { $set: updates},
      { new: true, upsert: true }
    );
    res.json({ lootbox: updatedLootbox });
  } catch (errorM) {
    console.error('Error updating lootbox:', errorM.message);
    const error =  new Error('Server error while updating lootbox');
    error.status = 500;
    return next(error);
  }
}

/**
 * updates a specific user
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns the updated user object
 */
async function updateUser(req, res, next) {
  const { 
    email,
    name,
    age,
    favGames,
    inventory,
    losses,
    balance,
    status,
    role,
    timeoutTime,
    timeoutCount,
    timeoutDate 
  } = req.body;

  if (!email) {
    const error = new Error('Email is required to identify the user');
    error.status = 400;
    return next(error);
  }
  const updates = {};
  if (name !== undefined) updates.name = name;
  if (age !== undefined) updates.age = age;
  if (favGames !== undefined) updates.favGames = favGames;
  if (inventory !== undefined) updates.inventory = inventory;
  if (losses !== undefined) updates.losses = losses;
  if (balance !== undefined) updates.balance = balance;
  if (status !== undefined) updates.status = status;
  if (role !== undefined) updates.role = role;
  if (timeoutTime !== undefined) updates.timeoutTime = timeoutTime;
  if (timeoutCount !== undefined) updates.timeoutCount = timeoutCount;
  if (timeoutDate !== undefined) updates.timeoutDate = timeoutDate;


  try {
    const user = await User.findOneAndUpdate(
      { email: email },
      { $set: updates},
      { new: true }
    );

    if (!user) {
      const error =  new Error('User not found');
      error.status = 404;
      return next(error);
    }

    if(req.session && req.session.user.email === email){
      req.session.user = user;
      req.session.save(err => {
        if (err) {
          const error =  new Error('Failed to update session');
          error.status = 500;
          return next(error);
        }
        res.json({ user: user });
      });
    }
  } catch (errorM) {
    console.error('Error updating user:', errorM.message);
    const error =  new Error('Server error while updating user');
    error.status = 500;
    return next(error);
  }
}


export {getUserByName, getUsers, getGames, getItems, getWinningsByGame, addUserToDatabase, 
  login, isAuthenticated, checkSession, getLossesLeaderboard, getGameLeaderboard,
  updateUser, updateWinning, getGameByName, getItemsByName, getItemsByType, getGameById, 
  getItemsById, getWinningsByUser, getLootbox, updateLootbox};
