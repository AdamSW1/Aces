import {useEffect, useState } from 'react';
import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import GameCard from "./card";
import GameSection from "./gameSection";
import Shuffle from "shuffle"

// Handles placing the cards in their respective sections
function renderSquares(cards) {
	const sections = [];

	const foundationCards = cards.filter(card => card.location == "foundation");
	const tableauCards = cards.filter(card => card.location == "tableau");
	const stockCards = cards.filter(card => card.location == "stockPile");
	
	const foundationSection =
	<GameSection id="foundation" location="foundation" key="foundationSection">
		{Object.entries(foundationCards).map(card => {
			return card[1].component
		})}
	</GameSection>


	const tableauSection =
	<GameSection id="tableau" location="tableau" key="tableauSection">
		{Object.entries(tableauCards).map(card => {
			return card[1].component
		})}
	</GameSection>

	const stockSection =
	<GameSection id="stockPile" location="stockPile" key="stockPileSection">
		{Object.entries(stockCards).map(card => {
			return card[1].component
		})}
	</GameSection>

	sections.push([foundationSection, stockSection, tableauSection])
	
	return sections;
}

export default function GameScreen(){
  var deck = Shuffle.shuffle();
  var card1 = deck.draw();
  var card2 = deck.draw();
  var card3 = deck.draw();
	// The cards themselved
	// location is where they start when the page renders
  const [cards, setCards] = useState([
    {
		component: <GameCard 
		text={`${card1.description+card1.suit}`} 
		key="helloCard" 
		location="foundation" 
		visible={false}
		/>, 
		location: "foundation"
	},
    {
		component: <GameCard 
		text={`${card2.description+card2.suit}`} 
		key="heyCard"  
		location="stockPile"
		/>, 
		location: "stockPile"
	},
    {
		component: <GameCard 
		text={`${card3.description+card3.suit}`} 
		key="hiCard"  
		location="tableau"
		/>, 
		location: "tableau"
	},
  ])
  
	// Handles the action of dropping a card 
	useEffect(() => {
		return monitorForElements({
			onDrop({ source, location }) {
				const destination = location.current.dropTargets[0];
				if (!destination) {
					return;
				}
				const destinationLocation = destination.data.location;
				const sourceText = source.data.text;
				const sourceVisibility = source.data.visible;

				const card = cards.find((c) => c.component.props.text == sourceText);
				const restOfCards = cards.filter((c) => c !== card);

        		const newCardComponent = <GameCard 
				text={sourceText}
				location={destinationLocation}
				visible={sourceVisibility}
				key={card.component.key}
			/>;

			setCards([...restOfCards, { 
				component: newCardComponent, 
				location: destinationLocation 
			}]);
			},
		});
	}, [cards]);

  return(
    <>
      {renderSquares(cards)}
    </>
  );
}