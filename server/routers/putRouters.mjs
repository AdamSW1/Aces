import express from 'express';

import {updateUser, isAuthenticated} from '../controllers/controllers.mjs';

const routerPut = express.Router();

routerPut.put('/user/update', isAuthenticated, updateUser);

export default routerPut;

