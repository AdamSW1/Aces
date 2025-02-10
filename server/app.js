import express from 'express';
import router from './routers/routers.mjs';
import http  from 'node:http';
import compression from 'compression';

const app = express();

app.use(compression());

app.use('/api', router);

const server = http.createServer(app);

// // Add browser caching
// app.use(function (req, res, next) {
//   res.set('Cache-control', 'public, max-age=1209600');
//   next();
// });


// app.use('/api', router);
// //caching static files
// app.use(express.static('../client/dist/', {maxAge: 1209600}));

export default server;