import { getShoes, createGames, createItem, createWinnings, createUsers } from './seed.mjs';
import { start } from '../bin/www';
try {
  start();
  await Promise.all([
    // createGames(),
    // createItem(),
    // createWinnings(),
    createUsers(),
    // getShoes()

  ]);
} catch (e) {
  console.error('could not seed');
  console.dir(e);
} finally {
 
  process.exit();
}
