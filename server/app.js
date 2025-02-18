import express from 'express';
import router from './routers/routers.mjs';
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
    maxAge: 120000,
    secure: secure,
    httpOnly: true,
    sameSite: 'strict'
  }
}));

app.use('/api', router);



const server = http.createServer(app);

// // Add browser caching
// app.use(function (req, res, next) {
//   res.set('Cache-control', 'public, max-age=1209600');
//   next();
// });

app.use(express.static('../client/dist/'));



export default server;