import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
import User from '../models/User.mjs';
import Item from '../models/Item.mjs';
import Score from '../models/Score.mjs';
import Game from '../models/Game.mjs';
import mongoose from 'mongoose';
const stubUser = sinon.stub(User, 'find');
const stubItem = sinon.stub(Item, 'find');
const stubScore = sinon.stub(Score, 'find');
const stubGame = sinon.stub(Game, 'find');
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
      stubUser.resolves([{
        name: 'Danny',
        email: 'Dan@gmail.com',
        age: 18,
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
  });

  describe('Get /api/games', () => {
    before(() => {
      stubGame.resolves([{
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
  });

  describe('Get /api/users/username', () => {
    before(() => {
      stubUser.resolves([{
        name: 'Rida',
        email: 'Rida@gmail.com',
        age: 18,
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
  });

  describe('Get /api/items/:name', () => {
    before(() => {
      stubItem.resolves([{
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
  });

  describe('Get /api/scores/:userName/:gameName', () => {
    let testGameId; 
    let testUserId;
    before(() => {
      testGameId = new mongoose.Types.ObjectId();
      testUserId = new mongoose.Types.ObjectId();

      stubScore.resolves([{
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
  });
});