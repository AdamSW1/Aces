import mongoose, {Schema, model} from 'mongoose';

const CommentSchema = new Schema({
  name: {type: String, required: true},
  DOB: {type: Date, required: true},
  balance: {type: Number, required: false},
  
});