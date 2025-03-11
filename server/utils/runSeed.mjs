import { getShoes, createGames, createItem, createWinnings, createUsers } from './seed.mjs';
import { start } from '../bin/www';
try {
  start();
  await Promise.all([
    getShoes(),
    // createGames(),
    // createItem(),
    // createWinnings(),
    // createUsers(),
  ]);
} catch (e) {
  console.error('could not seed');
  console.dir(e);
} finally {
 
  process.exit();
}
