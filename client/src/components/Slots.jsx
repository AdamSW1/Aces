import "../styles/main.css";
import '../styles/slots.css';
import SlotMachine from "./SlotMachine";
import monkeyGif from '../assets/slots/giphy.gif';
import GameInfo from "./common/GameInfo";

export default function Slots(){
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
        <GameInfo rules={"test"}/>
        <img src={monkeyGif} alt="My GIF" />  
      </div>
      
    </main>
  );
}