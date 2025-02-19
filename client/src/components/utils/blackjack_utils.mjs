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

// Takes an array of cards and calculates the total value of cards
export function calculateTotal(cards, setTotal){
  let total = 0;
  console.log(cards);
  let numAces = 0;
  cards.forEach(card => {
    if (card.sort > 10 && card.sort < 14){
      total += 10
    } else if (card.sort === 14){
      total += 11 
      numAces++;
    } else {
      total += card.sort;
    }
  }
  );

  // option to convert ace from value of 11 to 1 if over
  for (let i = 0; i < numAces; i++){
    if (total > 21){
      total -= 10;
    } else {
      break;
    }
  }

  setTotal(total);
}