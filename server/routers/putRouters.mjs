import express from 'express';

import {updateUser} from '../controllers/controllers.mjs';

const routerPut = express.Router();

routerPut.put('/user/update', updateUser);

export default routerPut;

