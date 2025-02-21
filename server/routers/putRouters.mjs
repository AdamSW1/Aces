import express from 'express';

import {updateUser, updateUserInventory, 
  updateUserFavGames, updateUserBalance} from '../controllers/controllers.mjs';

const routerPut = express.Router();


routerPut.put('/user/inventory', updateUserInventory);

routerPut.put('/user/favGame', updateUserFavGames);

routerPut.put('/user/balance', updateUserBalance);

routerPut.put('/user/update', updateUser);

export default routerPut;

