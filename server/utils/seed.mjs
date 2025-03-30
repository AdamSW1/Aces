import Item from '../models/Item.mjs';
import Game from '../models/Game.mjs';
import Winning from '../models/Winning.mjs';
import User from '../models/User.mjs';
import Lootbox from '../models/Lootboxes.mjs';
import fsP from 'fs/promises';
import fs from 'fs';
import csv from 'csv-parser';

/**
 * gets shoes from shoes csv file and inserts to db
 */
async function getShoes() {
  const results = [];
  try {
    await fsP.access('./data/nike_shoes_sales.csv'); 
    const stats = await fsP.stat('./data/nike_shoes_sales.csv');
    if (stats.isFile()){
      await new Promise((resolve, reject) => {
        fs.createReadStream('./data/nike_shoes_sales.csv').
          pipe(csv()).
          on('data', (data)=>{
            let imagesArray;
            try {
              imagesArray = JSON.parse(data.images); 
              if (!Array.isArray(imagesArray)) throw new Error(); 
            } catch {
              imagesArray = [data.images]; 
            }
            const modifiedData = {
              type: 'nike shoes',
              name: data.product_name,
              price: (data.sale_price / 100).toFixed(2),
              images: imagesArray
            };
            results.push(modifiedData);
          }).
          on('end', ()=>{
            resolve();
          }).
          on('error', (error) => {
            reject(new Error(`Error reading CSV File: ${error.message}`));
          });
      });
    }
    console.log(results);
    await Item.insertMany(results);
    console.log('nike shoes have been successfully added to the database!');
  } catch(e){
    throw new Error(e);
  }
}

/**
 * gets watches from watches csv file and inserts to db
 */
async function getWatches() {
  const results = [];
  try {
    await fsP.access('./data/watches.csv'); 
    const stats = await fsP.stat('./data/watches.csv');
    if (stats.isFile()){
      await new Promise((resolve, reject) => {
        fs.createReadStream('./data/watches.csv').
          pipe(csv()).
          on('data', (data)=>{
            const prices = data.prices.split('₹');
            const inrPrice = prices[1]?.replace(/,/g, '');
            const dollarPrices = parseFloat(inrPrice);
            const modifiedData = {
              type: 'watches',
              name: data.titles,
              price: dollarPrices.toFixed(2),
              images: data.images_links
            };
            results.push(modifiedData);
          }).
          on('end', ()=>{
            resolve();
          }).
          on('error', (error) => {
            reject(new Error(`Error reading CSV File: ${error.message}`));
          });
      });
    }
    console.log(results);
    await Item.insertMany(results);
    console.log('watches have been successfully added to the database!');
  } catch(e){
    throw new Error(e);
  }
}

/**
 * Creates an item and inserts it the db
 */
async function createItem() {
  const item = [{name: 'shoe', price: 200, images: ['link']}];
  try {
    console.log(item);
    await Item.insertMany(item); 
    console.log('Users have been successfully added to the database!');
  } catch (error) {
    console.error('Error inserting users:', error);
  }
}

/**
 * add a few hardcoded games to the db
 */
async function createGames() {
  const games = [{name: 'Blackjack'}, {name: 'Solitaire'}, {name: 'Roulette'}, 
    {name: 'Slots'}, {name: 'Poker'}];
  try {
    console.log(games);
    await Game.insertMany(games);
    console.log('Games have been inserted to the database!');
  } catch (error) {
    console.error('Error inserting games: ', error);
  }
}

/**
 * add a few hardcoded winnings to the db
 */
async function createWinnings() {
  const winnings = [{gameId: '67aa665e278280c55215319b', 
    userId: '67aa7b35f3785b2f21441955', winning: 200}, 
  {gameId: '67aa665e278280c55215319a', userId: '67aa7b35f3785b2f21441955', winning: 400}];
  try {
    console.log(winnings);
    await Winning.insertMany(winnings);
    console.log('winnings have been inserted to the database!');
  } catch (error) {
    console.error('Error inserting winnings: ', error);
  }
}

/**
 * add a few hardcoded users to the db
 */
async function createUsers() {
  const users = [{name: 'Test', email:'test@gmail.com', age: 18, balance: 200,
    favGames: ['67aa665e278280c55215319b'], 
    inventory: ['67aa665e278280c55215319f']}];
  try {
    console.log(users);
    await User.insertMany(users);
    console.log('Users have been inserted to the database!');
  } catch (error) {
    console.error('Error inserting Users: ', error);
  }
}

/**
 * add one hardcoded lootbox objects to the db
 */
async function createLootbox() {
  const lootbox = [{userId: '67aa7b35f3785b2f21441955' }];
  try {
    console.log(lootbox);
    await Lootbox.insertMany(lootbox);
    console.log('Users have been inserted to the database!');
  } catch (error) {
    console.error('Error inserting Users: ', error);
  }
}

export {getShoes, createGames, createWinnings, createUsers, createItem, getWatches, createLootbox}; 

