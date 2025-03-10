// Utils file for Blackjack functions required to make the game work.
export function hit(cards, setCards, deck, setDeck, setTotal) {
  const newHand = [...cards, deck.draw(1)];
  setCards(newHand);
  setDeck(deck);
  setTotal(calculateTotal(newHand));
}

// Starts a new round by resetting hands and dealing to both players.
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

// Takes an array of cards and calculates the total value of cards
export function calculateTotal(cards, setTotal) {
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

// Checks who won the game and sets a message
export function determineWinner(playerTotal, dealerTotal, setResultMessage) {
  let multiplier = 0;
  if (playerTotal > 21) {
    setResultMessage("Player busts!");
  } else if (playerTotal === dealerTotal && dealerTotal <= 21) {
    setResultMessage("Player and Dealer tied!");
    multiplier = 1;
  } else if (playerTotal === 21) {
    setResultMessage("Player blackjack!");
    multiplier = 2.5;
  } else if (dealerTotal > 21) {
    setResultMessage("Dealer busts!");
    multiplier = 2;
  } else if (playerTotal > dealerTotal) {
    setResultMessage("Player wins!");
    multiplier = 2;
  } else {
    setResultMessage("Dealer wins!");
  }

  return multiplier;
}
