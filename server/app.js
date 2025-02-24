import express from 'express';
import routerGet from './routers/getRouters.mjs';
import routerPost from './routers/postRouters.mjs';
import routerPut from './routers/putRouters.mjs';
import http  from 'node:http';
import compression from 'compression';
import session from 'express-session';

const app = express();
app.use(express.json());
app.use(compression());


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




const server = http.createServer(app);

// // Add browser caching
// app.use(function (req, res, next) {
//   res.set('Cache-control', 'public, max-age=1209600');
//   next();
// });

app.use(express.static('../client/dist/'));

app.use((req, res, next) => {
  const error = new Error('Route not found');
  error.status = 404;
  next(error);
});

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  return res.status(error.status).json({ message: error.message });
});

export default server;