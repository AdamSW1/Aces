import "../../styles/main.css";
import '../../styles/slots.css';
import SlotMachine from "./SlotMachine";
const monkeyGif = 'https://acesblob.blob.core.windows.net/pfpblob/giphy.gif';
import GameInfo from "../common/GameInfo";
import BackButton from "../common/BackButton";
import { useState } from "react";
import { useTranslation } from "react-i18next";

/**
 * Create and display the slots page
 * @returns the entire slots page react code
 */
export default function Slots() {
  const { t } = useTranslation();
  const [bet, setBet] = useState(20);
  const [isRunning, setIsRunning] = useState(false);

  /**
   * Sets the amount of money the user bets
   * @param {Number} amount - Amount of money to bet
   */
  function handleClick(amount) {
    setBet(amount);
  }

  const slotsRules = (
    <div>
      <strong>{t("slots.objectiveTitle")}</strong> {t("slots.objective")}
      <br /><br />
      <strong>{t("slots.prizingChartTitle")}</strong>
      <ul>
        <li>{t("slots.smallWin")}</li>
        <li>{t("slots.mediumWin")}</li>
        <li>{t("slots.bigWin")}</li>
        <li>{t("slots.crazyMonkeyWin")}</li>
      </ul>
    </div>
  );

  return (
    <main id="slots-main">
      <BackButton route="/" />
      <div className="side">
        <div className="prize-chart">
          <h3>{t("slots.prizeChart")}</h3>
          <span>
            <p>{t("slots.monkeyWin")}</p> <p>${10 * bet}</p>
          </span>
          <span>
            <p>{t("slots.anyIconWin")}</p><p>${5 * bet}</p>
          </span>
          <span>
            <p>{t("slots.threeInRow")}</p><p>${0.6 * bet}</p>
          </span>
          <span>
            <p>{t("slots.twoConnected")}</p><p>${0.25 * bet}</p>
          </span>
        </div>
        <div className="prize-chart">
          {!isRunning ? (
            <>
              <h3>{t("slots.chooseBet")}</h3>
              <p className="bet">{t("slots.defaultBet")}: $20</p>
              <p className="bet">{t("slots.currentBet")}: ${bet}</p>
              <button className="chooseBet" onClick={() => handleClick(20)}>20$</button>
              <button className="chooseBet" onClick={() => handleClick(50)}>50$</button>
              <button className="chooseBet" onClick={() => handleClick(100)}>100$</button>
            </>
          ) : (
            <>
              <h3>{t("slots.cannotChangeBet")}</h3>
            </>
          )}
        </div>
      </div>
      <div className="slots">
        <SlotMachine bet={bet} isRunning={isRunning} setIsRunning={setIsRunning} />
      </div>
      <div className="side">
        <GameInfo rules={slotsRules} />
        <img id="monkey-gif" src={monkeyGif} alt={t("slots.gifAlt")} />
      </div>
    </main>
  );
}