// Utils file for Blackjack functions required to make the game work.
export function hit(cards, setCards, deck, setDeck) {
  const newHand = [...cards, deck.draw(1)];
  setCards(newHand);
  setDeck(deck);
}

// Starts a new round by resetting hands and dealing to both players.
export function resetBoard(setPlayerCards, setDealerCards, deck, setDeck) {
  deck.reset();
  deck.shuffle();
  setDealerCards(deck.draw(2));
  setPlayerCards(deck.draw(2));
  setDeck(deck);
}
