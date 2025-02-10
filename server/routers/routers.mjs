import express from 'express';
import {getUserByName, HelloWorld} from './controllers.mjs';
const router = express.Router();

router.get('/HelloWorld', HelloWorld);

router.get('/users/:username', getUserByName);



export default router;