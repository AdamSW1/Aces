import {Schema, model} from 'mongoose';

const GameSchema = new Schema({
  name: { type: String, required: true },
  scores: {type: [{String, Number}]}
});

const Game = model('Game', GameSchema);
export default Game;  
