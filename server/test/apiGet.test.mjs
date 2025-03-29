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

describe('API Get Tests', () => {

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
    let expectedResults;
    before(() => {
      expectedResults = [{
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
      }]

      // Stub the chain for the leaderboard query
      sinon.stub(User, 'find').returns({
        limit: sinon.stub().returnsThis(),
        sort: sinon.stub().returns(expectedResults)
      });
    });

    it('should respond with a json array and status 200', async () => {
      const response = await serv.get('/api/leaderboard'); 
      expect(response.status).to.be.equal(200);
      assert.isArray(response.body.leaderboardData);
    });

    it('should respond with the correct data', async () => {
      const response = await serv.get('/api/leaderboard'); 
      expect(response.body.leaderboardData).to.deep.equal(expectedResults)
    });

    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/leaderboard');
      expect(response.type).to.equal('application/json');
    });

    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/leaderboard/:gameId', () => {
    let expectedResults;
    before(() => {
      expectedResults = [{
          "username": "Lebron",
          "winnings": {
            "winning": 4000000
          }
        }];

      // Stub the chain for the leaderboard query
      sinon.stub(Winning, 'find').returns({
        limit: sinon.stub().returnsThis(),
        sort: sinon.stub().returns([{ 
          "winning": 4000000
        }])
      });

      sinon.stub(User, 'find').resolves([{ 
        name: 'Lebron'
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

    it('should respond with a json array and status 200', async () => {
      const response = await serv.get('/api/leaderboard/Blackjack').
        set('Cookie', cookies); 
      expect(response.status).to.be.equal(200);
      assert.isArray(response.body.leaderboardData);
    });

    it('should respond with the correct data', async () => {
      const response = await serv.get('/api/leaderboard/Blackjack')
        .set('Cookie', cookies); 
      expect(response.body.leaderboardData).to.deep.equal(expectedResults)
    });

    it('should respond with a application/type json', async () => {
      const response = await serv.get('/api/leaderboard/Blackjack')
      .set('Cookie', cookies);;
      expect(response.type).to.equal('application/json');
    });

    after(()=>{
      sinon.restore();
    });
  });
});
