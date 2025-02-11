import {Schema, model} from 'mongoose';

const ScoreSchema = new Schema({
  gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true},
  score: {type: Number, default: 0}
});

const Score = model('Score', ScoreSchema);
export default Score;  
