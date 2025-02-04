import { get } from 'mongoose';
import { getShoesData } from './readFile';


const shoes = await getShoesData('./data/nike_shoes_sales.csv');


