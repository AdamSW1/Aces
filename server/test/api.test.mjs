import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
import User from '../models/User.mjs';
import Item from '../models/Item.mjs';
import Winning from '../models/Winning.mjs';
import Game from '../models/Game.mjs';
import mongoose from 'mongoose';
import server from '../app.js';
import { OAuth2Client } from 'google-auth-library';

const expect = chai.expect;
// const assert = chai.assert;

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
        inventory: null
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
        inventory: null
      }]);
    });
    // it('should respond with status code 200', async () => {
    //   const response = await serv.get('/api/users');
    //   expect(response.statusCode).to.equal(200);
    // });
    // it('should respond with a application/type json', async () => {
    //   const response = await serv.get('/api/users');
    //   expect(response.type).to.equal('application/json');
    // });

    after(()=>{
      sinon.restore();
    });
  });

  // describe('Get /api/games', () => {
  //   before(() => {
  //     sinon.stub(Game, 'find').resolves([{
  //       name: 'Blackjack'
  //     },
  //     {
  //       name: 'Solitaire'
  //     }]);

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should respond with a json array', async () => {
  //     const response = await testSession.get('/api/games');
      
  //     expect(response.body.games).to.deep.equal([{
  //       name:'Blackjack'
  //     }, {
  //       name: 'Solitaire'
  //     }]);
  //   });
  //   it('should respond with status code 200', async () => {
  //     const response = await testSession.get('/api/games');
  //     expect(response.statusCode).to.equal(200);
  //   });
  //   it('should respond with a application/type json', async () => {
  //     const response = await testSession.get('/api/games');
  //     expect(response.type).to.equal('application/json');
  //   });
  //   after(()=>{
  //     sinon.restore();
  //   });
  // });

  // describe('Get /api/game/gamename', () => {
  //   before(() => {
  //     sinon.stub(Game, 'find').resolves([{
  //       name: 'Blackjack'
  //     }]);

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should respond with a json array', async () => {
  //     const response = await testSession.get('/api/game/Rida');
  //     expect(response.body.gameData).to.deep.equal([{
  //       name: 'Blackjack'
  //     }]);
  //   });
  //   it('should respond with status code 200', async () => {
  //     const response = await testSession.get('/api/game/Blackjack');
  //     expect(response.statusCode).to.equal(200);
  //   });
  //   it('should respond with a application/type json', async () => {
  //     const response = await testSession.get('/api/game/Blackjack');
  //     expect(response.type).to.equal('application/json');
  //   });
  //   after(()=>{
  //     sinon.restore();
  //   });
  // });

  // describe('Get /api/user/username', () => {
  //   before(() => {
  //     sinon.stub(User, 'find').resolves([{
  //       name: 'Rida',
  //       email: 'Rida@gmail.com',
  //       age: 18,
  //       losses: 0,
  //       pfp: 'picture Link',
  //       balance: 100,
  //       favGames: null,
  //       inventory: null
  //     }]);

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should respond with a json array', async () => {
  //     const response = await testSession.get('/api/user/Rida');
  //     expect(response.body.userData).to.deep.equal([{
  //       name: 'Rida', 
  //       email: 'Rida@gmail.com', 
  //       age: 18, 
  //       losses: 0,
  //       pfp: 'picture Link',
  //       balance: 100,
  //       favGames: null,
  //       inventory: null
  //     }]);
  //   });
  //   it('should respond with status code 200', async () => {
  //     const response = await testSession.get('/api/user/Rida');
  //     expect(response.statusCode).to.equal(200);
  //   });
  //   it('should respond with a application/type json', async () => {
  //     const response = await testSession.get('/api/user/Rida');
  //     expect(response.type).to.equal('application/json');
  //   });
  //   after(()=>{
  //     sinon.restore();
  //   });
  // });

  // describe('Get /api/items/:name', () => {
  //   before(() => {
  //     sinon.stub(Item, 'find').resolves([{
  //       name: 'shoe',
  //       price: 100,
  //       images: null
  //     }]);

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should respond with a json array', async () => {
  //     const response = await testSession.get('/api/items/shoe');
      
  //     expect(response.body.itemData).to.deep.equal([{
  //       name: 'shoe',
  //       price: 100,
  //       images: null
  //     }]);
  //   });
  //   it('should respond with status code 200', async () => {
  //     const response = await testSession.get('/api/items/shoe');
  //     expect(response.statusCode).to.equal(200);
  //   });
  //   it('should respond with a application/type json', async () => {
  //     const response = await testSession.get('/api/items/shoe');
  //     expect(response.type).to.equal('application/json');
  //   });
  //   after(()=>{
  //     sinon.restore();
  //   });
  // });

  // describe('Get /api/winnings/:userName/:gameName', () => {
  //   let testGameId; 
  //   let testUserId;
  //   before(() => {
  //     testGameId = new mongoose.Types.ObjectId();
  //     testUserId = new mongoose.Types.ObjectId();

  //     sinon.stub(Game, 'find').resolves([{ _id: testGameId, name: 'Blackjack' }]);

  //     sinon.stub(User, 'find').resolves([{ _id: testUserId, name: 'Danny' }]);

  //     sinon.stub(Winning, 'find').resolves([{
  //       gameId: testGameId,
  //       userId: testUserId,
  //       winning: 100
  //     }]);

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should respond with a json array', async () => {
  //     const response = await testSession.get('/api/winnings/Rida/Blackjack');
      
  //     expect(response.body.winnings).to.deep.equal([{
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       winning: 100
  //     }]);
  //   });
  //   it('should respond with status code 200', async () => {
  //     const response = await testSession.get('/api/winnings/Rida/Blackjack');
  //     expect(response.statusCode).to.equal(200);
  //   });
  //   it('should respond with a application/type json', async () => {
  //     const response = await testSession.get('/api/winnings/Rida/Blackjack');
  //     expect(response.type).to.equal('application/json');
  //   });
  //   after(()=>{
  //     sinon.restore();
  //   });
  // });

  // describe('post /api/addUser', () => {
  //   let newUser;
  //   before(() => {
  //     newUser = {
  //       name: 'Danny',
  //       email: 'Dan@gmail.com',
  //       age: 18,
  //       losses: 0,
  //       pfp: 'picture Link',
  //       balance: 100,
  //       favGames: null,
  //       inventory:null
  //     };
  //     sinon.stub(User.prototype, 'save').resolves(new User(newUser));

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should add a new user and return the created user', async () => {
      
  //     const response = await testSession.post('/api/addUser').
  //       send(newUser).set('Content-Type', 'application/json');
  //     expect(response.status).to.equal(200);
  //     expect(response.body.userToAdd).to.deep.include(newUser);
  //   });
  //   after(()=>{
  //     sinon.restore();
  //   });
  // });

  // describe('PUT /user/update', () => {
  //   let userStub; 
  //   let testUserId;
  //   beforeEach(() => {
  //     userStub = sinon.stub(User, 'findOneAndUpdate');
  //     testUserId = new mongoose.Types.ObjectId();

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         picture: 'image'
  //       }),
  //     });
  //   });
    
  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  // it('should update user successfully', async () => {
  //   const reqBody = {
  //     email: 'Noah@gmail.com',
  //     name: 'Noah',
  //     age: 30,
  //     losses: 200,
  //   };

  //   const mockUser = {
  //     _id: testUserId.toString(),
  //     email: 'Noah@gmail.com',
  //     name: 'Noah',
  //     age:'30',
  //     losses: 200,
  //   };

  //   userStub.resolves(mockUser);

  //   const res = await serv.put('/api/user/update').send(reqBody);

  //   expect(res.status).to.equal(200);
  //   expect(res.body).to.deep.equal({ user: mockUser });
  // });

  //   it('should return 400 if email is missing', async () => {
  //     const res = await testSession.put('/api/user/update').send({  });

  //     expect(res.status).to.equal(400);
  //     expect(res.body).to.deep.equal({ message: 'Email is required to identify the user' });
  //   });

  //   it('should return 404 if user is not found', async () => {
  //     const reqBody = {
  //       email: 'Noah@gmail.com',
  //       name: 'Noah',
  //       age: 30
  //     };

  //     userStub.resolves(null);

  //     const res = await testSession.put('/api/user/update').send(reqBody);

  //     expect(res.status).to.equal(404);
  //     expect(res.body).to.deep.equal({ message: 'User not found' });
  //   });

  //   it('should return 500 if there is a database error', async () => {
  //     const reqBody = {
  //       email: 'Noah@gmail.com',
  //       name: 'Noah',
  //       age: 30
  //     };

  //     userStub.rejects(new Error('Database error'));

  //     const res = await testSession.put('/api/user/update').send(reqBody);

  //     expect(res.status).to.equal(500);
  //     expect(res.body).to.deep.equal({ message: 'Server error while updating user' });
  //   });

  //   afterEach(() => {
  //     sinon.restore();
  //   });
  // });

  // describe('PUT /winning/update', () => {
  //   let winningStub; 
  //   let testWinningId;
  //   let testGameId;
  //   let testUserId;
  //   beforeEach(() => {
  //     winningStub = sinon.stub(Winning, 'findOneAndUpdate');
  //     testWinningId = new mongoose.Types.ObjectId();
  //     testGameId = new mongoose.Types.ObjectId();
  //     testUserId = new mongoose.Types.ObjectId();

  //     sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
  //       getPayload: () => ({
  //         sub: '1234567890',
  //         email: 'Dan@gmail.com',
  //         name: 'Danny',
  //         pfp: 'image'
  //       }),
  //     });
  //   });

  //   let testSession;

  //   beforeEach(function () {
  //     testSession = session(server);
  //   });

  //   it('should sign in', async function () {
  //     await testSession.post('/api/auth').
  //       set('Content-Type', 'application/json').
  //       send({token : 'mock-token'}).
  //       expect(200);
  //   });

  //   it('should update winning successfully', async () => {
  //     const reqBody = {
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       winning: '500'
  //     };

  //     const mockWinning = {
  //       _id: testWinningId.toString(),
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       winning: '500'
  //     };

  //     winningStub.resolves(mockWinning);

  //     const res = await testSession.put('/api/Winning/update').send(reqBody);

  //     expect(res.status).to.equal(200);
  //     expect(res.body).to.deep.equal({ Winning: mockWinning });
  //   });

  //   it('should return 400 if gameId or userId is missing', async () => {
  //     const res = await testSession.put('/api/Winning/update').send({  });

  //     expect(res.status).to.equal(400);
  //     expect(res.body).to.deep.equal({ 
  //       message: 'name and email are required to identify the Winning' 
  //     });
  //   });

  //   it('should return 500 if there is a database error', async () => {
  //     const reqBody = {
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       Winning: '500'
  //     };

  //     WinningStub.rejects(new Error('Database error'));

  //     const res = await testSession.put('/api/Winning/update').send(reqBody);

  //     expect(res.status).to.equal(500);
  //     expect(res.body).to.deep.equal({ message: 'Server error while updating Winning' });
  //   });

  //   afterEach(() => {
  //     sinon.restore();
  //   });
  // });
});


