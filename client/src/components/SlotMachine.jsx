import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import uniq from 'lodash/uniq';
import '../styles/slotMachine.css'

import Spinner from './Spinner';

const shootConfetti = () => {
  var duration = 15 * 1000;
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  var interval = setInterval(function() {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);

  var scalar = 2;
  var unicorn = confetti.shapeFromText({ text: '🦄', scalar });

  var defaultsWithEmoji = {
    spread: 360,
    ticks: 60,
    gravity: 0,
    decay: 0.96,
    startVelocity: 20,
    shapes: [unicorn],
    scalar,
  };

  function shoot() {
    confetti({
      ...defaultsWithEmoji,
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
      shapes: ['circle'],
    });
  }

  setTimeout(shoot, 0);
  setTimeout(shoot, 100);
  setTimeout(shoot, 200);
};

const SlotMachine = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [winner, setWinner] = useState(false);
  const [maxWin, setMaxWin] = useState(false);
  const [monkeyWin, setMonkeyWin] = useState(false);
  const [lose, setLose] = useState(false);
  const [prize, setPrize] = useState(0);

  useEffect(() => {
    if (isRunning) {
      const stopTimeout = setTimeout(() => {
        handleStop();
      }, 6000);
      return () => clearTimeout(stopTimeout);
    }
  }, [isRunning]);

  useEffect(() => {
    if (monkeyWin) {
      shootConfetti();
    }
  }, [monkeyWin]);

  const handleStart = () => {
    setIsRunning(true);
    setWinner(false);
    setLose(false);
    setMaxWin(false);
    setMonkeyWin(false);
    setPrize(0);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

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
      tempPrize += 1000;
      setMonkeyWin(true);
      setPrize(tempPrize);
      return
    }else if (maxWin.length > 0){
      tempPrize += 200;
      setMaxWin(true);
      setPrize(tempPrize);
      return
    }

    for (let i = 0;i < results.length;i++){
      if (results[i].length === 1){
        tempPrize += 100;
      }
      if (rows[i][0]===rows[i][1]){
        tempPrize += 20;
      }
      if (rows[i][1]===rows[i][2]){
        tempPrize += 20;
      } 
      if (rows[i][2]===rows[i][3]){
        tempPrize += 20; 
      } 
    }
    for (let i=0;i<rows.length-1;i++){
      if (rows[i][0]===rows[i+1][0]){
        tempPrize += 20;
      }
      if (rows[i][1]===rows[i+1][1]){
        tempPrize += 20;
      }
      if (rows[i][2]===rows[i+1][2]){
        tempPrize += 20;
      }
    }  
    if (tempPrize > 0) {
      setWinner(true);
    }else{
      setLose(true);
    }
    
    setPrize(tempPrize);
  };

  return (
    <>
      <h1 className='title'>The Crazy Monkey!</h1>
      <Spinner spin={isRunning} onStop={handleResult} />
      <div className='buttons'>
        <button id='button' onClick={handleStart} disabled={isRunning}>
          Start
        </button>
        <button id='button' onClick={handleStop} disabled={!isRunning}>
          Stop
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
