import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';

const expect = chai.expect;
describe('evaluateHand function tests', () => {
  it('should return a Royal Flush when given the correct cards', () => {
    const holeCards = [
      { description: 'Ace', suit: 'Hearts' },
      { description: 'King', suit: 'Hearts' }
    ];
    const communityCards = [
      { description: 'Queen', suit: 'Hearts' },
      { description: 'Jack', suit: 'Hearts' },
      { description: 'Ten', suit: 'Hearts' }
    ];
    
    const result = evaluateHand(holeCards, communityCards);
    
    expect(result.rank).to.equal(9);
    expect(result.name).to.equal('Royal Flush');
  });
