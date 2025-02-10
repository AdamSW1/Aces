import { getShoesData } from './readFile.mjs';
import Item from '../models/Item.mjs';


async function getShoes() {
  const data = await Promise.all([
    await getShoesData('./data/nike_shoes_sales.csv'),
  ]);
  try {
    console.log(data);
    await Item.insertMany(data); 
    console.log('Users have been successfully added to the database!');
  } catch (error) {
    console.error('Error inserting users:', error);
  }
}

export {getShoes};

