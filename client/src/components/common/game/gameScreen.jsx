import { useEffect, useState, useRef } from "react";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import GameCard from "./card";
import { Wheel } from "react-custom-roulette";
import GameSection from "./gameSection";
import Shuffle from "shuffle";
import GameInfo from "../GameInfo";
import "./gameScreen.css";
import { rouletteData } from "./roulette-data";
import RouletteTable from "./rouletteTable";

import { updateLosses, updateScore } from '../../utils/update_utils.mjs';
import { updateBalance } from '../../utils/betting_utils.mjs';
import { useAuth } from '../../../hooks/useAuth';

import { updateLosses, updateScore } from '../../utils/update_utils.mjs';
import { updateBalance } from '../../utils/betting_utils.mjs';
import { useAuth } from '../../../hooks/useAuth';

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
    <GameSection id="stockReserves" location="stockReserves" key="stockSection">
      {stockReservesCards.length > 0 ? stockReservesCards[0].component : null}
    </GameSection>
  );

  // Stock dealtrouletteTableNumbers Pile this makes it so when you move another top card into this gamesection it shows the top one.
  const stockDealt = cards.filter((card) => card.location === "stockDealt");
  const stockDealtTopCard =
    stockDealt.length > 0 ? stockDealt[stockDealt.length - 1].component : null;

  const stockDealtSection = (
    <GameSection id="stockDealt" location="stockDealt" key="stockDealt">
      {stockDealtTopCard}
    </GameSection>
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
      <GameSection
        id={`foundation-${i}`}
        location={`foundation-${i}`}
        key={`foundationSection-${i}`}
      >
        {foundationTopCard}
      </GameSection>
    );
  }

  // tableau piles
  const tableauPiles = [];
  for (let i = 0; i < 7; i++) {
    const tableauCards = cards.filter(
      (card) => card.location === `tableau-${i}`
    );
    tableauPiles.push(
      <GameSection
        id={`tableau-${i}`}
        location={`tableau-${i}`}
        key={`tableauSection-${i}`}
      >
        {tableauCards.map((card) => card.component)}
      </GameSection>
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

export function RouletteMoneyMenu() {
  const [selectedBet, setSelectedBet] = useState([]);
  const [totalMoney, setTotalMoney] = useState(0);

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
  return bet * multiplier;
}

export function RouletteMoneyMenu() {
  const [selectedBet, setSelectedBet] = useState([]);
  const [totalMoney, setTotalMoney] = useState(0);
  const handleBetClick = (amount) => {
    setTotalMoney((prev) => prev + amount);
  };

  return (
    <section id="money-menu-cont">
      <button onClick={() => handleBetClick(5)}>5$</button>
      <button onClick={() => handleBetClick(10)}>10$</button>
      <button onClick={() => handleBetClick(50)}>50$</button>
      <button onClick={() => handleBetClick(100)}>100$</button>
      <div id="user-bet">money: {totalMoney + "$"}</div>
    </section>
  );
}

export function RouletteGameScreen() {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [timer, setTimer] = useState(5);
  const [selected, setSelected] = useState([]);
  const [canSelect, setCanSelect] = useState([]);
  const spinTime = 15000;
  //this code makes the timer go down and spins the wheel

  const selectedRef = useRef([]);

  useEffect(() => {
    selectedRef.current = selected; // Always keep selectedRef in sync with selected
    console.log("Updated selectedRef:", selectedRef.current);
  }, [selected]);
  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1 && !mustSpin) {
          spinWheel();
          return 0;
        }
        return prev > 0 ? prev - 1 : 0;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, [mustSpin]);

  // Function for the wheel spin
  const spinWheel = () => {
    const indexOnWheel = Math.floor(Math.random() * 36);
    console.log(rouletteData[indexOnWheel].option + " Actual ");
    setPrizeNumber(indexOnWheel);
    setMustSpin(true);
    setCanSelect(false);
    setTimeout(() => {
      setMustSpin(false);
      let winningNum = parseInt(rouletteData[indexOnWheel].option);
      if (selectedRef.current.includes(winningNum)) {
        console.log("you got it");
      } else {
        console.log("you lost");
      }
      setTimer(5); //count down beforespinning
      setSelected([]);
      setCanSelect(true); // make the table not selectable while spinning
    }, spinTime);
  };

  const handleNumberSelect = (number) => {
    setSelected((prevSelected) =>
      prevSelected.includes(number)
        ? prevSelected.filter((num) => num !== number)
        : [...prevSelected, number]
    );
  };

  const handleCategorySelect = (category) => {
    const numberRanges = {
      "1 to 18": Array.from({ length: 18 }, (_, i) => i + 1),
      "19 to 36": Array.from({ length: 18 }, (_, i) => i + 19),
      EVEN: Array.from({ length: 18 }, (_, i) => (i + 1) * 2),
      ODD: Array.from({ length: 18 }, (_, i) => i * 2 + 1),
      "1st 12": Array.from({ length: 12 }, (_, i) => i + 1),
      "2nd 12": Array.from({ length: 12 }, (_, i) => i + 13),
      "3rd 12": Array.from({ length: 12 }, (_, i) => i + 25),
    };

    if (numberRanges[category]) {
      numberRanges[category].forEach(handleNumberSelect);
    } else if (category === "RED" || category === "BLACK") {
      const colorNums = rouletteData
        .filter(
          (element) =>
            element.style.backgroundColor.toLowerCase() ===
            category.toLowerCase()
        )
        .map((element) => parseInt(element.option));

      colorNums.forEach(handleNumberSelect);
    }

    setSelected((prevSelected) =>
      prevSelected.includes(category)
        ? prevSelected.filter((cat) => cat !== category)
        : [...prevSelected, category]
    );
  };

  return (
    <div id="game-screen-cont">
      <RouletteMoneyMenu />
      <section id="wheel-cont">
        <h1>Ace&apos;s Casino Roulette</h1>
        <p>Next spin in: {timer} seconds</p>
        <Wheel
          mustStartSpinning={mustSpin}
          prizeNumber={prizeNumber}
          data={rouletteData}
          onStopSpinning={() => setMustSpin(false)}
        />
        <RouletteTable
          selected={selected}
          onNumberSelect={handleNumberSelect}
          onCategorySelect={handleCategorySelect}
          canSelect={canSelect}
        />
      </section>
    </div>
  );
}

