import pkg from 'supertest';
// import sinon from 'sinon';
import * as chai from 'chai';
import server from '../app.js';

const expect = chai.expect;
// const assert = chai.assert;
const request = pkg;


describe('API Route Tests', () => {
  describe('GET HelloWorld test', () => {
    it ('should respond with Hello World', async ()=>{
      const response = await request(server).get('/api/HelloWorld');
      const body = response.body;
      expect(response.status).to.be.equal(200);
      expect(body.result).to.equal('Hello World');
    });
  });

  // describe('GET /api/users/:username', () => {
  //   it ('should respond with Hello World', async ()=>{
  //     const response = await request(server).get('/api/HelloWorld');
  //     const body = response.body;
  //     expect(response.status).to.be.equal(200);
  //     expect(body.result).to.equal('Hello World');
  //   });
  // });
});