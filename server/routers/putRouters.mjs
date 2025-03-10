import express from 'express';

import {updateUser, updateWinning, isAuthenticated} from '../controllers/controllers.mjs';

const routerPut = express.Router();

routerPut.put('/user/update', isAuthenticated, updateUser);

routerPut.put('/winning/update', isAuthenticated, updateWinning);

export default routerPut;

