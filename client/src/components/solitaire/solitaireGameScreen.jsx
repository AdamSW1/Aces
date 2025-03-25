import { useEffect, useState } from "react";
import BackButton from "../common/BackButton";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import GameCard from "../common/card";
import SolitaireGameSection from "./solitaireGameSection";
import Shuffle from "shuffle";
import GameInfo from "../common/GameInfo";
import "../../styles/gameScreen.css";
import "../../styles/solitaire.css";
import CustomBetSection from "../common/CustomBet";


import { updateLosses, updateWinning } from '../utils/update_utils.mjs';
import { updateBalance } from '../utils/betting_utils.mjs';
import { useAuth } from '../../hooks/useAuth';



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
        component: (
          <GameCard
            text={`${card.description}${card.suit}`}
            rank={card.description}
            suit={card.suit}
            key={`card-${card.description}${card.suit}`}
            location={`tableau-${col}`}
            visible={isVisible}
          />
        ),
        location: `tableau-${col}`,
      });
    }
  }

  // Create 4 foundation piles (Row 1 -> Col,2,3,4)
  for (let i = 0; i < 4; i++) {
    cards.push({
      component: (
        <GameCard
          text="2J"
          rank="2"
          suit="J"
          key={`card-backing-foundation-${i}`}
          location={`foundation-${i}`}
          isDraggable={false}
        />
      ),
      location: `foundation-${i}`,
    });
  }

  // Put the rest in the stock pile
  const stockCards = [];
  while (deck.length > 0) {
    const card = deck.draw();
    stockCards.push({
      component: (
        <GameCard
          text={`${card.description}${card.suit}`}
          rank={card.description}
          suit={card.suit}
          key={`card-${card.description}${card.suit}`}
          location="stockReserves"
          visible={false}
        />
      ),
      location: "stockReserves",
    });
  }

  // Add all stock cards to the cards array
  cards.push(...stockCards);

  return cards;
}

function renderGameLayout(cards) {
  const sections = [];

  // Stock reserves pile
  const stockReservesCards = cards.filter(
    (card) => card.location === "stockReserves"
  );

  const stockReservesSection = (
    <SolitaireGameSection id="stockReserves" location="stockReserves" key="stockSection">
      {stockReservesCards.length > 0 ? stockReservesCards[0].component : null}
    </SolitaireGameSection>
  );

  // Stock dealt Pile this makes it so when you move another top card into this gamesection it shows the top one.
  const stockDealt = cards.filter((card) => card.location === "stockDealt");
  const stockDealtTopCard =
    stockDealt.length > 0 ? stockDealt[stockDealt.length - 1].component : null;

  const stockDealtSection = (
    <SolitaireGameSection id="stockDealt" location="stockDealt" key="stockDealt">
      {stockDealtTopCard}
    </SolitaireGameSection>
  );

  // foundation piles
  const foundationPiles = [];
  for (let i = 0; i < 4; i++) {
    const foundationCards = cards.filter(
      (card) => card.location === `foundation-${i}`
    );
    const foundationTopCard =
      foundationCards.length > 0
        ? foundationCards[foundationCards.length - 1].component
        : null;
    foundationPiles.push(
      <SolitaireGameSection
        id={`foundation-${i}`}
        location={`foundation-${i}`}
        key={`foundationSection-${i}`}
      >
        {foundationTopCard}
      </SolitaireGameSection>
    );
  }

  // tableau piles
  const tableauPiles = [];
  for (let i = 0; i < 7; i++) {
    const tableauCards = cards.filter(
      (card) => card.location === `tableau-${i}`
    );
    tableauPiles.push(
      <SolitaireGameSection
        id={`tableau-${i}`}
        location={`tableau-${i}`}
        key={`tableauSection-${i}`}
      >
        {tableauCards.map((card) => card.component)}
      </SolitaireGameSection>
    );
  }

  sections.push(
    <div key="top" id="top-row">
      <div id="stock">

        <h2>Stock <br /> ({stockReservesCards.length})</h2>
        {stockReservesSection}
        {stockDealtSection}
      </div>
      <div id="foundations">
        <h1>Foundation</h1>
        {foundationPiles}
      </div>
    </div>
  );

  sections.push(
    <div key="tableau" id="tableau">
      <h1>Tableaus</h1>
      {tableauPiles}
    </div>
  );

  return sections;
}


