import {Schema, model} from 'mongoose';

const GameSchema = new Schema({
  name: { type: String, required: true }
});

const Game = model('Game', GameSchema);
export default Game;  
