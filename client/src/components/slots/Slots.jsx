import "../../styles/main.css";
import '../../styles/slots.css';
import SlotMachine from "./SlotMachine";
import monkeyGif from '../../assets/slots/giphy.gif';
import GameInfo from "../common/GameInfo";
import BackButton from "../common/BackButton";
import { useState } from "react";

/**
 * Create and display the slots page
 * @returns the entire slots page react code
 */
export default function Slots(){
  const [bet, setBet] = useState(20);
  const [isRunning, setIsRunning] = useState(false);
  function handleClick(amount){
    setBet(amount);
  }
  const slotsRules = (
    <div>
      <strong>Objective:</strong> Press the start button to activate the slots machine, and hope you hit the <strong>Jackpot!</strong>
      <br /><br />
      <strong>Prizing Chart</strong>
      <ul>
        <li>
          Small win: If any 2 of the same icon are touching sides, you win .25x your bet!
        </li>
        <li>
          Medium Win: If any 3 of the same icon are in a row, you win .6x your bet!
        </li>
        <li>
          Big Win: If any 6 of the same icon are on the board, you win <strong>5x</strong> your bet!!
        </li>
        <li>
          Crazy Monkey Win 🐵: if there are 6 monkey icons on the board, you win <strong>10x</strong> your bet!!!
        </li>
      </ul>
    </div>
  );
  return (
    <main id="slots-main">
      <BackButton route="/"/>
      <div className="side">
        <div className="prize-chart">
          <h3>Prize Chart</h3>
          <span>
            <p>6x monkeys</p> <p>${10*bet}</p>
          </span>
          <span>
            <p>6x any icon</p><p>${5*bet}</p>
          </span>
          <span>
            <p>3x in a row </p><p>${.6*bet}</p>
          </span>
          <span>
            <p>2x connected </p><p>${.25*bet}</p>
          </span>
        </div>
        <div className="prize-chart">
        { !isRunning ? 
          <>
            <h3>Choose Bet</h3>
            <p className="bet">Default Bet: $20</p>
            <p className="bet">Current Bet: ${bet}</p>
            <button className="chooseBet" onClick={() => handleClick(20)}>
              20$
            </button>
            <button className="chooseBet" onClick={() => handleClick(50)}>
              50$
            </button>
            <button className="chooseBet" onClick={() => handleClick(100)}>
              100$
            </button>
          </> :
          <>
          <h3>Cant change bet while Slots is spinning!</h3>
          </>
        }
        </div>
      </div>
      <div className="slots">
        <SlotMachine bet={bet} isRunning={isRunning} setIsRunning={setIsRunning}/>
      </div>
      <div className="side">
        <GameInfo rules={slotsRules}/>
        <img id="monkey-gif" src={monkeyGif} alt="My GIF" />  
      </div>
      
    </main>
  );
}