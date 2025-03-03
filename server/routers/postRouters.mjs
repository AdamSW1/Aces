import express from 'express';

import {login, addUserToDatabase} from '../controllers/controllers.mjs';

const routerPost = express.Router();

routerPost.post('/auth', login);

routerPost.post('/addUser', addUserToDatabase);

export default routerPost;
