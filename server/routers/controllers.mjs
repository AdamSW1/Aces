import User from '../models/User.mjs';
import Game from '../models/Game.mjs';
import Item from '../models/Item.mjs';
import Score from '../models/Score.mjs';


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

export {getUserByName, HelloWorld, getUsers, getGames};