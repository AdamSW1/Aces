import {Schema, model} from 'mongoose';

const UserSchema = new Schema({
  name: { type: String, required: true, unique: true, minlength: 2, maxlength:30 },
  email: {type: String, required: true, unique: true},
  age: { type: Number, required: true, min: 18 },
  losses: { type: Number, min: 0},
  pfp: { type: String },
  balance: { type: Number },
  favGames: [{ type: Schema.Types.ObjectId, ref: 'Game' }],  
  inventory: [{ type: Schema.Types.ObjectId, ref: 'Item' }]  
});


const User = model('User', UserSchema);

export default User;