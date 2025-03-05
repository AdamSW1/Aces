import express from 'express';

import {updateUser, updateScore, isAuthenticated} from '../controllers/controllers.mjs';

const routerPut = express.Router();

routerPut.put('/user/update', isAuthenticated, updateUser);

routerPut.put('/score/update', isAuthenticated, updateScore);

export default routerPut;

