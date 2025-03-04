import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import uniq from 'lodash/uniq';
import '../styles/slotMachine.css';
import { updateLosses, updateScore } from './utils/update_utils.mjs';
import {updateBalance} from './utils/betting_utils.mjs';
import { useAuth } from "./../hooks/useAuth";

import Spinner from './Spinner';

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

const SlotMachine = ({bet, isRunning, setIsRunning}) => {
  const [winner, setWinner] = useState(false);
  const [maxWin, setMaxWin] = useState(false);
  const [monkeyWin, setMonkeyWin] = useState(false);
  const [lose, setLose] = useState(false);
  const [prize, setPrize] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [score, setScore] = useState(0);

  const { username, refreshSession, losses, email, balance } = useAuth() ?? {};

  useEffect(() => {
    if (isRunning) {
      const stopTimeout = setTimeout(() => {
        handleStop();
      }, 3000);
      return () => clearTimeout(stopTimeout);
    }
  }, [isRunning]);

  useEffect(() => {
    if (monkeyWin) {
      shootConfetti();
    }
  }, [monkeyWin]);

  const handleStart = () => {
    updateBalance(email, balance, losses, bet, refreshSession);
    setIsRunning(true);
    setWinner(false);
    setLose(false);
    setMaxWin(false);
    setMonkeyWin(false);
    setPrize(0);
    setHasStarted(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  let minWin = .25 * bet;
  let medWin = .60 * bet;
  let bigWin = 5 * bet;
  let hugeWin = 10 * bet;

  const handleResult = (wheels) => {
    const row1 = wheels.slice(0,3).map((wheel) => wheel.split('/').pop());
    const row2 = wheels.slice(3,6).map((wheel) => wheel.split('/').pop());
    const row3 = wheels.slice(6,9).map((wheel) => wheel.split('/').pop());
    const wheelsCount = wheels.reduce((acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    }, {});
    const maxWin = Object.keys(wheelsCount).filter(key => wheelsCount[key] >= 6);
    let itemWin ='';
    if (maxWin.length>0){
      itemWin = maxWin[0].split("/").pop();
    }
    const rows = [row1, row2, row3];
    const result1 = uniq(row1);
    const result2 = uniq(row2);
    const result3 = uniq(row3);
    const results = [result1, result2, result3];
    let tempPrize = 0;

    if (itemWin=='monkey.avif'){
      tempPrize += hugeWin;
      setMonkeyWin(true);
      setPrize(tempPrize);
      setScore((prevScore) => {
        const newScore = prevScore+tempPrize;
        updateScore(newScore, username, 'Slots', refreshSession());
        return newScore;
      });
      updateBalance(email, balance, losses, tempPrize*-1, refreshSession);
      return;
    }else if (maxWin.length > 0){
      tempPrize += bigWin;
      setMaxWin(true);
      setPrize(tempPrize);
      setScore((prevScore) => {
        const newScore = prevScore+tempPrize;
        updateScore(newScore, username, 'Slots', refreshSession());
        return newScore;
      });
      updateBalance(email, balance, losses, tempPrize*-1, refreshSession);
      return;
    }
    for (let i = 0;i < results.length;i++){
      if (results[i].length === 1){
        tempPrize += medWin;
      }
      if (rows[i][0]===rows[i][1]){
        tempPrize += minWin;
      }
      if (rows[i][1]===rows[i][2]){
        tempPrize += minWin;
      }
    }
    for (let i=0;i<rows.length-1;i++){
      if (rows[i][0]===rows[i+1][0]){
        tempPrize += minWin;
      }
      if (rows[i][1]===rows[i+1][1]){
        tempPrize += minWin;
      }
      if (rows[i][2]===rows[i+1][2]){
        tempPrize += minWin;
      }
    }  
    for (let i=0;i<rows.length;i++){
      if (rows[0][i]===rows[1][i] && rows[1][i]===rows[2][i]){
        tempPrize += medWin;
      }
    }
    if (tempPrize > 0) {
      setWinner(true);
    }else{
      setLose(true);
    }
    if (tempPrize < bet){
      const newLoss = (losses + (bet-tempPrize));
      updateLosses(newLoss, username, refreshSession);
    }
    setPrize(tempPrize);
    setScore((prevScore) => {
      const newScore = prevScore+tempPrize;
      updateScore(newScore, username, 'Slots', refreshSession());
      return newScore;
    });
    updateBalance(email, balance, losses, tempPrize*-1, refreshSession);
  };

  return (
    <>
      <h1 className='title'>The Crazy Monkey!</h1>
      <Spinner spin={isRunning} onStop={handleResult} started={hasStarted}/>
      <div className='buttons'>
        <button id='button' onClick={handleStart} disabled={isRunning}>
          Start
        </button>
      </div>
      <div data-testid="prize">
        {monkeyWin && <div id='winner'>CRAAZYYYYY MONKEYYYSSSS</div>}
        {maxWin && <div id='winner'>🎊🎊🎊  BIG WIN!!!  🎊🎊🎊</div>}
        {winner && <div id='winner'>You win!</div>}
        {(winner || monkeyWin || maxWin) && <div id='winner'>Your prize: ${prize}.00!</div>}
        {lose && <div id='loser'>You lose</div>}
      </div>
    </>
  );
};


//Source code: https://github.com/chgasparoto/react-slot-machine
          
export default SlotMachine;
