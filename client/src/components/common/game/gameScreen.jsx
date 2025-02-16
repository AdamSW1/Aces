import {useEffect, useState } from 'react';
import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import GameCard from "./card";
import GameSection from "./gameSection";
import Shuffle from "shuffle"

function createInitialLayout(deck) {
	const cards = [];

	// Create tableau piles (7 columns)
	for (let col = 0; col < 7; col++) {
		// Each column gets col + 1 cards
		for (let row = 0; row < col + 1; row++) {
			const card = deck.draw();
			// Only the top card in each pile should be visible
			const isVisible = row === col;
			cards.push({
				component: <GameCard
					text={`${card.description}${card.suit}`}
					key={`tableau-${col}-${row}`}
					location={`tableau-${col}`}
					visible={isVisible}
				/>,
				location: `tableau-${col}`
			});
		}
	}

	// Create 4 foundation piles
	for (let i = 0; i < 4; i++) {
		cards.push({
			component: <GameCard
				text="2J"
				key={`foundation-${i}`}
				location={`foundation-${i}`}
				visible={true}
			/>,
			location: `foundation-${i}`
		});
	}

	// Put the rest in the stock pile
	const stockCards = [];
	while (deck.length> 0) {
		const card = deck.draw();
		stockCards.push({
			component: <GameCard
				text={`${card.description}${card.suit}`}
				key={`stock-${card.description}${card.suit}`}
				location="stock"
				visible={false}
			/>,
			location: "stock"
		});
	}

	// Add all stock cards to the cards array
	cards.push(...stockCards);

	return cards;
}

function renderGameLayout(cards) {
	const sections = [];

	// Stock pile
	const stockCards = cards.filter(card => card.location === "stock");
	const stockSection = (
		<GameSection id="stock" location="stock" key="stockSection">
			{stockCards.length > 0 ? stockCards[0].component : null}
		</GameSection>
	);

	// foundation piles
	const foundationPiles = [];
	for (let i = 0; i < 4; i++) {
		const foundationCards = cards.filter(card => card.location === `foundation-${i}`);
		foundationPiles.push(
			<GameSection
				id={`foundation-${i}`}
				location={`foundation-${i}`}
				key={`foundationSection-${i}`}
			>
				{foundationCards.map(card => card.component)}
			</GameSection>
		);
	}

	// tableau piles
	const tableauPiles = [];
	for (let i = 0; i < 7; i++) {
		const tableauCards = cards.filter(card => card.location === `tableau-${i}`);
		tableauPiles.push(
			<GameSection
				id={`tableau-${i}`}
				location={`tableau-${i}`}
				key={`tableauSection-${i}`}
			>
				{tableauCards.map(card => card.component)}
			</GameSection>
		);
	}

	sections.push(
		<div key="top" className="top-row">
			{stockSection}
			<div className="foundations">
				{foundationPiles}
			</div>
		</div>
	);

	sections.push(
		<div key="tableau" className="tableau">
			{tableauPiles}
		</div>
	);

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