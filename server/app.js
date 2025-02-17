import express from 'express';
import router from './routers/routers.mjs';
import http  from 'node:http';
import compression from 'compression';

const app = express();

app.use(compression());

app.use(express.json());

app.use('/api', router);



const server = http.createServer(app);

// // Add browser caching
// app.use(function (req, res, next) {
//   res.set('Cache-control', 'public, max-age=1209600');
//   next();
// });

app.use(express.static('../client/dist/'));

export default server;