// Calculate a payout proportionate to what score the player gets
function calculate_payout(bet, finalScore) {

  // maximum score if all 52 cards are added to the foundation
  const maxScore = 260;
  const minScore = -52;

  // if the score is negative, win nothing
  if (finalScore <= 0) {
    return 0;
  }

  const multiplier = (finalScore + Math.abs(minScore)) / (maxScore + Math.abs(minScore));
  const payout = bet * multiplier;
  return Math.round(payout * 100) / 100;
}

export function SolitaireGameScreen() {
  let deck = Shuffle.shuffle();
  const [cards, setCards] = useState(() => createInitialLayout(deck));
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(-52);
  const [errorMessage, setErrorMessage] = useState("");
  const [bet, setBet] = useState(20);
  const [betConfirmed, setBetConfirmed] = useState(false);
  const [payout, setPayout] = useState(0);
  const [gameEnded, setGameEnded] = useState(false);

  const { username, refreshSession, losses, email, balance } = useAuth() ?? {};

  // if the tab is closed or reloaded update balances
  window.onbeforeunload = function () {
    return endGame();
  };

  function endGame() {

    //update losses if nothing is won
    if (payout < 0) {
      const newLoss = (losses + (bet - payout));
      updateLosses(newLoss, email, refreshSession);
    }
    else{
      //update balance to match payout
      updateBalance(email, balance, payout * -1, refreshSession);
      updateWinning(payout, username, 'Solitaire', refreshSession);
    }

    // reset values
    setGameEnded(true);
    setBet(20);
    setMoves(0);
    setScore(-52);
    deck = Shuffle.shuffle();
    setCards(createInitialLayout(deck));
  }

  function startGame() {
    if (bet < 0){
      setErrorMessage("Please enter a bet greater than 0");
    }else{
      setBetConfirmed(!betConfirmed);
      updateBalance(email, balance, bet, refreshSession);
      setErrorMessage("");
    }
  }

  useEffect(() => {
    const currentPayout = calculate_payout(bet, score);
    setPayout(Number(currentPayout.toFixed(2)));
  }, [score, bet]);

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
        const sourceLocation = source.data.location;

        // increment move counter when a card is dropped
        if (sourceLocation !== destinationLocation) {
          setMoves(moves + 1);
        }

        //score goes up by 5 when a card is added to the foundation
        if (destinationLocation.startsWith("foundation")) {
          setScore(score + 5);
        }
        // score goes down by 5 when a card is removed from the foundation
        else if (sourceLocation.startsWith("foundation")) {
          setScore(score - 5);
        }

        // For stock cards, handle normally
        if (
          sourceLocation === "stockDealt" ||
          sourceLocation === "stockReserves"
        ) {
          const card = cards.find((c) => c.component.props.text === sourceText);
          const restOfCards = cards.filter((c) => c !== card);

          //cards that get dropped into stockDealt has visibility = true
          if (destinationLocation === "stockDealt") {
            setCards([
              ...restOfCards,
              {
                component: (
                  <GameCard
                    text={sourceText}
                    rank={sourceRank}
                    suit={sourceSuit}
                    location={destinationLocation}
                    visible={true}
                    key={`card-${sourceRank}${sourceSuit}`}
                  />
                ),
                location: destinationLocation,
              },
            ]);
          } else {
            // Handle other destinations

            //Cards visibility = true for the card above when the selected gets dropped somewhere else
            const index = restOfCards.findLastIndex(
              (c) => c.location === sourceLocation
            );
            const updatedCards = restOfCards.map((c, i) =>
              i === index
                ? {
                    ...c,
                    component: (
                      <GameCard
                        {...c.component.props}
                        visible={true}
                        key={`card-${c.component.props.text}`}
                      />
                    ),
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
                    key={`card-${sourceRank}${sourceSuit}`}
                  />
                ),
                location: destinationLocation,
              },
            ]);
          }
          return;
        }

        // For tableau cards, handle single and multiple card moves
        // Get all visible cards at or below the dragged card in the same tableau
        const cardIndex = cards.findIndex(
          (c) =>
            c.component.props.text === sourceText &&
            c.component.props.location === sourceLocation
        );

        // If a card isn't found
        if (cardIndex === -1) return;

        // Find all visible cards in the same tableau column at or below the dragged card
        const sameColumnCards = cards.filter((c, index) => {
          const props = c.component.props;
          return (
            props.location === sourceLocation &&
            props.visible === true &&
            index >= cardIndex
          );
        });

        // Remove the moving cards from the deck
        const remainingCards = cards.filter(
          (c) =>
            !sameColumnCards.some(
              (sc) =>
                sc.component.props.text === c.component.props.text &&
                sc.component.props.location === c.component.props.location
            )
        );

        // Make the new top card visible if needed
        const lastCardInSourceIndex = remainingCards.findLastIndex(
          (c) => c.component.props.location === sourceLocation
        );

        const updatedRemainingCards = remainingCards.map((c, i) =>
          i === lastCardInSourceIndex
            ? {
                ...c,
                component: (
                  <GameCard
                    {...c.component.props}
                    visible={true}
                    key={`card-${c.component.props.text}`}
                  />
                ),
              }
            : c
        );

        // Add the moved cards to their new location
        const movedCards = sameColumnCards.map((c) => ({
          ...c,
          component: (
            <GameCard
              text={c.component.props.text}
              rank={c.component.props.rank}
              suit={c.component.props.suit}
              location={destinationLocation}
              visible={true}
              key={`card-${c.component.props.rank}${c.component.props.suit}`}
            />
          ),
          location: destinationLocation,
        }));

        setCards([...updatedRemainingCards, ...movedCards]);
      },
    });
  }, [cards]);

  const solitaireRules = (
    <div>
      <strong>Objective:</strong> Move all cards to the{" "}
      <em>four foundation piles</em>, stacking them in{" "}
      <strong>ascending order (A → K)</strong>.
      <br />
      <br />
      <strong>Setup:</strong>
      <ul>

        <li>7 tableau piles: Leftmost pile has 1 card, next has 2, up to 7. Only the top card of each pile is face-up.</li>
        <li>Stock: Remaining cards for drawing.</li>
        <li>Foundation piles: Start empty.</li>
      </ul>
      <br />
      <strong>Gameplay:</strong>
      <ul>

        <li>Move cards within the tableau in <strong>descending order (K → A)</strong>, <strong>alternating colors (red/black) </strong>.</li>
        <li>Move Aces to the foundation to start building suits.</li>
        <li>Draw cards from the stockpile 1 at a time.</li>
        <li>Empty tableau spaces can start with a king</li>
      </ul>
      <br />

      <strong>Winning:</strong>
      <br />
      Your score starts at -52, every card added to a foundation pile adds 5 points.
      <br />
      When your score is above 0 you make profit
      <br />
      Move as many cards to the foundation as possible
    </div>
  );

  return (
    <div id="game-page">
      <BackButton route="/"/>
      {
        gameEnded && 
        <section id="solitaire-game-end" className="solitaire-popup">
          <div className="prize-chart">
            <div>
              {payout <= 0 ?
              "You lost"
              : `You won ${payout}$`
              }
            </div>
            <button 
            className="chooseBet confirmation"
            onClick={() => {
              setGameEnded(false);
              setBetConfirmed(false);
            }
            }>Continue</button>
          </div>
        </section>
      }
      {
        !betConfirmed &&
        <section className="solitaire-popup">
          <div className="prize-chart" id="solitaire-bet">
            <h3>Choose Bet</h3>
            <p className="bet">Default Bet: $20</p>
            <p className="bet">Current Bet: ${bet}</p>
            <button className="chooseBet" onClick={() => setBet(20)}>
              20$
            </button>
            <button className="chooseBet" onClick={() => setBet(50)}>
              50$
            </button>
            <button className="chooseBet" onClick={() => setBet(100)}>
              100$
            </button>
            <CustomBetSection bet={bet} setBet={setBet} disabled={false} errorMessage={errorMessage}/>
            <button className="chooseBet confirmation" onClick={startGame}>
              Confirm
            </button>
            
          </div>
        </section>
      }
      <h2 id="current-payout">
        You bet: {bet}$
        <br/>
        { payout > 0 ? 
          `Current Payout: ${(Number(bet) + Number(payout))}$` :
          `Current Payout: ${(payout)}$`
        }
        
      </h2>
      <button id="end-game-btn" onClick={() => { endGame(); }}>
        End Game
      </button>
      <div id="game-header">
        <GameInfo rules={solitaireRules} />
        <h2 id="move-counter">Moves: {moves}</h2>
        <h2 id="score-counter">Score: {score}</h2>
      </div>
      <div className="game-board">{renderGameLayout(cards)}</div>
    </div>
  );
}
