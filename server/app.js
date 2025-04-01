import express from 'express';
import routerGet from './routers/getRouters.mjs';
import routerGetItems from './routers/getItems.mjs';
import routerGetGames from './routers/getGames.mjs';
import routerPost from './routers/postRouters.mjs';
import routerPut from './routers/putRouters.mjs';
import http from 'node:http';
import compression from 'compression';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import mongoose from 'mongoose';

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Aces',
      version: '1.0.0',
    },
  },
  apis: ['./routers/getGames.mjs', './routers/getItems.mjs', './routers/getRouters.mjs', 
    './routers/postRouters.mjs', './routers/putRouters.mjs'], 
};

const options = {
  swaggerOptions: {
    supportedSubmitMethods: []
  }
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, options));
app.use(express.json());
app.use(compression());
app.set('trust proxy', 1);

const server = http.createServer(app);  
  
let secure = true;
if (app.get('env') === 'development' || app.get('env') === 'test') {
  secure = false;
}

app.use(session({
  secret: process.env.SECRET ?? 'UNSECURE',
  name: 'id',
  saveUninitialized: false,
  resave: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    secure: secure,
    httpOnly: true,
    sameSite: 'strict'
  }
}));

app.use('/api', routerGet);
app.use('/api', routerPost);
app.use('/api', routerPut);

// Add browser caching to cache games/items for two weeks
app.use(function (req, res, next) {
  res.set('Cache-control', 'public, max-age=1209600');
  next();
});

app.use('/api', routerGetGames);
app.use('/api', routerGetItems);

app.get('/api/health', (req, res) => {
  res.set('Cache-Control', 'max-age=300');
  const data = {};
  data.healthy = true;
  data.dbStatus = mongoose.STATES[mongoose.connection.readyState];
  data.date = Date();
  return res.status(200).json(data);
});

app.use(express.static(path.join(__dirname, '../client/dist/')));

app.use(express.static(path.join(__dirname, '../public')));

function html(req, res, next) {
  if(req.accepts('text/html')) {
    return next();
  }

  return next('route');
}

app.get('*', html, function(req, res) {
  res.sendFile('index.html', {root: '../client/dist'});
});

// Handle 404 errors and serve the custom 404 page
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../client/dist', '404.html'));
});


// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  return res.status(error.status).json({ message: error.message });
});


// General error-handling middleware 
// this has to come after all the other error handlers
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).sendFile(path.join(__dirname, '../client/dist', '500.html'));
});

export default server;