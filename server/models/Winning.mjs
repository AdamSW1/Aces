import {Schema, model} from 'mongoose';

const WinningSchema = new Schema({
  gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true},
  winning: {type: Number, default: 0}
});

const Winning = model('Winning', WinningSchema);
export default Winning;  
