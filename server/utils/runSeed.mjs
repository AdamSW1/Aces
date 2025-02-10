import { getShoes } from './seed.mjs';
import { start } from '../bin/www';
try {
  start();
  await Promise.all([
    getShoes()
  ]);
} catch (e) {
  console.error('could not seed');
  console.dir(e);
} finally {
 
  process.exit();
}
