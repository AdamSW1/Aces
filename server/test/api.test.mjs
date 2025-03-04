import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
import User from '../models/User.mjs';
import Item from '../models/Item.mjs';
import Score from '../models/Score.mjs';
import Game from '../models/Game.mjs';
import mongoose from 'mongoose';
import server from '../app.js';
import session from 'supertest-session';
import { OAuth2Client } from 'google-auth-library';

const expect = chai.expect;
// const assert = chai.assert;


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

      sinon.stub(OAuth2Client.prototype, 'verifyIdToken').resolves({
        getPayload: () => ({
          sub: '1234567890',
          email: 'Dan@gmail.com',
          name: 'Danny',
          pfp: 'image'
        }),
      });
    });

    let testSession;

    beforeEach(function () {
      testSession = session(server);
    });

    it('should sign in', async function () {
      await testSession.post('/api/auth').
        set('Content-Type', 'application/json').
        send({token : 'mock-token'}).
        expect(200);
    });

    it('should respond with a json array', async () => {
      const response = await testSession.get('/api/users');
      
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
    it('should respond with status code 200', async () => {
      const response = await testSession.get('/api/users');
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await testSession.get('/api/users');
      expect(response.type).to.equal('application/json');
    });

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

  // describe('Get /api/scores/:userName/:gameName', () => {
  //   let testGameId; 
  //   let testUserId;
  //   before(() => {
  //     testGameId = new mongoose.Types.ObjectId();
  //     testUserId = new mongoose.Types.ObjectId();

  //     sinon.stub(Game, 'find').resolves([{ _id: testGameId, name: 'Blackjack' }]);

  //     sinon.stub(User, 'find').resolves([{ _id: testUserId, name: 'Danny' }]);

  //     sinon.stub(Score, 'find').resolves([{
  //       gameId: testGameId,
  //       userId: testUserId,
  //       score: 100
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
  //     const response = await testSession.get('/api/scores/Rida/Blackjack');
      
  //     expect(response.body.scores).to.deep.equal([{
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       score: 100
  //     }]);
  //   });
  //   it('should respond with status code 200', async () => {
  //     const response = await testSession.get('/api/scores/Rida/Blackjack');
  //     expect(response.statusCode).to.equal(200);
  //   });
  //   it('should respond with a application/type json', async () => {
  //     const response = await testSession.get('/api/scores/Rida/Blackjack');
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

  //   it('should update user successfully', async () => {
  //     const reqBody = {
  //       email: 'Noah@gmail.com',
  //       name: 'Noah',
  //       age: 30,
  //       losses: 200,
  //     };
  
  //     const mockUser = {
  //       _id: testUserId.toString(),
  //       email: 'Noah@gmail.com',
  //       name: 'Noah',
  //       age:'30',
  //       losses: 200,
  //     };

  //     userStub.resolves(mockUser);
  
  //     const res = await testSession.put('/api/user/update').send(reqBody);
  
  //     expect(res.status).to.equal(200);
  //     expect(res.body).to.deep.equal({ user: mockUser });
  //   });
  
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

  // describe('PUT /score/update', () => {
  //   let scoreStub; 
  //   let testScoreId;
  //   let testGameId;
  //   let testUserId;
  //   beforeEach(() => {
  //     scoreStub = sinon.stub(Score, 'findOneAndUpdate');
  //     testScoreId = new mongoose.Types.ObjectId();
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
  
  //   it('should update score successfully', async () => {
  //     const reqBody = {
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       score: '500'
  //     };
  
  //     const mockScore = {
  //       _id: testScoreId.toString(),
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       score: '500'
  //     };

  //     scoreStub.resolves(mockScore);
  
  //     const res = await testSession.put('/api/score/update').send(reqBody);
  
  //     expect(res.status).to.equal(200);
  //     expect(res.body).to.deep.equal({ score: mockScore });
  //   });
  
  //   it('should return 400 if gameId or userId is missing', async () => {
  //     const res = await testSession.put('/api/score/update').send({  });
  
  //     expect(res.status).to.equal(400);
  //     expect(res.body).to.deep.equal({ 
  //       message: 'name and email are required to identify the score' 
  //     });
  //   });
  
  //   it('should return 500 if there is a database error', async () => {
  //     const reqBody = {
  //       gameId: testGameId.toString(),
  //       userId: testUserId.toString(),
  //       score: '500'
  //     };
  
  //     scoreStub.rejects(new Error('Database error'));
  
  //     const res = await testSession.put('/api/score/update').send(reqBody);
  
  //     expect(res.status).to.equal(500);
  //     expect(res.body).to.deep.equal({ message: 'Server error while updating score' });
  //   });

  //   afterEach(() => {
  //     sinon.restore();
  //   });
  // });
});


