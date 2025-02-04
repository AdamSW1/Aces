import {Schema, model} from 'mongoose';
import Item from './Item.mjs';

const UserSchema = new Schema({
  userid: {type: Number, required: true},
  name: {type: String, required: true},
  age: {type: Number, required: true, min: 18},
  balance: {type: Number},
  favGames: {type: [String]},
  inventory: {type: [{Item}]}

});

const User = model('User', UserSchema);

export default User;