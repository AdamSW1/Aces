import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
import User from '../models/User.mjs';
import Winning from '../models/Winning.mjs';
import mongoose from 'mongoose';
import server from '../app.js';
import { OAuth2Client } from 'google-auth-library';
import Lootbox from '../models/Lootboxes.mjs';

const expect = chai.expect;
const serv = request(server);


describe('API Put Tests', () => {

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


