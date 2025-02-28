import { useState, useEffect } from 'react';
import uniq from 'lodash/uniq';
import '../styles/slotMachine.css'

import Spinner from './Spinner';

const SlotMachine = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [winner, setWinner] = useState(false);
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

  const handleStart = () => {
    setIsRunning(true);
    setWinner(false);
    setLose(false);
    setPrize(0);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleResult = (wheels) => {
    const row1 = wheels.slice(0,3).map((wheel) => wheel.split('/').pop());
    const row2 = wheels.slice(3,6).map((wheel) => wheel.split('/').pop());
    const rows = [row1, row2];
    const result1 = uniq(row1);
    const result2 = uniq(row2);
    const results = [result1, result2];
    let tempPrize = 0;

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
      
    }
    if (rows[0][0]===rows[1][0]){
      tempPrize += 20;
    }   
    if (rows[0][1]===rows[1][1]){
      tempPrize += 20;
    }
    if (rows[0][2]===rows[1][2]){
      tempPrize += 20;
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
      <h1 className='title'>Crazy Monkey Slots!</h1>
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
        {winner && <div id='winner'>You win! Your prize: ${prize}.00</div>}
        {lose && <div id='loser'>You lose</div>}
      </div>
    </>
  );
};


//Source code: https://github.com/chgasparoto/react-slot-machine
          
export default SlotMachine;
