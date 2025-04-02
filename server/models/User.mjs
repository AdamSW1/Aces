import {Schema, model} from 'mongoose';

const UserSchema = new Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true, 
    minlength: 2, 
    maxlength:30, 
    match: [/^[a-zA-Z0-9\s]+$/, 'Name can only contain letters, numbers, and spaces'] },
  email: {type: String, required: true, unique: true},
  age: { type: Number, required: true, min: 18 },
  losses: { type: Number, min: 0, default: 0},
  pfp: { type: String },
  balance: { type: Number, default: 0 },
  favGames: [{ type: Schema.Types.ObjectId, ref: 'Game' }],  
  inventory: [{ type: Schema.Types.ObjectId, ref: 'Item' }],
  status: {type: String, default: 'incomplete'},
  role: {type: String, default: 'client'},
  timeoutTime: {type: Number, default: 0},
  timeoutCount: {type: Number, default: 0},
  timeoutDate: {type: Date},
  
});


const User = model('User', UserSchema);

export default User;