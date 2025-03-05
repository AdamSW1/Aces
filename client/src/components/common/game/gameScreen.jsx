import { useEffect, useState, useRef } from "react";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import GameCard from "./card";
import { Wheel } from "react-custom-roulette";
import GameSection from "./gameSection";
import Shuffle from "shuffle";
import GameInfo from "../GameInfo";
import "./gameScreen.css";
import { rouletteData, tableLayout } from "./roulette-data";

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
        <h2>
          Stock <br /> ({stockReservesCards.length})
        </h2>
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

export function RouletteGameScreen() {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [timer, setTimer] = useState(5);
  const [selected, setSelected] = useState([]);
  const [canSelect, setCanSelect] = useState([]);
  const [selectedBet, setSelectedBet] = useState([]);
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

  // Handle category selection ( 1st 12, RED, ect.)
  const handleCategorySelect = (category) => {
    if (category === "1 to 18") {
      for (let i = 1; i < 19; i++) {
        handleNumberSelect(i);
      }
    }
    if (category === "19 to 36") {
      for (let i = 19; i < 37; i++) {
        handleNumberSelect(i);
      }
    }
    if (category === "RED") {
      const redNums = rouletteData
        .filter((element) => element.style.backgroundColor === "red")
        .map((element) => element.option);

      redNums.forEach((e) => {
        handleNumberSelect(parseInt(e));
      });
    }
    if (category === "BLACK") {
      const blackNums = rouletteData
        .filter((element) => element.style.backgroundColor === "black")
        .map((element) => element.option);

      blackNums.forEach((e) => {
        handleNumberSelect(parseInt(e));
      });
    }
    if (handleCategorySelect === "19 to 36") {
      for (let i = 19; i < 37; i++) {
        handleNumberSelect(i);
      }
    }
    if (category === "EVEN") {
      for (let i = 1; i < 37; i++) {
        if (i % 2 === 0) {
          handleNumberSelect(i);
        }
      }
    }
    if (category === "ODD") {
      for (let i = 1; i < 37; i++) {
        if (!(i % 2 === 0)) {
          handleNumberSelect(i);
        }
      }
    }
    if (category === "1st 12") {
      for (let i = 1; i < 37; i = i + 3) {
        handleNumberSelect(i);
      }
    }
    if (category === "2nd 12") {
      for (let i = 2; i < 37; i = i + 3) {
        handleNumberSelect(i);
      }
    }
    if (category === "3rd 12") {
      for (let i = 3; i < 37; i = i + 3) {
        handleNumberSelect(i);
      }
    }

    setSelected((prevSelected) =>
      prevSelected.includes(category)
        ? prevSelected.filter((cat) => cat !== category)
        : [...prevSelected, category]
    );
  };

  return (
    <div id="roulette-cont">
      <section id="money">
        <button>5$</button>
        <button>10$</button>
        <button>50$</button>
        <button>100$</button>
        <div>money: </div>
      </section>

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

  function RouletteTable({
    selected,
    onNumberSelect,
    onCategorySelect,
    canSelect,
  }) {
    return (
      <div id="roulette-table-cont">
        <div id="roulette-table-1-36">
          <div id="zero-cont">
            <div
              key={"0"}
              className={`roulette-number ${
                selected.includes("0") ? "selected" : ""
              }`}
              onClick={() => {
                if (canSelect) {
                  onNumberSelect("0");
                }
              }}
            >
              0
            </div>
            <div
              key={"00"}
              className={`roulette-number ${
                selected.includes("00") ? "selected" : ""
              }`}
              onClick={() => {
                if (canSelect) {
                  onNumberSelect("00");
                }
              }}
            >
              00
            </div>
          </div>

          {tableLayout.map((row) => (
            <div key={row.join("-")} className="roulette-row">
              {row.map((number) => (
                <div
                  key={number}
                  className={`roulette-number ${
                    selected.includes(number) ? "selected" : ""
                  }`}
                  onClick={() => {
                    if (canSelect) {
                      onNumberSelect(number);
                    }
                  }}
                >
                  {number}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div id="roulette-table-bottom-cont">
          <div className="roulette-table-bottom-row">
            <div
              className={selected.includes("1st 12") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("1st 12");
                }
              }}
            >
              1st 12
            </div>
            <div
              className={selected.includes("2nd 12") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("2nd 12");
                }
              }}
            >
              2nd 12
            </div>
            <div
              className={selected.includes("3rd 12") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("3rd 12");
                }
              }}
            >
              3rd 12
            </div>
          </div>
          <div className="roulette-table-bottom-row">
            <div
              className={selected.includes("1 to 18") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("1 to 18");
                }
              }}
            >
              1 to 18
            </div>
            <div
              className={selected.includes("EVEN") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("EVEN");
                }
              }}
            >
              EVEN
            </div>
            <div
              className={selected.includes("RED") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("RED");
                }
              }}
            >
              RED
            </div>
            <div
              className={selected.includes("BLACK") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("BLACK");
                }
              }}
            >
              BLACK
            </div>
            <div
              className={selected.includes("ODD") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("ODD");
                }
              }}
            >
              ODD
            </div>
            <div
              className={selected.includes("19 to 36") ? "selected" : ""}
              onClick={() => {
                if (canSelect) {
                  onCategorySelect("19 to 36");
                }
              }}
            >
              19 to 36
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export function SolitaireGameScreen() {
  const deck = Shuffle.shuffle();
  const [cards, setCards] = useState(() => createInitialLayout(deck));
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(-52);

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
        <li>
          7 tableau piles: Leftmost pile has 1 card, next has 2, up to 7. Only
          the top card of each pile is face-up.
        </li>
        <li>Stockpile: Remaining cards for drawing.</li>
        <li>Waste pile: Discarded drawn cards.</li>
        <li>Foundation piles: Start empty.</li>
      </ul>
      <br />
      <strong>Gameplay:</strong>
      <ul>
        <li>
          Move cards within the tableau in{" "}
          <strong>descending order (K → A)</strong>, alternating colors
          (red/black).
        </li>
        <li>Move Aces to the foundation to start building suits.</li>
        <li>Draw cards from the stockpile (usually 1 or 3 at a time).</li>
        <li>Fill empty tableau spaces with Kings.</li>
      </ul>
      <br />
      <strong>Winning:</strong> Your score starts at -52, every card added to a
      foundation pile adds 5 points.
      <br />
      Move as many cards to the foundation as possible
    </div>
  );

  return (
    <div id="game-page">
      <div id="game-header">
        <GameInfo rules={solitaireRules} />
        <h2 id="move-counter">Moves: {moves}</h2>
        <h2 id="score-counter">Score: {score}</h2>
      </div>
      <div className="game-board">{renderGameLayout(cards)}</div>
    </div>
  );
}
