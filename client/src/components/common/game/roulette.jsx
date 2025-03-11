import { rouletteData } from "../../utils/roulette-data";
import RouletteTable from "./rouletteTable";
import { useEffect, useState, useRef } from "react";
import { Wheel } from "react-custom-roulette";
import { useAuth } from "../../../hooks/useAuth";
import { addBalance, updateBalance } from "../../utils/betting_utils.mjs";
import { updateWinning, updateLosses } from "../../utils/update_utils.mjs";
import RouletteMoneyMenu from "./rouletteBettingMenu";
import Chat from "../../Chat";
import Leaderboard from "../../Leaderboard";
import { io } from "socket.io-client";
import confetti from 'canvas-confetti';

const shootConfetti = () => {
  var duration = 5 * 1000;
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
  var scalar = 2;
  var monkey = confetti.shapeFromText({ text: '🐵', scalar });
  var defaultsWithEmoji = {
    spread: 360,
    ticks: 60,
    gravity: 0,
    decay: 0.96,
    startVelocity: 20,
    shapes: [monkey],
    scalar,
  };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  var interval = setInterval(function() {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 50 * (timeLeft / duration);
    confetti({ ...defaultsWithEmoji, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);

  function shoot() {
    confetti({
      ...defaults,
      particleCount: 30,
    });

    confetti({
      ...defaultsWithEmoji,
      particleCount: 5,
      flat: true,
    });

    confetti({
      ...defaultsWithEmoji,
      particleCount: 15,
      scalar: scalar / 2,
      shapes: [monkey],
    });
  }

  setTimeout(shoot, 0);
  setTimeout(shoot, 100);
  setTimeout(shoot, 200);
};


export function RouletteGameScreen() {
  const [betAmount, setBetAmount] = useState(5);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [playGame, setPlayGame] = useState(false);
  const [timer, setTimer] = useState(5);
  const [selected, setSelected] = useState([]);
  const [canSelect, setCanSelect] = useState(true);
  const [winnings, setWinnings] = useState(0);
  const [players, setPlayers] = useState([]);
  const [payout, setPayout] = useState([]);
  const [joinGame, setJoinGame] = useState(false);
  const { username, refreshSession, losses, email, balance } = useAuth() ?? {};

  const spinTime = 13000;

  const socketRef = useRef();
  const room = `Roulette-${1}`;
  const roomInfo = room.split("-");
  const gameName = roomInfo[0];
  const lobbyNumber = roomInfo[1];

  const selectedRef = useRef([]);
  const betAmountRef = useRef();

  useEffect(() => {
    // Initialize socket connection only once
    socketRef.current = io();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    betAmountRef.current = betAmount;
    selectedRef.current = selected;
    if (selected.length === 0) return;
    console.log(selectedRef.current + " my bets");
    console.log(betAmountRef.current + "Bet amount ");
  }, [selected, betAmount]);

  useEffect(() => {
    if (!socketRef.current || !username || joinGame) return;

    let user = {
      username: username,
      balance: balance,
      isReady: false,
      selectedDescription: selected[0]?.category || "",
      payout: winnings,
      betAmount: betAmount,
    };

    socketRef.current.emit("joinRoulette", room, gameName, lobbyNumber, user);
    setJoinGame(true);

    socketRef.current.on("RouletteOtherPlayers", (lobbyPlayers) => {
      setPlayers(lobbyPlayers);
    });

    socketRef.current.on("startSpin", (start) => {
      console.log(
        "Recieve emit from startspin from server to client setting true or false"
      );
      setPlayGame(start);
    });

    socketRef.current.on("listenRoulettePrizeNumber", (prizeNumber) => {
      setPrizeNumber(prizeNumber);
    });

    socketRef.current.on("spinTime", (spinTime) => {
      setTimer(spinTime);
    });

    socketRef.current.on("gameResults", (players) => {
      setPlayers((prevPlayers) => {
        return [...prevPlayers, ...players];
      });
      console.log(players);
    });

    return () => {
      socketRef.current.off("RouletteOtherPlayers");
      socketRef.current.off("startSpin");
      socketRef.current.off("listenRoulettePrizeNumber");
      socketRef.current.off("spinTime");
      socketRef.current.off("gameResults");
    };
  }, [username]);

  const handleStartSpin = () => {
    socketRef.current.emit("startRouletteSpin", username, true, 1);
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

  function spinWheel() {
    setMustSpin(true);
    setCanSelect(false); // Disable selection during spin

    // Delay the actual spin to simulate spin time
    setTimeout(() => {
      setMustSpin(false); // Spin finished

      const winningNum = parseInt(rouletteData[prizeNumber]?.option);
      if (selectedRef.current.includes(winningNum)) {
        console.log("you won");
        setWinnings(payout * betAmountRef.current);
        addBalance(
          email,
          balance,
          payout * betAmountRef.current,
          refreshSession
        );
        updateWinning(
          payout * betAmountRef.current,
          username,
          "Roulette",
          refreshSession
        );
        socketRef.current.emit(
          "isWinner",
          username,
          payout * betAmountRef.current,
          betAmountRef.current
        );
        shootConfetti(); // Shoot confetti when player wins
      }
      if (
        betAmountRef.current &&
        selectedRef.current.length >= 1 &&
        !selectedRef.current.includes(winningNum)
      ) {
        console.log("you lost");
        console.log(selectedRef.current);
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
      console.log(players + "end of game here are the winners");
      setSelected([]);
      setBetAmount(0);
      setPayout(0);
      setCanSelect(true); // Re-enable selection after spin
    }, spinTime);
  }

  const handleNumberSelect = (number) => {
    if (betAmount === 0) {
      return;
    }
    setPayout(35);
    setSelected([number]); // Only keep the latest selection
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
      setPayout(3); // 3:1 payout
    } else if (
      ["RED", "BLACK", "EVEN", "ODD", "1 to 18", "19 to 36"].includes(category)
    ) {
      setPayout(2); // 2:1 payout
    }

    setSelected(newSelectedNumbers);
  };

  return (
    <div id="game-screen-cont">
      <RouletteMoneyMenu
        winnings={winnings}
        betAmount={betAmount}
        setBetAmount={setBetAmount}
        canSelect={canSelect}
        readyToBet={handleStartSpin}
      />
      <section id="wheel-cont">
        <h1 className="roulette-title">Ace&apos;s Casino Roulette</h1>
        <p className="timer-text">
          Next spin in: <span className="timer-number">{timer}</span> seconds
        </p>
        <Wheel
          mustStartSpinning={mustSpin}
          prizeNumber={prizeNumber}
          data={rouletteData}
          onStopSpinning={() => setMustSpin(false)}
          textColors={["#E0E0E0"]}
          outerBorderColor="#DAA520"
          outerBorderWidth={6}
          innerRadius={0}
          innerBorderColor="#DAA520"
          innerBorderWidth={90}
          radiusLineColor="#DAA520"
          radiusLineWidth={1}
          fontSize={20}
          fontWeight="bold"
          spinDuration={0.8}
          perpendicularText={true}
          textDistance={80}
          pointerProps={{
            src: "../../../public/assets/roulette-pointer.png",
            className: "",
          }}
        />
        <RouletteTable
          selected={selected}
          onNumberSelect={(num) => handleNumberSelect(num)}
          onCategorySelect={handleCategorySelect}
          canSelect={canSelect}
        />
      </section>
      <section>
        <div>
          <Leaderboard />
        </div>
        <div id="chat">
          <Chat lobbyName={`Roulette-${1}`} user={username} />
        </div>
      </section>
    </div>
  );
}
