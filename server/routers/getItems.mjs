import express from 'express';

import {
  getItems,
  isAuthenticated,
  getItemsByName,
  getItemsByType,
  getItemsById,
} from '../controllers/controllers.mjs';


const routerGetItems = express.Router();

// Add browser caching to cache items for two weeks
routerGetItems.use(function (req, res, next) {
  res.set('Cache-control', 'public, max-age=1209600');
  next();
});

/**
 * @swagger
 * /items/name/{name}:
 *   get:
 *     summary: Get items by name
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: The name of the item to search for.
 *     responses:
 *       200:
 *         description: Items retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGetItems.get('/items/name/:name', isAuthenticated, getItemsByName);

/**
 * @swagger
 * /items/id/{id}:
 *   get:
 *     summary: Get items by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the item to search for.
 *     responses:
 *       200:
 *         description: Item retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 *       404:
 *         description: Item not found
 *       500:
 *         description: Server error while fetching item
 */
routerGetItems.get('/items/id/:id', isAuthenticated, getItemsById);

/**
 * @swagger
 * /items/type/{type}:
 *   get:
 *     summary: Get items by type
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *         description: The type of items to search for.
 *     responses:
 *       200:
 *         description: Items retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGetItems.get('/items/type/:type', isAuthenticated, getItemsByType);

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Get qll items
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Items retrieved successfully
 *       401:
 *         description: Unauthorized, authentication required
 */
routerGetItems.get('/items', isAuthenticated, getItems);


export default routerGetItems;

