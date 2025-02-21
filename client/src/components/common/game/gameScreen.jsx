import { useEffect, useState } from 'react';
import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import GameCard from "./card";
import GameSection from "./gameSection";
import Shuffle from "shuffle"
import './gameScreen.css';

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
	while (deck.length > 0) {
		const card = deck.draw();
		stockCards.push({
			component: <GameCard
				text={`${card.description}${card.suit}`}
				key={`stock-${card.description}${card.suit}`}
				location="stock"
				visible={false}
			/>,
			location: "stockReserves"
		});
	}

	// Add all stock cards to the cards array
	cards.push(...stockCards);

	return cards;
}

function renderGameLayout(cards) {
	const sections = [];

	// Stock reserves pile
	const stockReservesCards = cards.filter(card => card.location === "stockReserves");
	const stockReservesSection = (
		<GameSection id="stockReserves" location="stockReserves" key="stockSection">
			{stockReservesCards.length > 0 ? stockReservesCards[0].component : null}
		</GameSection>
	);

	// Stock dealt Pile
	const stockDealt = cards.filter(card => card.location === "stockDealt");
	const stockDealtSection = (
		<GameSection id="stockDealt" location="stockDealt" key="stockDealt">
			{stockDealt.length > 0 ? stockDealt[0].component : null}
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
		<div key="top" id="top-row">
			<div id="stock">
				{stockReservesSection}	
				{stockDealtSection}
			</div>
			<div id="foundations">
				{foundationPiles}
			</div>
		</div>
	);

	sections.push(
		<div key="tableau" id="tableau">
			{tableauPiles}
		</div>
	);

	return sections;
}


export default function SolitaireGameScreen() {
  const deck = Shuffle.shuffle();
  const [cards, setCards] = useState(() => createInitialLayout(deck));
  //{0 means the card at the top 3,2,1}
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
        const sourceRank = source.data.rank;
        const sourceSuit = source.data.suit;
        let restOfCards= [];
        let cardlist = [];

        const card = cards.find((c) => c.component.props.text === sourceText);
        
        // Get all cards that belong to the same tableau and are visible
        if (source.data.location != "stockDealt" && source.data.location != "stockReserve")
        {
         cardlist = cards.filter((c) => {
          const location = c.component.props.location;
          return location === source.data.location && c.component.props.visible === true;
        });
      }
      
        console.log("element" + cardlist)
      
       // console.log("Card list " + cardlist);
        
        if(cardlist > 1){
         restOfCards = cards.filter((c) => !cardlist.includes(c));
        } else {
        restOfCards = cards.filter((c) => c !== card);
        }
        // If more than 1 card is selected (cardlist.length > 1), we need to move the group
        if (cardlist.length) {
          // const index = restOfCards.findFirstIndex((c) => c.location === card.location);
          //           const updatedCards = restOfCards.map((c, i) =>
          //   i === index
          //     ? {
          //         ...c,
          //         component: <GameCard {...c.component.props} visible={true} />,
          //       }
          //     : c
          // );
          setCards([
            ...restOfCards.filter((card) => !cardlist.includes(card)),
            ...cardlist.map((c) => ({
              ...c,
              location: destinationLocation,  
            })),
          ]);
        } else {
          // If only 1 card is selected, move that card
          if (destinationLocation === "stockDealt") {
            const updatedCards = restOfCards.map((c) =>
              c === card
                ? {
                    ...c,
                    component: <GameCard {...c.component.props} visible={true} />,
                  }
                : c
            );
            setCards([
              ...updatedCards,
              {
                component: (
                  <GameCard
                    text={sourceText}
                    rank={sourceRank}
                    suit={sourceSuit}
                    location={destinationLocation}
                    visible={true}
                    key={card.component.key}
                  />
                ),
                location: destinationLocation,
              },
            ]);
          } else {
            // Cards visibility = true for the card above when the selected card gets dropped somewhere else
            const index = restOfCards.findLastIndex((c) => c.location === card.location);
            const updatedCards = restOfCards.map((c, i) =>
              i === index
                ? {
                    ...c,
                    component: <GameCard {...c.component.props} visible={true} />,
                  }
                : c
            );
            setCards([
              ...updatedCards,
              {
                component: (
                  <GameCard
                    text={sourceText}
                    rank={sourceRank}
                    suit={sourceSuit}
                    location={destinationLocation}
                    visible={sourceVisibility}
                    key={card.component.key}
                  />
                ),
                location: destinationLocation,
              },
            ]);
          }

        }
      },
    });
  }, [cards]);

	return (
		<div className="game-board">
			{renderGameLayout(cards)}
		</div>
	);
}