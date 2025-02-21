import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
import User from '../models/User.mjs';
import Item from '../models/Item.mjs';
import Score from '../models/Score.mjs';
import Game from '../models/Game.mjs';
import mongoose from 'mongoose';
import server from '../app.js';

const expect = chai.expect;
// const assert = chai.assert;


describe('API Route Tests', () => {



  describe('GET HelloWorld test', () => {
    it ('should respond with Hello World', async ()=>{
      const response = await request(server).get('/api/HelloWorld');
      const body = response.body;
      expect(response.status).to.be.equal(200);
      expect(body.result).to.equal('Hello World');
    });
  });

  describe('Get /api/users', () => {
    before(() => {
      sinon.stub(User, 'find').resolves([{
        name: 'Danny',
        email: 'Dan@gmail.com',
        age: 18,
        losses: 0,
        balance: 100,
        favGames: null,
        inventory: null
      }]);
    });

    it('should respond with a json array', async () => {
      const response = await request(server).get('/api/users');
      
      expect(response.body.userData).to.deep.equal([{
        name: 'Danny', 
        email: 'Dan@gmail.com', 
        age: 18, 
        losses: 0,
        balance: 100,
        favGames: null,
        inventory: null
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await request(server).get('/api/users');
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await request(server).get('/api/users');
      expect(response.type).to.equal('application/json');
    });

    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/games', () => {
    before(() => {
      sinon.stub(Game, 'find').resolves([{
        name: 'Blackjack'
      },
      {
        name: 'Solitaire'
      }]);
    });

    it('should respond with a json array', async () => {
      const response = await request(server).get('/api/games');
      
      expect(response.body.games).to.deep.equal([{
        name:'Blackjack'
      }, {
        name: 'Solitaire'
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await request(server).get('/api/games');
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await request(server).get('/api/games');
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/users/username', () => {
    before(() => {
      sinon.stub(User, 'find').resolves([{
        name: 'Rida',
        email: 'Rida@gmail.com',
        age: 18,
        losses: 0,
        balance: 100,
        favGames: null,
        inventory: null
      }]);
    });

    it('should respond with a json array', async () => {
      const response = await request(server).get('/api/users/Rida');
      expect(response.body.userData).to.deep.equal([{
        name: 'Rida', 
        email: 'Rida@gmail.com', 
        age: 18, 
        losses: 0,
        balance: 100,
        favGames: null,
        inventory: null
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await request(server).get('/api/users/Rida');
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await request(server).get('/api/users/Rida');
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/items/:name', () => {
    before(() => {
      sinon.stub(Item, 'find').resolves([{
        name: 'shoe',
        price: 100,
        images: null
      }]);
    });

    it('should respond with a json array', async () => {
      const response = await request(server).get('/api/items/shoe');
      
      expect(response.body.itemData).to.deep.equal([{
        name: 'shoe',
        price: 100,
        images: null
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await request(server).get('/api/items/shoe');
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await request(server).get('/api/items/shoe');
      expect(response.type).to.equal('application/json');
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('Get /api/scores/:userName/:gameName', () => {
    let testGameId; 
    let testUserId;
    before(() => {
      testGameId = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();

      sinon.stub(Game, 'find').resolves([{ _id: testGameId, name: 'Blackjack' }]);

      sinon.stub(User, 'find').resolves([{ _id: testUserId, name: 'Danny' }]);

      sinon.stub(Score, 'find').resolves([{
        gameId: testGameId,
        userId: testUserId,
        score: 100
      }]);
    });

    it('should respond with a json array', async () => {
      const response = await request(server).get('/api/scores/Rida/Blackjack');
      
      expect(response.body.scores).to.deep.equal([{
        gameId: testGameId.toString(),
        userId: testUserId.toString(),
        score: 100
      }]);
    });
    it('should respond with status code 200', async () => {
      const response = await request(server).get('/api/scores/Rida/Blackjack');
      expect(response.statusCode).to.equal(200);
    });
    it('should respond with a application/type json', async () => {
      const response = await request(server).get('/api/scores/Rida/Blackjack');
      expect(response.type).to.equal('application/json');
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
        balance: 100,
        favGames: null,
        inventory:null
      };
      sinon.stub(User.prototype, 'save').resolves(new User(newUser));
    });

    it('should add a new user and return the created user', async () => {
      
      const response = await request(server).post('/api/addUser').
        send(newUser).set('Content-Type', 'application/json');
      expect(response.status).to.equal(200);
      expect(response.body.userToAdd).to.deep.include(newUser);
    });
    after(()=>{
      sinon.restore();
    });
  });

  describe('PUT /user/favGame', () => {
    let userStub; 
    let gameStub;
    let testGameId1;
    let testGameId2;
    let testUserId;
    beforeEach(() => {
      userStub = sinon.stub(User, 'findOneAndUpdate');
      gameStub = sinon.stub(Game, 'find');
      testGameId1 = new mongoose.Types.ObjectId();
      testGameId2 = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();
    });
  
    it('should update users favorite games successfully', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        gamesName: ['Blackjack', 'Solitaire']
      };
  
      const mockUser = {
        _id: testUserId.toString(),
        email: 'Noah@gmail.com',
        name: 'Noah',
        favGames: [testGameId1.toString(), testGameId2.toString()]
      };
  
      gameStub.onFirstCall().resolves([{ _id: testGameId1, name: 'Blackjack' }]);
      gameStub.onSecondCall().resolves([{ _id: testGameId2, name: 'Solitaire' }]);
      userStub.resolves(mockUser);
  
      const res = await request(server).put('/api/user/favGame').send(reqBody);
  
      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ user: mockUser });
    });
  
    it('should return 400 if email or gamesName is missing', async () => {
      const res = await request(server).put('/api/user/favGame').send({ email: 'Noah@gmail.com' });
  
      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ message: 'email and game name are required' });
    });
  
    it('should return 404 if user is not found', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        gamesName: ['Blackjack']
      };
  
      gameStub.resolves([[{ _id: '65d4c5c4b2e6d9f8e9a6d7f0' }]]);
      userStub.resolves(null);
  
      const res = await request(server).put('/api/user/favGame').send(reqBody);
  
      expect(res.status).to.equal(404);
      expect(res.body).to.deep.equal({ message: 'User not found' });
    });
  
    it('should return 500 if there is a database error', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        gamesName: ['Blackjack']
      };
  
      gameStub.rejects(new Error('Database error'));
  
      const res = await request(server).put('/api/user/favGame').send(reqBody);
  
      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ error: 'Server error while updating user' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });

  describe('PUT /user/inventory', () => {
    let userStub; 
    let itemStub;
    let testItemId1;
    let testItemId2;
    let testUserId;
    beforeEach(() => {
      userStub = sinon.stub(User, 'findOneAndUpdate');
      itemStub = sinon.stub(Item, 'find');
      testItemId1 = new mongoose.Types.ObjectId();
      testItemId2 = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();
    });
  
    it('should update users inventory successfully', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        itemsName: ['Hummus', 'poop']
      };
  
      const mockUser = {
        _id: testUserId.toString(),
        email: 'Noah@gmail.com', 
        name: 'Noah',
        inventory: [testItemId1.toString(), testItemId2.toString()]
      };
  
      itemStub.onFirstCall().resolves([{ _id: testItemId1, name: 'Hummus' }]);
      itemStub.onSecondCall().resolves([{ _id: testItemId2, name: 'poop' }]);
      userStub.resolves(mockUser);
  
      const res = await request(server).put('/api/user/inventory').send(reqBody);
  
      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ user: mockUser });
    });
  
    it('should return 400 if email or itemsName is missing', async () => {
      const res = await request(server).put('/api/user/inventory').
        send({ email: 'Noah@gmail.com' });
  
      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ message: 'email and item name are required' });
    });
  
    it('should return 404 if user is not found', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        itemsName: ['Hummus']
      };
  
      itemStub.resolves([[{ _id: testItemId1.toString() }]]);
      userStub.resolves(null);
  
      const res = await request(server).put('/api/user/inventory').send(reqBody);
  
      expect(res.status).to.equal(404);
      expect(res.body).to.deep.equal({ message: 'User not found' });
    });
  
    it('should return 500 if there is a database error', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        itemsName: ['Hummus']
      };
  
      itemStub.rejects(new Error('Database error'));
  
      const res = await request(server).put('/api/user/inventory').send(reqBody);
  
      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ error: 'Server error while updating user' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });

  describe('PUT /user/update', () => {
    let userStub; 
    let testUserId;
    beforeEach(() => {
      userStub = sinon.stub(User, 'findOneAndUpdate');
      testUserId = new mongoose.Types.ObjectId();
    });
  
    it('should update user successfully', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        age: 30
      };
  
      const mockUser = {
        _id: testUserId.toString(),
        email: 'Noah@gmail.com',
        name: 'Noah',
        age:'30'
      };

      userStub.resolves(mockUser);
  
      const res = await request(server).put('/api/user/update').send(reqBody);
  
      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ user: mockUser });
    });
  
    it('should return 400 if name, email or age is missing', async () => {
      const res = await request(server).put('/api/user/update').send({ name: 'Noah' });
  
      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ message: 'Email, name, and age are required' });
    });
  
    it('should return 404 if user is not found', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        age: 30
      };
  
      userStub.resolves(null);
  
      const res = await request(server).put('/api/user/update').send(reqBody);
  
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
  
      const res = await request(server).put('/api/user/update').send(reqBody);
  
      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ error: 'Server error while updating user' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });

  describe('PUT /user/balance', () => {
    let userStub; 
    let testUserId;
    beforeEach(() => {
      userStub = sinon.stub(User, 'findOneAndUpdate');
      testUserId = new mongoose.Types.ObjectId();
    });
  
    it('should update user successfully', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        balance: 500
      };
  
      const mockUser = {
        _id: testUserId.toString(),
        email: 'Noah@gmail.com',
        name: 'Noah',
        balance: 500
      };

      userStub.resolves(mockUser);
  
      const res = await request(server).put('/api/user/balance').send(reqBody);
  
      expect(res.status).to.equal(200);
      expect(res.body).to.deep.equal({ user: mockUser });
    });
  
    it('should return 400 if name, email or balance is missing', async () => {
      const res = await request(server).put('/api/user/balance').send({ email: 'Noah@gmail.com' });
  
      expect(res.status).to.equal(400);
      expect(res.body).to.deep.equal({ message: 'email and balance are required' });
    });
  
    it('should return 404 if user is not found', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        balance: 500
      };
  
      userStub.resolves(null);
  
      const res = await request(server).put('/api/user/balance').send(reqBody);
  
      expect(res.status).to.equal(404);
      expect(res.body).to.deep.equal({ message: 'User not found' });
    });
  
    it('should return 500 if there is a database error', async () => {
      const reqBody = {
        email: 'Noah@gmail.com',
        name: 'Noah',
        balance: 500
      };
  
      userStub.rejects(new Error('Database error'));
  
      const res = await request(server).put('/api/user/balance').send(reqBody);
  
      expect(res.status).to.equal(500);
      expect(res.body).to.deep.equal({ error: 'Server error while updating user' });
    });

    afterEach(() => {
      sinon.restore();
    });
  });
});


