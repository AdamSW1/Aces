import * as chai from 'chai';
import { evaluateHand, evaluateHighCard } from '../utils/poker_utils.mjs';

const expect = chai.expect;

describe('Poker utils tests', () => {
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

    it('should return Four of a Kind when given the correct cards', () => {
      const holeCards = [
        { description: 'Five', suit: 'Spades' },
        { description: 'Five', suit: 'Hearts' }
      ];
      const communityCards = [
        { description: 'Five', suit: 'Diamonds' },
        { description: 'Five', suit: 'Clubs' },
        { description: 'King', suit: 'Hearts' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(7);
      expect(result.name).to.equal('Four of a Kind');
    });

    it('should return Full House when given the correct cards', () => {
      const holeCards = [
        { description: 'Three', suit: 'Spades' },
        { description: 'Three', suit: 'Diamonds' }
      ];
      const communityCards = [
        { description: 'Three', suit: 'Hearts' },
        { description: 'Seven', suit: 'Clubs' },
        { description: 'Seven', suit: 'Spades' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(6);
      expect(result.name).to.equal('Full House');
    });

    it('should return Flush when given the correct cards', () => {
      const holeCards = [
        { description: 'King', suit: 'Diamonds' },
        { description: 'Ten', suit: 'Diamonds' }
      ];
      const communityCards = [
        { description: 'Seven', suit: 'Diamonds' },
        { description: 'Four', suit: 'Diamonds' },
        { description: 'Two', suit: 'Diamonds' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(5);
      expect(result.name).to.equal('Flush');
    });

    it('should return a Straight when given the correct cards', () => {
      const holeCards = [
        { description: 'Nine', suit: 'Clubs' },
        { description: 'Eight', suit: 'Clubs' }
      ];
      const communityCards = [
        { description: 'Seven', suit: 'Clubs' },
        { description: 'Six', suit: 'Heart' },
        { description: 'Five', suit: 'Clubs' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(4);
      expect(result.name).to.equal('Straight');
    });

    it('should return Three of a Kind when given the correct cards', () => {
      const holeCards = [
        { description: 'Five', suit: 'Spades' },
        { description: 'Five', suit: 'Hearts' }
      ];
      const communityCards = [
        { description: 'Five', suit: 'Diamonds' },
        { description: 'Six', suit: 'Clubs' },
        { description: 'King', suit: 'Hearts' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(3);
      expect(result.name).to.equal('Three of a Kind');
    });

    it('should return Two Pair when given the correct cards', () => {
      const holeCards = [
        { description: 'Two', suit: 'Spades' },
        { description: 'Six', suit: 'Diamonds' }
      ];
      const communityCards = [
        { description: 'Two', suit: 'Clubs' },
        { description: 'Six', suit: 'Hearts' },
        { description: 'King', suit: 'Diamonds' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(2);
      expect(result.name).to.include('Two Pair');
    });

    it('should return Pair when given the correct cards', () => {
      const holeCards = [
        { description: 'Two', suit: 'Spades' },
        { description: 'Six', suit: 'Diamonds' }
      ];
      const communityCards = [
        { description: 'Two', suit: 'Clubs' },
        { description: 'Queen', suit: 'Hearts' },
        { description: 'King', suit: 'Diamonds' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(1);
      expect(result.name).to.include('Pair');
    });

    it('should return High Card when no better hand is available', () => {
      const holeCards = [
        { description: 'Two', suit: 'Spades' },
        { description: 'Six', suit: 'Diamonds' }
      ];
      const communityCards = [
        { description: 'Nine', suit: 'Clubs' },
        { description: 'Queen', suit: 'Hearts' },
        { description: 'King', suit: 'Diamonds' }
      ];

      const result = evaluateHand(holeCards, communityCards);

      expect(result.rank).to.equal(0);
      expect(result.name).to.include('High Card');
    });
  });


  const CARD_VALUES = {
    'Two': 2, 'Three': 3, 
    'Four': 4, 'Five': 5, 'Six': 6, 'Seven': 7, 'Eight': 8, 'Nine': 9, 'Ten': 10,
    'Jack': 11, 'Queen': 12, 'King': 13, 'Ace': 14
  };

  describe('evaluateHighCard function tests', () => {
    it('should return the highest card value from hole cards', () => {
      const holeCards = [
        { description: 'Seven', suit: 'Hearts' },
        { description: 'King', suit: 'Spades' }
      ];

      const result = evaluateHighCard(holeCards);
      expect(result).to.equal(CARD_VALUES['King']);
    });

    it('should return the highest value when cards are in reverse order', () => {
      const holeCards = [
        { description: 'Ace', suit: 'Diamonds' },
        { description: 'Two', suit: 'Clubs' }
      ];

      const result = evaluateHighCard(holeCards);
      expect(result).to.equal(CARD_VALUES['Ace']);
    });

    it('should return the correct value when both cards are the same rank', () => {
      const holeCards = [
        { description: 'Jack', suit: 'Hearts' },
        { description: 'Jack', suit: 'Diamonds' }
      ];

      const result = evaluateHighCard(holeCards);
      expect(result).to.equal(CARD_VALUES['Jack']);
    });
  });

});