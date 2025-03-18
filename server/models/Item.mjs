import {Schema, model} from 'mongoose';

const ItemSchema = new Schema({
  name: { type: String, required: true },
  type: {type: String, required: true},
  price: {type: Number, required: true},
  images: {type: [String]},
});

const Item = model('Item', ItemSchema);
export default Item;  
