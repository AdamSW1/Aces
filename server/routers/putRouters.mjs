import express from 'express';

import {updateUser, updateScore} from '../controllers/controllers.mjs';

const routerPut = express.Router();

routerPut.put('/user/update', updateUser);

routerPut.put('/score/update', updateScore);

export default routerPut;

