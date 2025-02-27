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
const NON_CONSEC_PRIZE = 10;

const SlotMachine = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [winner, setWinner] = useState(false);
  const [lose, setLose] = useState(false);
  const [prize, setPrize] = useState(0);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      handleStart();
    }, 5000);

    return () => clearTimeout(startTimeout);
  }, []);

  useEffect(() => {
    if (isRunning) {
      const stopTimeout = setTimeout(() => {
        handleStop();
      }, 10000);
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
    const row1 = wheels.splice(3,3).map((wheel) => wheel.split('/').pop());
    const row2 = wheels.splice(0,3).map((wheel) => wheel.split('/').pop());

    console.log(row1);
    console.log(row2);

    const result1 = uniq(row1);
    const result2 = uniq(row2);
    let tempPrize = 0

    if (result1.length === 1 || result2.length === 1) {
      console.log("1")

      setWinner(true);
      setLose(false);
      tempPrize += MAX_PRIZE;
    }

    if (row1[0] === row1[1] || row1[1] === row1[2] || row2[0] === row2[1] || row2[1] === row2[2] || row1[0] === row2[0] || row1[1] === row2[1] || row1[2] === row2[2]) {
      console.log("consec")

      setWinner(true);
      setLose(false);
      tempPrize += CONSEC_PRIZE;
    }

    setWinner(true);
    setLose(false);
    tempPrize += NON_CONSEC_PRIZE;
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
