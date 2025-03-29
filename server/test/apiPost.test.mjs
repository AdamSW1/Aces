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


describe('API Post Tests', () => {
  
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
});


