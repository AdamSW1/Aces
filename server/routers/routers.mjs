import express from 'express';
import HelloWorld from './controllers.mjs';
const router = express.Router();

router.get('/HelloWorld', HelloWorld);

export default router;