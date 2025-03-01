import "../styles/main.css";
import '../styles/slots.css';
import SlotMachine from "./SlotMachine";
import monkeyGif from '../assets/slots/giphy.gif';
import GameInfo from "./common/GameInfo";

export default function Slots(){

  const slotsRules = (
    <div>
      <strong>Objective:</strong> Press the start button to activate the slots machine, and hope you hit the <strong>Jackpot!</strong>
      <br /><br />
      <strong>Prizing Chart</strong>
      <ul>
        <li>
          Small win: If any 2 of the same icon are touching sides, you win 20$!
        </li>
        <li>
          Medium Win: If any 3 of the same icon are in a row, you win 100$!
        </li>
        <li>
          Big Win: If any 6 of the same icon are on the board, you win 500$!!
        </li>
        <li>
          Crazy Monkey Win 🐵: if there are 6 monkey icons on the board, you win 1000$!!!
        </li>
      </ul>
    </div>
  );
  return (
    <main>
      <div className="side">
        <div className="prize-chart">
          <h3>Prize Chart</h3>
          <span>
            <p>6x monkeys</p> <p>$1000</p>
          </span>
          <span>
            <p>6x any icon</p><p>$500</p>
          </span>
          <span>
            <p>3x in a row </p><p>$100</p>
          </span>
          <span>
            <p>2x connected </p><p>$20</p>
          </span>
        </div>
      </div>
      <div className="slots">
        <SlotMachine/>
      </div>
      <div className="side">
        <GameInfo rules={slotsRules}/>
        <img src={monkeyGif} alt="My GIF" />  
      </div>
      
    </main>
  );
}