import express from 'express';

import {
  getItems,
  isAuthenticated,
  getItemsByName,
  getItemsByType,
  getItemsById,
} from '../controllers/controllers.mjs';


const routerGetItems = express.Router();

export default routerGetItems;

