import express from 'express';

import {updateUser, updateWinning, isAuthenticated} from '../controllers/controllers.mjs';

const routerPut = express.Router();

/**
 * @swagger
 * /user/update:
 *   put:
 *     summary: Update user information
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized, authentication required
 */
routerPut.put('/user/update', isAuthenticated, updateUser);

/**
 * @swagger
 * /winning/update:
 *   put:
 *     summary: Update user winnings
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               gameId:
 *                 type: string
 *               amount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Winnings updated successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized, authentication required
 */
routerPut.put('/winning/update', isAuthenticated, updateWinning);

export default routerPut;
