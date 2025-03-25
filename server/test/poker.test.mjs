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

  it('should return a Straight Flush when given the correct cards', () => {
    const holeCards = [
      { description: 'Nine', suit: 'Clubs' },
      { description: 'Eight', suit: 'Clubs' }
    ];
    const communityCards = [
      { description: 'Seven', suit: 'Clubs' },
      { description: 'Six', suit: 'Clubs' },
      { description: 'Five', suit: 'Clubs' }
    ];
    
    const result = evaluateHand(holeCards, communityCards);
    
    expect(result.rank).to.equal(8);
    expect(result.name).to.equal('Straight Flush');
  });
  });
