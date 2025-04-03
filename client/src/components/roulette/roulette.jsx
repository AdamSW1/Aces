import { rouletteData } from "../utils/roulette-data";
import BackButton from "../common/BackButton";
import RouletteTable from "./rouletteTable";
import { useEffect, useState, useRef } from "react";
import { Wheel } from "react-custom-roulette";
import { useAuth } from "../../hooks/useAuth";
import { addBalance, updateBalance } from "../utils/betting_utils.mjs";
import { updateWinning, updateLosses } from "../utils/update_utils.mjs";
import RouletteMoneyMenu from "./rouletteBettingMenu";
import Chat from "../chat/Chat";
import Leaderboard from "../Leaderboard";
import { io } from "socket.io-client";
import confetti from "canvas-confetti";
import "../../styles/roulette.css";
import { useTranslation } from "react-i18next";
import GameInfo from "../common/GameInfo";


/**
 * Shoots confetti when a player wins
 */
const shootConfetti = () => {
  var duration = 5 * 1000;
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
  var scalar = 2;
  var monkey = confetti.shapeFromText({ text: "🐵", scalar });
  var defaultsWithEmoji = {
    spread: 360,
    ticks: 60,
    gravity: 0,
    decay: 0.96,
    startVelocity: 20,
    shapes: [monkey],
    scalar,
  };

  /**
   * Returns a random number between a given range
   * @param {Number} min - Minimum value (inclusive)
   * @param {Number} max - Maximum value (exclusive)
   * @returns {Number} A random number between the given range
   */
  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  var interval = setInterval(function () {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 50 * (timeLeft / duration);
    confetti({
      ...defaultsWithEmoji,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
    });
  }, 250);

  /**
   * Function that handles the confetti shooting
   */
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

/**
 * Renders the Roulette game screen component
 * Manages user bets, wheel spinning, and real-time multiplayer via sockets
 * @returns {React.JSX.Element} The component with all the Roulette based components
 */
export function RouletteGameScreen() {
  const { t } = useTranslation();
  const [betAmount, setBetAmount] = useState(0);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [playGame, setPlayGame] = useState(false);
  const [timer, setTimer] = useState(5);
  const [selected, setSelected] = useState([]);
  const [canSelect, setCanSelect] = useState(true);
  const [winnings, setWinnings] = useState(0);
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
  const RouletteRules =  (
      <div>
        <strong>{t("rouletteRules.chooseBet")}</strong>
        <br />
        <strong>{t("rouletteRules.countdown")}</strong>
        <br />
        <strong>{t("rouletteRules.betLocked")}</strong>
        <ul>
          <li>{t("rouletteRules.payouts.redBlackEvenOdd")}</li>
          <li>{t("rouletteRules.payouts.dozens")}</li>
          <li>{t("rouletteRules.payouts.singles")}</li>
        </ul>
      </div>
    );
  
  useEffect(() => {
    socketRef.current = io();

    // Cleanup function when the component unmounts
    return () => {

      // Ensure the socket is available and not disconnected yet
      if (socketRef.current) {
        // Emit 'leaveRouletteRoom' event to the server when user disconnect this allows users to disconnect from navigating to another route
        socketRef.current.emit(
          "leaveRouletteRoom",
          room,
          gameName,
          lobbyNumber,
          username
        );
        // Clean up event listeners
        socketRef.current.off("startSpin");
        socketRef.current.off("listenRoulettePrizeNumber");
        socketRef.current.off("spinTime");
  
        // Disconnect the socket after emitting the event and cleaning up
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    betAmountRef.current = betAmount;
    selectedRef.current = selected;
    if (selected.length === 0) return;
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

    socketRef.current.emit("joinRoulette", user);
    setJoinGame(true);

    /**
     * Clean up on unload
     */
    const onUnload = () => {
      // Send 'leaveRoom' event to server with player information
      socketRef.current.emit(
        "leaveRouletteRoom",
        room,
        gameName,
        lobbyNumber,
        user.username
      );

      // Clean up event listeners
      socketRef.current.off("startSpin");
      socketRef.current.off("listenRoulettePrizeNumber");
      socketRef.current.off("spinTime");
    };

    window.addEventListener("beforeunload", onUnload);
    // window.addEventListener("unload", onUnload);

    socketRef.current.on("startSpin", (start) => {
      setPlayGame(start);
    });

    socketRef.current.on("listenRoulettePrizeNumber", (prizeNumber) => {
      setPrizeNumber(prizeNumber);
    });

    socketRef.current.on("spinTime", (spinTime) => {
      setTimer(spinTime);
    });

    return () => {
      onUnload();
      window.removeEventListener("beforeunload", onUnload);
    };
  }, [username]);

  /**
   * Initiates the roulette wheel spin when the user is ready
   * Emits a socket event to start the spin for all connected users
   */
  const handleStartSpin = () => {
    if (selected.length == 0 && betAmount > 0) {
      return;
    }
    if (mustSpin) {
      return;
    }
    socketRef.current.emit("startRouletteSpin", username, true, 1);
  };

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

      return () => clearInterval(countdown);
    }
  }, [playGame, mustSpin, timer]);

  /**
   * Spins the roulette wheel
   */
  function spinWheel() {
    updateBalance(email, balance, betAmountRef.current, refreshSession);
    setMustSpin(true);
    setCanSelect(false);

    setTimeout(() => {
      setMustSpin(false);

      const winningNum = parseInt(rouletteData[prizeNumber]?.option);
      if (selectedRef.current.includes(winningNum)) {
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
        shootConfetti();
      }
      if (
        betAmountRef.current &&
        selectedRef.current.length >= 1 &&
        !selectedRef.current.includes(winningNum)
      ) {
        updateLosses(losses + betAmountRef.current, email, refreshSession);
        setWinnings(-betAmountRef.current);
      }
      setSelected([]);
      setBetAmount(0);
      setPayout(0);
      setCanSelect(true);
    }, spinTime);
  }

  /**
   * Handles the user's selection of a specific number for betting
   * Updates the payout and sets the selected number for the roulette game
   *
   * @param {number} number - The number selected by the user
   */
  const handleNumberSelect = (number) => {
    if (betAmount === 0) return;
    setPayout(35);
    setSelected([number]);
  };

  /**
   * Handles the user's selection of a specific category
   * Sets all numbers related to the category
   * @param {String} category - Category selected by the user
   */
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

    if (betAmount === 0) return;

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
      setPayout(3);
    } else if (
      ["RED", "BLACK", "EVEN", "ODD", "1 to 18", "19 to 36"].includes(category)
    ) {
      setPayout(2);
    }

    setSelected(newSelectedNumbers);
  };

  return (
    <div id="game-screen-cont">
      <BackButton route="/" />
      <RouletteMoneyMenu
        winnings={winnings}
        betAmount={betAmount}
        setBetAmount={setBetAmount}
        canSelect={canSelect}
        readyToBet={handleStartSpin}
        balance={balance}
      />
      <section id="wheel-cont">
      <GameInfo rules = {RouletteRules}/>

        <h1 className="roulette-title">{t("roulette.title")}</h1>
        
        <p className="timer-text">
          
          {t("roulette.nextSpinIn")}{" "}
          <span className="timer-number">{timer}</span> {t("roulette.seconds")}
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
            src: "https://acesblob.blob.core.windows.net/pfpblob/roulette-pointer.webp",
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
          <Leaderboard
            secondColumn={t("roulette.moneyWon")}
            gameName="Roulette"
          />
        </div>
        <div>
          <Chat lobbyName={`Roulette-1`} user={username} />
        </div>
      </section>
    </div>
  );
}
