import { useTranslation } from 'react-i18next';

/**
 * Removes a card from the deck and places it in the player's hand.
 * @param {Array} cards the cards in the given hand
 * @param setCards the setter for the cards 
 * @param {Array} deck the entire deck of cards 
 * @param setDeck setter for the deck
 * @param setTotal setter for the total value of all the cards in the new hand
 */
export function hit(cards, setCards, deck, setDeck, setTotal) {
  const newHand = [...cards, deck.draw(1)];
  setCards(newHand);
  setDeck(deck);
  setTotal(calculateTotal(newHand));
}

/**
 * Starts a new round by resetting hands and dealing to both players.
 * @param setPlayerCards setter for the player cards
 * @param setDealerCards setter for the dealer cards
 * @param {Array} deck the entire deck of cards 
 * @param setDeck setter for the deck
 * @param setPlayerTotal setter for the player total
 * @param setDealerTotal setter for the dealer total
 */
export function resetBoard(
  setPlayerCards,
  setDealerCards,
  deck,
  setDeck,
  setPlayerTotal,
  setDealerTotal
) {
  deck.reset();
  deck.shuffle();

  const dealerHand = deck.draw(2);
  const playerHand = deck.draw(2);

  setDealerCards(dealerHand);
  setPlayerCards(playerHand);
  setDeck(deck);

  // Calculate value of dealers second card
  setDealerTotal(calculateTotal(dealerHand));
  setPlayerTotal(calculateTotal(playerHand));
}

/**
 * Takes an array of cards and calculates the total value of cards
 * @param {Array} cards an array of cards to calculate the total for.
 * @returns the total value of all cards in the Array
 */
export function calculateTotal(cards) {
  let total = 0;
  let numAces = 0;
  cards.forEach((card) => {
    if (card.sort > 10 && card.sort < 14) {
      total += 10;
    } else if (card.sort === 14) {
      total += 11;
      numAces++;
    } else {
      total += card.sort;
    }
  });

  // option to convert ace from value of 11 to 1 if over
  for (let i = 0; i < numAces; i++) {
    if (total > 21) {
      total -= 10;
    } else {
      break;
    }
  }

  return total;
}

/**
 * Checks who won the game and sets a message.
 * @param {Number} playerTotal the total value of the player cards
 * @param {Number} dealerTotal the total value of the dealer cards 
 * @param setResultMessage sets the message to display after the game
 * @returns 
 */
export function determineWinner(playerTotal, dealerTotal, setResultMessage) {
  const { t } = useTranslation();
  let multiplier = 0;
  if (playerTotal > 21) {
    setResultMessage(t('blackjack.result.playerBusts'));
  } else if (playerTotal === dealerTotal && dealerTotal <= 21) {
    setResultMessage(t('blackjack.result.tie'));
    multiplier = 1;
  } else if (playerTotal === 21) {
    setResultMessage(t('blackjack.result.blackjack'));
    multiplier = 2.5;
  } else if (dealerTotal > 21) {
    setResultMessage(t('blackjack.result.dealerBusts'));
    multiplier = 2;
  } else if (playerTotal > dealerTotal) {
    setResultMessage(t('blackjack.result.playerWins'));
    multiplier = 2;
  } else {
    setResultMessage(t('blackjack.result.dealerWins'));
  }

  return multiplier;
}