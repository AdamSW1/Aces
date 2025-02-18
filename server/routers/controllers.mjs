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
    const scores = await Score.find({gameId: gameData[0]._id, 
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

async function updateUserInventory(req, res) {
  const { userName, itemsName} = req.body;

  if (!userName || !itemsName ) {
    return res.status(400).json({ message: 'user name and item name are required' });
  }

  try {
    const itemData = await Promise.all(itemsName.map(item => Item.find({ name: item })));
    const itemId = itemData.map(item => item[0]._id);
    const user = await User.findOneAndUpdate(
      { name: userName },
      { inventory: itemId }, 
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    // req.session.user = user;
    // req.session.save(err => {
    //   if (err) {
    //     return res.status(500).json({ message: 'Failed to update session' });
    //   }
    //   res.json({ user: user });
    // });

    res.json({user});
  } catch (error) {
    console.error('Error updating user:', error.message);
    res.status(500).json({ error: 'Server error while updating user' });
  }
}

export {getUserByName, HelloWorld, getUsers, 
  getGames, getItems, getScores, addUserToDatabase, updateUserInventory};