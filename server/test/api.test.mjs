import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
import User from '../models/User.mjs';
import Item from '../models/Item.mjs';
import Winning from '../models/Winning.mjs';
import Game from '../models/Game.mjs';
import mongoose from 'mongoose';
import server from '../app.js';
import cache from 'memory-cache';
import { OAuth2Client } from 'google-auth-library';
import Lootbox from '../models/Lootboxes.mjs';

const expect = chai.expect;
const assert = chai.assert;
const serv = request(server);


describe('API Route Tests', () => {

  describe('Get /api/users', () => {
    before(() => {
      sinon.stub(User, 'find').resolves([{
        name: 'Danny',
        email: 'Dan@gmail.com',
        age: 18,
        losses: 0,
        pfp: 'picture Link',
        balance: 100,
        favGames: null,
        inventory: null,
        role: 'admin'
      }]);      

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable',
        role: 'admin'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/users').
        set('Cookie', cookies);
      expect(response.body.userData).to.deep.equal([{
        name: 'Danny', 
        email: 'Dan@gmail.com', 
        age: 18, 
        losses: 0,
        pfp: 'picture Link',
        balance: 100,
        favGames: null,
        inventory: null,
        role: 'admin'
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/users').
        set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/users').
        set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });

    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/games', () => {
    before(() => {
      // eslint-disable-next-line no-unused-vars
      const cachePutStub = sinon.stub(cache, 'put').returns();
      sinon.stub(Game, 'find').resolves([{
        name: 'Blackjack'
      },
      {
        name: 'Solitaire'
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/games').
        set('Cookie', cookies); 
      
      expect(response.body.games).to.deep.equal([{
        name:'Blackjack'
      }, {
        name: 'Solitaire'
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/games').
        set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/games').
        set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/game/gamename', () => {
    before(() => {
      sinon.stub(Game, 'find').resolves([{
        name: 'Blackjack'
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/game/Rida').
        set('Cookie', cookies);
      expect(response.body.gameData).to.deep.equal([{
        name: 'Blackjack'
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/game/Blackjack').
        set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/game/Blackjack').
        set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/game/id/:id', () => {
    let testGameId;
    before(() => {
      testGameId = new mongoose.Types.ObjectId();
      sinon.stub(Game, 'find').resolves([{
        _id: testGameId,
        name: 'Blackjack'
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get(`/api/game/id/${testGameId}`).
        set('Cookie', cookies);
      expect(response.body.gameData).to.deep.equal([{
        _id: testGameId.toString(),
        name: 'Blackjack'
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get(`/api/game/id/${testGameId}`).
        set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get(`/api/game/id/${testGameId}`).
        set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/user/username', () => {
    before(() => {
      sinon.stub(User, 'find').resolves([{
        name: 'Rida',
        email: 'Rida@gmail.com',
        age: 18,
        losses: 0,
        pfp: 'picture Link',
        balance: 100,
        favGames: null,
        inventory: null,
        role: 'admin'
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable',
        role: 'admin'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable',
            role: 'admin'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/user/Rida').
        set('Cookie', cookies);
      expect(response.body.userData).to.deep.equal([{
        name: 'Rida', 
        email: 'Rida@gmail.com', 
        age: 18, 
        losses: 0,
        pfp: 'picture Link',
        balance: 100,
        favGames: null,
        inventory: null,
        role: 'admin'
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/user/Rida').set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/user/Rida').set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/items/name/:name', () => {
    before(() => {
      sinon.stub(Item, 'find').resolves([{
        name: 'watch',
        type: 'watches',
        price: 100,
        images: null
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/items/name/watch').set('Cookie', cookies);
      
      expect(response.body.itemData).to.deep.equal([{
        name: 'watch',
        type: 'watches',
        price: 100,
        images: null
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/items/name/watch').set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/items/name/watch').set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/items/id/:id', () => {
    let testItemId;
    before(() => {
      testItemId = new mongoose.Types.ObjectId();
      sinon.stub(Item, 'find').resolves([{
        _id: testItemId,
        name: 'watch',
        type: 'watches',
        price: 100,
        images: null
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get(`/api/items/id/${testItemId}`).
        set('Cookie', cookies);
      expect(response.body.itemData).to.deep.equal([{
        _id: testItemId.toString(),
        name: 'watch',
        type: 'watches',
        price: 100,
        images: null
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get(`/api/items/id/${testItemId}`).
        set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get(`/api/items/id/${testItemId}`).
        set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/items/type/:type', () => {
    before(() => {
      sinon.stub(Item, 'find').resolves([{
        name: 'watch',
        type: 'watches',
        price: 100,
        images: null
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/items/type/watches').set('Cookie', cookies);
      
      expect(response.body.itemData).to.deep.equal([{
        name: 'watch',
        type: 'watches',
        price: 100,
        images: null
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/items/type/watch').set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/items/type/watch').set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/items', () => {
    before(() => {
      // eslint-disable-next-line no-unused-vars
      const cachePutStub = sinon.stub(cache, 'put').returns();
      sinon.stub(Item, 'find').resolves([{
        name: 'Watch',
        type: 'watches',
        price: 10,
        images: ['image']
      }]);

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            name: 'Watch',
            type: 'watches',
            price: 10,
            images: ['image']
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/items').
        set('Cookie', cookies); 
      
      expect(response.body.items).to.deep.equal([{
        name: 'Watch',
        type: 'watches',
        price: 10,
        images: ['image']
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/items').
        set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/items').
        set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/winnings/:username/:gameName', () => {
    let testGameId; 
    let testUserId;
    before(() => {
      testGameId = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();

      sinon.stub(Game, 'find').resolves([{ _id: testGameId, name: 'Blackjack' }]);

      sinon.stub(User, 'find').resolves([{ _id: testUserId, name: 'Danny' }]);

      sinon.stub(Winning, 'find').resolves([{
        gameId: testGameId,
        userId: testUserId,
        winning: 100
      }]);
      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable',
        role: 'admin'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable',
            role: 'admin'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/winnings/Rida/Blackjack').set('Cookie', cookies);
      
      expect(response.body.winnings).to.deep.equal([{
        gameId: testGameId.toString(),
        userId: testUserId.toString(),
        winning: 100
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/winnings/Rida/Blackjack').set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/winnings/Rida/Blackjack').set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/winnings/:username', () => {
    let testGameId; 
    let testUserId;
    before(() => {
      testGameId = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();

      sinon.stub(Game, 'find').resolves([{ _id: testGameId, name: 'Blackjack' }]);

      sinon.stub(User, 'find').resolves([{ _id: testUserId, name: 'Danny' }]);

      sinon.stub(Winning, 'find').resolves([{
        gameId: testGameId,
        userId: testUserId,
        winning: 100
      }]);
      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable',
        role: 'admin'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable',
            role: 'admin'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get('/api/winnings/Rida').set('Cookie', cookies);
      
      expect(response.body.winnings).to.deep.equal([{
        gameId: testGameId.toString(),
        userId: testUserId.toString(),
        winning: 100
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get('/api/winnings/Rida').set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/winnings/Rida').set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });
  
  describe('Get /api/lootbox/:userId', () => {
    let testUserId;
    before(() => {
      testUserId = new mongoose.Types.ObjectId();

      sinon.stub(User, 'find').resolves([{ _id: testUserId, name: 'Danny' }]);

      sinon.stub(Lootbox, 'find').resolves([{
        userId: testUserId.toString(),
        casesOpened: 10,
        valueLost: 100,
        valueWon: 30
      }]);
      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable',
        role: 'admin'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable',
            role: 'admin'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should respond with a json array', async () => {
      const response = await serv.get(`/api/lootbox/${testUserId}`).set('Cookie', cookies);
      
      expect(response.body.lootbox).to.deep.equal([{
        userId: testUserId.toString(),
        casesOpened: 10,
        valueLost: 100,
        valueWon: 30
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await serv.get(`/api/lootbox/${testUserId}`).set('Cookie', cookies);
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await serv.get(`/api/lootbox/${testUserId}`).set('Cookie', cookies);
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/leaderboard', () => {
    before(() => {
      // Stub the chain for the leaderboard query
      sinon.stub(User, 'find').returns({
        limit: sinon.stub().returnsThis(),
        sort: sinon.stub().returns([{
          name: 'Noah',
          email: 'Noah@gmail.com',
          age: 18,
          losses: 1,
          pfp: 'picture Link',
          balance: 100,
          favGames: null,
          inventory: null,
          role: 'admin'
        }, {
          name: 'Lebron',
          email: 'thegoat@gmail.com',
          age: 40,
          losses: 100000,
          pfp: 'picture Link',
          balance: 1000000000,
          favGames: null,
          inventory: null,
          role: 'admin'
        }])
      });
    });

    it('should respond with a json array and status 200', async () => {
      const response = await serv.get('/api/leaderboard'); 
      expect(response.status).to.be.equal(200);
      assert.isArray(response.body.leaderboardData);
    });

    after(()=>{
      sinon.restore();
    });
  });

  describe('post /api/addUser', () => {
    let newUser;
    before(() => {
      newUser = {
        name: 'Danny',
        email: 'Dan@gmail.com',
        age: 18,
        losses: 0,
        pfp: 'picture Link',
        balance: 100,
        favGames: null,
        inventory:null
      };
      sinon.stub(User.prototype, 'save').resolves(new User(newUser));
      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should add a new user and return the created user', async () => {
      
      const response = await serv.post('/api/addUser').
        send(newUser).set('Content-Type', 'application/json').
        set('Cookie', cookies);
      expect(response.status).to.equal(200);
      expect(response.body.userToAdd).to.deep.include(newUser);
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('PUT /user/update', () => {
    let userStub; 
    let testUserId;
    beforeEach(() => {
      testUserId = new mongoose.Types.ObjectId();

      userStub = sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should update user successfully', async () => {
      const reqBody = {
        email: 'Dan@gmail.com',
        name: 'Noah',
        age: 30,
        losses: 200,
      };

      const mockUser = {
        _id: testUserId.toString(),
        email: 'Dan@gmail.com',
        name: 'Noah',
        age:30,
        losses: 200,
      };

      userStub.resolves(mockUser);

      const res = await serv.put('/api/user/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ user: mockUser });
    });

    it('should return 400 if email is missing', async () => {
      const res = await serv.put('/api/user/update').send({  }).set('Cookie', cookies);

      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ message: 'Email is required to identify the user' });
    });

    it('should return 404 if user is not found', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        age: 30
      };

      userStub.resolves(null);

      const res = await serv.put('/api/user/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(404);
      expect(res.body).to.deep.equal({ message: 'User not found' });
    });

    it('should return 500 if there is a database error', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        age: 30
      };

      userStub.rejects(new Error('Database error'));

      const res = await serv.put('/api/user/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ message: 'Server error while updating user' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });

  describe('PUT /winning/update', () => {
    let winningStub; 
    let testWinningId;
    let testGameId;
    let testUserId;
    beforeEach(() => {
      winningStub = sinon.stub(Winning, 'findOneAndUpdate');
      testWinningId = new mongoose.Types.ObjectId();
      testGameId = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should update winning successfully', async () => {
      const reqBody = {
        gameId: testGameId.toString(),
        userId: testUserId.toString(),
        winning: '500'
      };

      const mockWinning = {
        _id: testWinningId.toString(),
        gameId: testGameId.toString(),
        userId: testUserId.toString(),
        winning: '500'
      };

      winningStub.resolves(mockWinning);

      const res = await serv.put('/api/Winning/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ winning: mockWinning });
    });

    it('should return 400 if gameId or userId is missing', async () => {
      const res = await serv.put('/api/Winning/update').send({  }).set('Cookie', cookies);

      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ 
        message: 'name and email are required to identify the winning' 
      });
    });

    it('should return 500 if there is a database error', async () => {
      const reqBody = {
        gameId: testGameId.toString(),
        userId: testUserId.toString(),
        winning: '500'
      };

      winningStub.rejects(new Error('Database error'));

      const res = await serv.put('/api/Winning/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ message: 'Server error while updating winning' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });

  describe('PUT /lootbox/update', () => {
    let lootboxStub; 
    let testLootboxId;
    let testUserId;
    beforeEach(() => {
      lootboxStub = sinon.stub(Lootbox, 'findOneAndUpdate');
      testLootboxId = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();

      sinon.stub(User, 'findOneAndUpdate').resolves({
        name: 'Danny',
        email: 'Dan@gmail.com',
        pfp: 'unavailable'
      });
    });

    let cookies;

    it('should sign in', async function () {
      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: function () {
          return {
            email: 'Dan@gmail.com',
            name: 'Danny',
            picture: 'unavailable'
          };
        }
      });
      const response = await serv.post('/api/auth').
        send({token : 'jj'});
      expect(response.statusCode).to.equal(200);
      expect(response.body.user.name).to.equal('Danny');
      expect(response.body.user.email).to.equal('Dan@gmail.com');
      cookies = response.headers['set-cookie'];
    });

    it('should update lootbox successfully', async () => {
      const reqBody = {
        userId: testUserId.toString(),
        casesOpened: 10,
        valueLost: 100,
        valueWon: 30
      };

      const mockLootbox = {
        _id: testLootboxId.toString(),
        userId: testUserId.toString(),
        casesOpened: 10,
        valueLost: 100,
        valueWon: 30
      };

      lootboxStub.resolves(mockLootbox);

      const res = await serv.put('/api/lootbox/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ lootbox: mockLootbox });
    });

    it('should return 400 if gameId or userId is missing', async () => {
      const res = await serv.put('/api/lootbox/update').send({  }).set('Cookie', cookies);

      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ 
        message: 'userId is required to identify the lootbox' 
      });
    });

    it('should return 500 if there is a database error', async () => {
      const reqBody = {
        userId: testUserId.toString(),
        casesOpened: 10,
        valueLost: 100,
        valueWon: 30
      };

      lootboxStub.rejects(new Error('Database error'));

      const res = await serv.put('/api/lootbox/update').send(reqBody).set('Cookie', cookies);

      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ message: 'Server error while updating lootbox' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });
});


