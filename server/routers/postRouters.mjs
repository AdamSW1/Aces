import express from 'express';

import {login} from '../controllers/controllers.mjs';

const routerPost = express.Router();


routerPost.post('/auth', login);

export default routerPost;
