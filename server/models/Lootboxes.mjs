import {Schema, model} from 'mongoose';

const LootboxSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true},
    casesOpened: {type: Number, default: 0},
    valueLost: {type: Number, default: 0},
    valueWon: {type: Number, default: 0}
});

const lootbox = model('lootbox', LootboxSchema);
export default lootbox;  