export function SolitaireGameScreen() {
  const deck = Shuffle.shuffle();
  const [cards, setCards] = useState(() => createInitialLayout(deck));
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(-52);

  const [bet, setBet] = useState(20);
  const [betConfirmed, setBetConfirmed] = useState(false);
  const [payout, setPayout] = useState(0);

  const { username, refreshSession, losses, email, balance } = useAuth() ?? {};

  // if the tab is closed or reloaded update balances
  window.onbeforeunload = function () {
    return endGame();
  };

  function endGame() {


    //update losses if nothing is won
    if (payout < 0) {
      const newLoss = (losses + (bet - payout));
      updateLosses(newLoss, username, refreshSession);
      return;
    }

    //update balance to match payout
    updateBalance(email, balance, losses, payout * -1, refreshSession);
    updateScore(payout, username, 'Solitaire', refreshSession);
  }

  function startGame() {
    setBetConfirmed(!betConfirmed);
    updateBalance(email, balance, losses, bet, refreshSession);
  }

  useEffect(() => {
    setPayout(calculate_payout(bet, score));

    // when the component unmounts (user leaves the page) still update balance and losses
    return () => {
      endGame();
    };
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
      {
        !betConfirmed &&
        <section id="solitaire-betting">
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
            <button className="chooseBet confirmation" onClick={startGame}>
              Confirm
            </button>
          </div>
        </section>
      }
      <h2 id="current-payout">
        Current Payout: {payout}$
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
}