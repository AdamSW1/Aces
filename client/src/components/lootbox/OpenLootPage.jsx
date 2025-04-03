import "../../styles/lootboxes.css";
import BackButton from "../common/BackButton";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import RoulettePro from "react-roulette-pro";
import "react-roulette-pro/dist/index.css";
const defaultBox = "https://acesblob.blob.core.windows.net/pfpblob/defaultLootBox.webp";
import GameInfo from "../common/GameInfo";
import { updateLosses, addToInventory, updateLootbox } from "../utils/update_utils.mjs";
import { updateBalance } from "../utils/betting_utils.mjs";
import { useTranslation } from "react-i18next";
import fetchInfo from "../utils/request_utils";
// import {io} from "socket.io-client";
/**
 * Displays the screen of opening a lootbox and handles all logic
 * @returns lootbox opening UI
 */
export default function OpenLoot() {
  const { t } = useTranslation();
  const { id, type } = useParams();
  const {
    watchesBox,
    shoesBox,
    refreshSession,
    losses,
    email,
    balance,
    username,
    userId
  } = useAuth() ?? {};
  const [start, setStart] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState(null);
  const [prizeList, setPrizeList] = useState([]);
  const [boxToShow, setBoxToShow] = useState(null);
  const [isDisplayed, setIsDisplayed] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [lootbox, setLootbox] = useState([]);
  // const socket = io();
  const watchBox = watchesBox.find((box) => box.id === Number(id));
  const shoeBox = shoesBox.find((box) => box.id === Number(id));
  
  let boxTypeToShow;
  if (type === "watches") {
    boxTypeToShow = watchBox;
  } else {
    boxTypeToShow = shoeBox;
  }

  const lootBoxRules = (
    <div>
      <h1 className="infoTabLoot">{t("openlootpage.lootboxInformation")}</h1>
      <br />
      {t("openlootpage.lootboxDescription")}
      <br />
      <br />
      {t("openlootpage.lootboxItems", { count: boxTypeToShow.items.length, type })}
      <br />
      <br />
      {t("openlootpage.lootboxValue", { price: boxTypeToShow.price })}
      <br />
      <br />
      {t("openlootpage.lootboxDeduction", { price: boxTypeToShow.price })}
      <br />
      <br />
      {t("openlootpage.lootboxOutcome")}
    </div>
  );

  useEffect(() => {
    setBoxToShow(boxTypeToShow);
    const formattedItems = boxTypeToShow.items.map((item) => ({
      ...item,
      image: item.images?.[0] || defaultBox,
      text: `$${item.price}`,
    }));

  /**
   * Creates a new array with a specified length
   * Each element in this array is randomly selected from the input array
   * 
   * @param {Array} array - The array from which to randomly pick elements
   * @param {number} length - The length of the new array to be created
   * @returns {Array} - A new array with random elements
   */
    const reproductionArray = (array = [], length = 0) => [
      ...Array(length)
        .fill("_")
        .map(() => array[Math.floor(Math.random() * array.length)]),
    ];

    const reproducedPrizeList = [
      ...formattedItems,
      ...reproductionArray(formattedItems, formattedItems.length * 3),
      ...formattedItems,
      ...reproductionArray(formattedItems, formattedItems.length),
    ];

  /**
   * Generates an ID based on the current timestamp and a random string
   * 
   * @returns {string} - A unique ID
   */
    const generateId = () => {
      `${Date.now().toString(36)}-${Math.random().toString(36).substring(2)}`;
    };

    const list = reproducedPrizeList.map((prize) => ({
      ...prize,
      id:
        typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : generateId(),
    }));

    setPrizeList(list);
  }, [boxTypeToShow, id, shoesBox, type, watchesBox]);

  useEffect(()=> {
    (async () => {
      const data = await fetchInfo(`/api/lootbox/${userId}`);
      if (data.lootbox.length > 0) {
        setLootbox(data.lootbox);
      }else {
        updateLootbox(0, username, 0, 0, refreshSession);
      }
    })();
  }, [refreshSession, userId, username]);

  /**
   * Handles the opening of the lootbox
   * Sets all related states
   * Updates the user balance
   */
  const handleStart = async () => {
    let data;
    if (lootbox.length === 0) {
      data = await fetchInfo(`/api/lootbox/${userId}`);
      setLootbox(data.lootbox);
      updateLootbox(data.lootbox[0].casesOpened + 1 || 1, username, data.lootbox[0].valueLost, data.lootbox[0].valueWon, refreshSession);
    }else{
      setLootbox(prevLootBoxes => prevLootBoxes.map(lootbox => ({
        ...lootbox, 
        casesOpened: lootbox.casesOpened + 1
      })));
      updateLootbox(lootbox[0].casesOpened + 1 || 1, username, lootbox[0].valueLost, lootbox[0].valueWon, refreshSession);
    }
    updateBalance(email, balance, boxToShow.price, refreshSession);
    const randomIndex = Math.floor(Math.random() * prizeList.length);
    setPrizeIndex(randomIndex);
    setStart(false);
    
    
    setIsRunning(true);
    setTimeout(() => {
      setStart(true);
    }, 100);
  };

  /**
   * this method handles click of buttons on the screen, can either show/hide the popup, sell the item, or add to inventory
   * @param {Number} prize value of item
   * @param {String} action what to do with item
   * @param {String} name of the item
   */
  const handleClick = (prize, action, name) => {
    setIsDisplayed(!isDisplayed);
    setIsRunning(false);
    if (prize !== undefined) {
      if (prize < Number(boxToShow.price)) {
        updateLosses(losses + (Number(boxToShow.price) - prize), email, refreshSession);
        setLootbox(prevLootBoxes => prevLootBoxes.map(lootbox => ({
          ...lootbox, 
          valueLost: lootbox.valueLost + (Number(boxToShow.price) - prize),
          valueWon: lootbox.valueWon + prize
        })));
        updateLootbox(lootbox[0].casesOpened, username, lootbox[0].valueLost + (Number(boxToShow.price) - prize), lootbox[0].valueWon + prize, refreshSession);
      }else{
        setLootbox(prevLootBoxes => prevLootBoxes.map(lootbox => ({
          ...lootbox, 
          valueWon: lootbox.valueWon + prize
        })));
        updateLootbox(lootbox[0].casesOpened, username, lootbox[0].valueLost, lootbox[0].valueWon + prize, refreshSession);
      }
    }
    if (action === "sell") {
      updateBalance(
        email,
        balance,
        (prize * 0.8 * -1).toFixed(2),
        refreshSession
      );
    } else if (action === "add") {
      addToInventory(email, name, username, refreshSession);
    }
  };


  /**
   * displays the item info that you won
   * @returns a popup with an image, name, price and two buttons with actions
   */
  function ShowPrize() {
    const prize = prizeList[prizeIndex];
    setIsRunning(false);
    // useEffect(() => {
    //   //this code emits messages to serverio for global messages. Works with the header component
    //   // const prizeMessage = `${username} won ${prize.name} worth ${prize.price}$`;
    //   // socket.emit("GlobalMessages", prizeMessage);
  
    //   setIsRunning(false); 
    // }, [prize]); 
    return (
      <>
        <img src={prize.image} alt="prize image" className="popupImage" />
        <h3>{prize.name}</h3>
        <br />
        <h3>{t("openlootpage.lootboxValue", { price: prize.price })}</h3>
        <div id="lootButtons">
          <button
            className="lootButton"
            onClick={() => handleClick(prize.price, "sell", prize._id)}
          >
            {t("openlootpage.sellButton", { value: (prize.price * 0.8).toFixed(2) })}
          </button>
          <button
            className="lootButton"
            onClick={() => handleClick(prize.price, "add", prize._id)}
          >
            {t("openlootpage.addButton")}
          </button>
        </div>
      </>
    );
  }

  if (boxToShow != null) {
    return (
      <div id="lootBoxesInd">
        <section className="topLoot">
          <div className="back">
            <BackButton route="/lootboxes" />
          </div>
          <h1 className="titleLoot">{t("openlootpage.lootBoxTitle")}</h1>

          <div className="infoLoot">
            <GameInfo rules={lootBoxRules} />
          </div>
        </section>
        <p id="displayPriceBox">{t("openlootpage.pricePerSpin", { boxPrice: boxToShow.price })}</p>
        <div className="lootBoxDiv">
          <RoulettePro
            prizes={prizeList}
            prizeIndex={prizeIndex}
            start={start}
            onPrizeDefined={handleClick}
            defaultDesignOptions={{ prizesWithText: true }}
            options={{ stopInCenter: true }}
          />
        </div>
        <div className="startBoxSpin">
          <button className="lootButton" onClick={() => handleStart()} disabled={isRunning || balance < boxToShow.price}>
            {t("openlootpage.startButton")}
          </button>
        </div>
        {balance < boxToShow.price &&
          <p>Not enough money!</p>
        }
        {isDisplayed && (
          <section id="rules">
            <ShowPrize />
          </section>
        )}
      </div>
    );
  }
}