import User from '../models/User.mjs';
import Game from '../models/Game.mjs';
import Item from '../models/Item.mjs';
import Score from '../models/Score.mjs';
import {OAuth2Client} from 'google-auth-library';
import dotenv from 'dotenv';
dotenv.config();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function HelloWorld(req, res) {
  try{
    res.status(200).json({'result': 'Hello World'});
  }catch{
    res.status(500).json({
      statu: 'error',
      statusCode: 500,
      error: 'Error while retrieving data'
    });
  }
}

async function getUserByName(req, res){
  const username = req.params.username;
  try {
    const userData = await User.find({name: username});

    if (userData.length === 0) {
      return res.status(404).json({ status: 404, message: 'User not found' });
    }

    res.json({userData}); 
  }catch (e) {
    console.error(`Error while fetching user for name ${username}: `, e.message);
    res.status(500).json({ status: 500, message: 'Server error while fetching users' });
  }
}

async function getUsers(req, res){
  try {
    const userData = await User.find();

    if (userData.length === 0) {
      return res.status(404).json({ status: 404, message: 'User not found' });
    }

    res.json({userData}); 
  }catch (e) {
    console.error(`Error while fetching users: `, e.message);
    res.status(500).json({ status: 500, message: 'Server error while fetching users' });
  }
}

async function getGames(req, res) {
  try {
    const games = await Game.find();

    if (games.length === 0) {
      return res.status(404).json({ status: 404, message: 'Games not found' });
    }

    res.json({games}); 
  }catch (e) {
    console.error(`Error while fetching games: `, e.message);
    res.status(500).json({ status: 500, message: 'Server error while fetching games' });
  }
}

async function getItems(req, res) {
  const name = req.params.name;
  try {
    const itemData = await Item.find({name: name});
    if (itemData.length === 0) {
      return res.status(404).json({ status: 404, message: 'Items not found' });
    }
    res.json({itemData});
  } catch (e){
    console.error(`Error while fetching items: `, e.message);
    res.status(500).json({ status: 500, message: 'Server error while fetching items' });
  }
}

async function getScores(req, res) {
  const game = req.params.gameName;
  const user = req.params.userName;
  try {
    const gameData = await Game.find({name: game});
    const userData = await User.find({name: user});
    if (gameData === 0 || userData === 0){
      return res.status(404).json({ status: 404, message: 'scores not found' });
    }
    const scores = await Score.findOne({gameId: gameData[0]._id, 
      userId: userData[0]._id});
    if (!scores) {
      return res.status(404).json({ status: 404, message: 'scores not found' });
    }
    res.json({scores});
  } catch (e) {
    console.error(`Error while fetching scores: `, e.message);
    res.status(500).json({ status: 500, message: 'Server error while fetching scores' });
  }
}

async function login(req, res) {
  if (!req.body.token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const {email, picture } = ticket.getPayload();
    const user = await User.findOne({ email });

    if (user) {
      if (!user.username || !user.age) {
        return res.json({ needsSetup: true, email });
      }

      return req.session.regenerate((err) => {
        if (err) {
          console.error('Session regeneration failed:', err);
          return res.status(500).json({ error: 'Server error during login' });
        }

        req.session.user = {
          id: user._id,
          name: user.username,
          email: user.email,
          picture: user.picture, 
          age: user.age,
        };

        res.json({ user: req.session.user });
      });
    }

    res.json({ needsSetup: true, email });
  } catch (e) {
    console.error('Error while logging in the user:', e.message);
    res.status(500).json({ error: 'Server error during login' });
  }
}

async function register(req, res) {
  const { email, username, age } = req.body;
  if (!email || !username || !age) {
    return res.status(400).json({ error: 'Email, username, and age are required' });
  }

  try {
    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        name:username,
        email:email,
        age:age,
        balance: 0,
        favGames: [],
        inventory: []
      });
    }

    user.username = username;
    user.age = age;
    await user.save();

    req.session.regenerate((err) => {
      if (err) {
        console.error('Session regeneration failed:', err);
        return res.status(500).json({ error: 'Server error during registration' });
      }

      req.session.user = {
        id: user._id,
        name: user.username,
        email: user.email,
        picture: user.picture,
        age: user.age,
      };

      res.json({ user: req.session.user, message: 'Profile updated successfully' });
    });
  } catch (e) {
    console.error('Error while registering user:', e.message);
    res.status(500).json({ error: 'Server error during registration' });
  }
}


function isAuthenticated(req, res, next) {
  if (!req.session.user){
    return res.sendStatus(401);
  }
  next();
}

async function addUserToDatabase(req, res) {
  const newUser = req.body;
  try {
    const userToAdd = new User({
      name:newUser.name, email:newUser.email, age:newUser.age, 
      balance: newUser.balance, favGames: newUser.favGames, inventory: newUser.inventory
    });
    await userToAdd.save();
    res.json({userToAdd}); 
  } catch (e) {
    console.error(`Error while saving the user ${newUser.username}: `, e.message);
    res.status(500).json({ status: 500, message: 'Server error while adding new User' });
  }
}

export {getUserByName, HelloWorld, getUsers, getGames, getItems, getScores, addUserToDatabase, 
  login, isAuthenticated, register};
