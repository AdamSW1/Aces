import { getShoes, createGames, createItem, createScores, createUsers } from './seed.mjs';
import { start } from '../bin/www';
try {
  start();
  await Promise.all([
    // createGames(),
    // createItem(),
    // createScores(),
    createUsers(),
    // getShoes()

  ]);
} catch (e) {
  console.error('could not seed');
  console.dir(e);
} finally {
 
  process.exit();
}
