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
    const images = wheels.splice(2,3).map((wheel) => wheel.split('/').pop());
    const result = uniq(images);

    if (result.length === 3) {
      setWinner(false);
      setLose(true);
      setPrize(0);
      return;
    }

    if (result.length === 1) {
      setWinner(true);
      setLose(false);
      setPrize(MAX_PRIZE);
      return;
    }

    if (images[0] === images[1] || images[1] === images[2]) {
      setWinner(true);
      setLose(false);
      setPrize(CONSEC_PRIZE);
      return;
    }

    setWinner(true);
    setLose(false);
    setPrize(NON_CONSEC_PRIZE);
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

export default SlotMachine;
