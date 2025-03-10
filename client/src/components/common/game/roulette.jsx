import { rouletteData } from "../../utils/roulette-data";
import RouletteTable from "./rouletteTable";
import { useEffect, useState, useRef } from "react";
import { Wheel } from "react-custom-roulette";
import { useAuth } from "../../../hooks/useAuth";
import { addBalance, updateBalance } from "../../utils/betting_utils.mjs";
import { updateWinning, updateLosses } from "../../utils/update_utils.mjs";
import RouletteMoneyMenu from "./rouletteBettingMenu";
import Chat from "../../Chat";
import { useLocation } from "react-router-dom";
import Leaderboard from "../../Leaderboard";
import { io } from "socket.io-client";

export function RouletteGameScreen() {
  const [betAmount, setBetAmount] = useState(5);
  const [, setBets] = useState({});
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [playGame, setPlayGame] = useState(false);
  const [timer, setTimer] = useState(5);
  const [selected, setSelected] = useState([]);
  const [canSelect, setCanSelect] = useState(true);
  const [winnings, setWinnings] = useState(0);
  const [players, setPlayers] = useState([]);
  const { username, refreshSession, losses, email, balance } = useAuth() ?? {};

  const spinTime = 13000;
  const location = useLocation();
  const lobby = location.state.lobby;
  const socket = io();
  const room = `Roulette-${lobby}`;
  const roomInfo = room.split("-");
  const gameName = roomInfo[0];
  const lobbyNumber = roomInfo[1];

  const betsRef = useRef({});
  const selectedRef = useRef([]);
  const betAmountRef = useRef();
  useEffect(() => {
    let user = {
      username: username,
      balance: balance,
      isWinner: false,
      selectedDescription: selected[0]?.category || "",
      payout: winnings,
      betAmount: betAmount,
    };

    socket.emit("joinRoulette", room, gameName, lobbyNumber, user);

    socket.on("listenRouletteOtherPlayers", (lobby) => {
      setPlayers(lobby.players);
    });

    socket.on("startSpin", (start) => {
      console.log("Recieve emit from startspin");
      setMustSpin(start);
    });

    socket.on("listenRoulettePrizeNumber", (prizeNumber) => {
      console.log("recieve prize number client side");
      setPrizeNumber(prizeNumber);
    });

    // return () => {
    //   // Cleanup socket listeners on unmount
    //   socket.off("listenRouletteOtherPlayers");
    //   socket.off("startSpin");
    //   socket.off("listenRoulettePrizeNumber");
    // };
  }, [room, gameName, lobbyNumber, selected, betAmount, winnings]);
  const handleStartSpin = () => {
    // Assuming `gameId`, `gameName`, and `lobbyNumber` are defined as needed
    socket.emit("startRouletteSpin", 1, gameName, lobbyNumber);
  };
  useEffect(() => {
    // If the game is playing, start the countdown
    if (playGame) {
      const countdown = setInterval(() => {
        setTimer((prev) => {
          // If the timer hits 1 and the wheel isn't spinning, trigger the spin
          if (prev === 1 && !mustSpin) {
            spinWheel();
            return 0; // Reset the timer to 0
          }
          return prev > 0 ? prev - 1 : 0;
        });
      }, 1000);

      // Clean up the interval when playGame is false or the component is unmounted
      return () => clearInterval(countdown);
    }
  }, [playGame, mustSpin, timer]);

  useEffect(() => {
    if (playGame) {
      const countdown = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1 && !mustSpin) {
            spinWheel();
            return 0;
          }
          return prev > 0 ? prev - 1 : 0;
        });
      }, 1000);

      return () => clearInterval(countdown); // Clean up on playGame change
    }
  }, [playGame, mustSpin]);

  function spinWheel() {
    setMustSpin(true);
    setCanSelect(false); // Disable selection during spin

    // Delay the actual spin to simulate spin time
    setTimeout(() => {
      setMustSpin(false); // Spin finished

      const winningNum = parseInt(rouletteData[prizeNumber]?.option);
      if (betsRef.current[winningNum]) {
        const { payout, amount } = betsRef.current[winningNum];
        setWinnings(payout * amount);
        addBalance(email, balance, payout * amount, refreshSession);
        updateWinning(payout * amount, username, "Roulette", refreshSession);
      } else if (betAmountRef.current) {
        // Handle losses if no win
        updateBalance(
          email,
          balance,
          losses,
          betAmountRef.current,
          refreshSession
        );
        updateLosses(losses + betAmountRef.current, username, refreshSession);
        setWinnings(-betAmountRef.current);
      }

      setSelected([]);
      setBetAmount(0);
      setBets({});
      setCanSelect(true); // Re-enable selection after spin
    }, spinTime);
  }

  useEffect(() => {
    betAmountRef.current = betAmount;
    selectedRef.current = selected;
    if (selected.length === 0) return;

    setBets((prevBets) => {
      const newBets = { ...prevBets };
      selected.forEach((num) => {
        if (!newBets[num]) {
          newBets[num] = betAmountRef.current; // Ensure all selected numbers get a bet
        }
      });
      betsRef.current = newBets;
      return newBets;
    });
  }, [selected, betAmount]);

  // useEffect(() => {
  //   const countdown = setInterval(() => {
  //     setTimer((prev) => {
  //       if (prev === 1 && !mustSpin) {
  //         spinWheel();
  //         return 0;
  //       }
  //       return prev > 0 ? prev - 1 : 0;
  //     });
  //   }, 1000);
  //   return () => clearInterval(countdown);
  // }, [mustSpin]);

  // // Function for the wheel spin
  // const spinWheel = () => {
  //   const indexOnWheel = Math.floor(Math.random() * 36);
  //   //console.log(rouletteData[indexOnWheel].option + " winning number");
  //   setPrizeNumber(indexOnWheel);
  //   setMustSpin(true);
  //   setCanSelect(false);
  //   setTimeout(() => {
  //     //console.log(betsRef.current + "bets after spinning");
  //     setMustSpin(false);
  //     let winningNum = parseInt(rouletteData[indexOnWheel].option);
  //     if (winningNum in betsRef.current && betAmountRef.current) {
  //       const payoutMultiplier = betsRef.current[winningNum].payout;
  //       const amountBetted = betsRef.current[winningNum].amount;
  //       //const totalPayout = payoutMultiplier * amountBetted;
  //       console.log("you won " + payoutMultiplier * amountBetted);
  //       setWinnings(payoutMultiplier * amountBetted);
  //       addBalance(
  //         email,
  //         balance,
  //         payoutMultiplier * amountBetted,
  //         refreshSession
  //       );
  //       updateWinning(
  //         payoutMultiplier * amountBetted,
  //         username,
  //         "Roulette",
  //         refreshSession
  //       );
  //       //TODO betting needs to account for THE WINNING NUMBER MINUS how much money was spent on each number
  //     } else if (betAmountRef.current && selectedRef.current) {
  //       console.log("You lose money: " + betAmountRef.current);

  //       updateBalance(
  //         email,
  //         balance,
  //         losses,
  //         betAmountRef.current,
  //         refreshSession
  //       );
  //       updateLosses(losses + betAmountRef.current, username, refreshSession);
  //       setWinnings(-1 * betAmountRef.current);
  //       console.log("This my total losses now from roulette: " + losses);
  //     }

  //     setTimer(5); //count down beforespinning
  //     setSelected([]);
  //     setBetAmount(0);
  //     setBets({});
  //     setCanSelect(true); // make the table not selectable while spinning
  //   }, spinTime);
  // };

  const handleNumberSelect = (number, betAmount) => {
    if (betAmount === 0) {
      return;
    }

    setBets((prevBets) => ({
      ...prevBets,
      [number]: {
        amount: (prevBets[number]?.amount || 0) + betAmount,
        payout: 35, // 35:1 payout for direct number bets
      },
    }));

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

    if (betAmount == 0) {
      return;
    }
    let newSelectedNumbers = [];
    let payoutMultiplier = 2;
    if (numberRanges[category]) {
      newSelectedNumbers = numberRanges[category];
    } else if (category === "RED" || category === "BLACK") {
      newSelectedNumbers = rouletteData
        .filter(
          (element) =>
            element.style.backgroundColor.toLowerCase() ===
            category.toLowerCase()
        )
        .map((element) => parseInt(element.option));
    }
    if (["1st 12", "2nd 12", "3rd 12"].includes(category)) {
      payoutMultiplier = 3; // 3:1 payout
    } else if (
      ["RED", "BLACK", "EVEN", "ODD", "1 to 18", "19 to 36"].includes(category)
    ) {
      payoutMultiplier = 2; // 2:1 payout
    }
    setBets((prevBets) => {
      const newBets = { ...prevBets };
      newSelectedNumbers.forEach((num) => {
        newBets[num] = {
          category: category,
          amount: (newBets[num]?.amount || 0) + betAmount,
          payout: payoutMultiplier,
        };
      });
      return newBets;
    });

    setSelected((prevSelected) => [
      ...new Set([...prevSelected, ...newSelectedNumbers]),
    ]);
  };

  return (
    <div id="game-screen-cont">
      <RouletteMoneyMenu
        winnings={winnings}
        betAmount={betAmount}
        setBetAmount={setBetAmount}
        canSelect={canSelect}
      />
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
          onNumberSelect={(num) => handleNumberSelect(num, betAmount)}
          onCategorySelect={handleCategorySelect}
          canSelect={canSelect}
        />
        <button onClick={handleStartSpin}>Start Spin</button>
      </section>
      <section>
        <div>
          <Leaderboard />
        </div>
        <div id="chat">
          <Chat lobbyName={`Roulette-${lobby}`} user={username} />
        </div>
      </section>
    </div>
  );
}
