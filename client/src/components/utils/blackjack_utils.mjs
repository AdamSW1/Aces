// Utils file for Blackjack functions required to make the game work.
export function hit(cards, setCards, deck, setDeck){
  console.log(cards);
  const newHand = [...cards, deck.draw(1)];
  setCards(newHand);
  setDeck(deck);
}