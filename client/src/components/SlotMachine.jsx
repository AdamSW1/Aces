import { useState, useEffect } from 'react';
import styled from 'styled-components';
import uniq from 'lodash/uniq';

import Spinner from './Spinner';

const Title = styled.h1`
  font-size: 35px;
`;

const Buttons = styled.div`
  margin: 10px auto;
`;

const Button = styled.button`
  font-size: 20px;
  margin: 0 10px;
  padding: 10px;
`;

const Winner = styled.div`
  margin: 20px auto;
  font-size: 25px;
  color: green;
`;

const Loser = styled.div`
  margin: 20px auto;
  font-size: 25px;
  color: red;
`;

const MAX_PRIZE = 100;
const CONSEC_PRIZE = 20;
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
    const row1 = wheels.splice(0,3).map((wheel) => wheel.split('/').pop());
    const row2 = wheels.splice(0,3).map((wheel) => wheel.split('/').pop());
    const rows = [row1, row2];
    const result1 = uniq(row1);
    const result2 = uniq(row2);
    const results = [result1, result2];
    let tempPrize = 0;

    for (let i = 0;i < results.length;i++){
      if (results[i].length === 1){
        tempPrize += MAX_PRIZE;
      }
      if (rows[i][0]===rows[i][1]){
        tempPrize += CONSEC_PRIZE;
      }
      if (rows[i][1]===rows[i][2]){
        tempPrize += CONSEC_PRIZE;
      } 
      
    }
    if (rows[0][0]===rows[1][0]){
      tempPrize += CONSEC_PRIZE;
    }   
    if (rows[0][1]===rows[1][1]){
      tempPrize += CONSEC_PRIZE;
    }
    if (rows[0][2]===rows[1][2]){
      tempPrize += CONSEC_PRIZE;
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
      <Title>React Slot Machine</Title>
      <Spinner spin={isRunning} onStop={handleResult} />
      <Buttons>
        <Button onClick={handleStart} disabled={isRunning}>
          Start
        </Button>
        <Button onClick={handleStop} disabled={!isRunning}>
          Stop
        </Button>
      </Buttons>
      <div data-testid="prize">
        {winner && <Winner>You win! Your prize: ${prize}.00</Winner>}
        {lose && <Loser>You lose</Loser>}
      </div>
    </>
  );
};


//Source code: https://github.com/chgasparoto/react-slot-machine
          
export default SlotMachine;
