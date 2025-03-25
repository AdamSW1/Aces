import "../../styles/lootboxes.css";
import BackButton from "../common/BackButton";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import RoulettePro from 'react-roulette-pro';
import 'react-roulette-pro/dist/index.css';
import defaultBox from '../../assets/defaultLootBox.webp';
import GameInfo from "../common/GameInfo";
import { updateLosses, addToInventory } from "../utils/update_utils.mjs";
import { updateBalance } from "../utils/betting_utils.mjs";

/**
 * Displays the screen of opening a lootbox and handles all logic
 * @returns lootbox opening ui
 */
export default function OpenLoot() {
  const { id, type } = useParams();
  const { watchesBox, shoesBox, refreshSession, losses, email, balance, username } = useAuth() ?? {};
  const [start, setStart] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState(null);
  const [prizeList, setPrizeList] = useState([]);
  const [formattedItems, setFormattedItems] = useState([]);
  const [boxToShow, setBoxToShow] = useState(null);
  const [lootBoxRules, setLootBoxRules] = useState();
  const [isDisplayed, setIsDisplayed] = useState(false);

  useEffect(() => {
    const watchBox = watchesBox.find(box => box.id === Number(id));
    const shoeBox = shoesBox.find(box => box.id === Number(id));
    let boxTypeToShow;
    if (type==="watches"){
      boxTypeToShow = watchBox;
    }else{
      boxTypeToShow = shoeBox;
    }
    setBoxToShow(boxTypeToShow);
    setLootBoxRules((
      <div>
        <h1 className="infoTabLoot">LootBoxes information</h1>
        <br />
        This page offers multiple lootboxes ranging many prices.
        <br /><br />
        This box contains {boxTypeToShow.items.length} {type} varying in value. 
        <br /><br />
        The value of this box is ${boxTypeToShow.price}, which is the average value of all items in this box.
        <br /><br />
        Every time you click the start button, {boxTypeToShow.price} will be deducted from your account.
        <br/><br />
        Once you have won an item, you can either sell it back to us for 80% of the value, or add it to your inventory!
      </div>
    ));

    const formatted = boxTypeToShow.items.map(item => ({
      ...item,
      image: item.images?.[0] || defaultBox,
      text: `$${item.price}`
    }));
    setFormattedItems(formatted);
    const reproductionArray = (array = [], length = 0) => [
      ...Array(length)
        .fill('_')
        .map(() => array[Math.floor(Math.random() * array.length)]),
    ];
  
    const reproducedPrizeList = [
      ...formatted,
      ...reproductionArray(formatted, formatted.length * 3),
      ...formatted,
      ...reproductionArray(formatted, formatted.length),
    ];
  
    const generateId = () =>
      `${Date.now().toString(36)}-${Math.random().toString(36).substring(2)}`;
  
      const list = reproducedPrizeList.map((prize) => ({
      ...prize,
      id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : generateId(),
    }));

    setPrizeList(list);
  }, [formattedItems, id, shoesBox, type, watchesBox]);

  const handleStart = () => {
    updateBalance(email, balance, boxToShow.price, refreshSession);
    const randomIndex = Math.floor(Math.random() * prizeList.length); 
    console.log("The index is: " + randomIndex);
    console.log("Should land on: " + prizeList[randomIndex].name);
    console.log(prizeList);
    console.log(formattedItems);
    setPrizeIndex(randomIndex);
    setStart(false); 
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
    if (prize < boxToShow.price){
      updateLosses((losses + (boxToShow.price-prize)), email, refreshSession);
    }
    if (action==="sell"){
      updateBalance(email, balance, ((prize*.80)*-1).toFixed(2), refreshSession);
    }else if(action==="add"){
      addToInventory(email, name, username, refreshSession);
      
    }
  };

  /**
   * displays the item info that you won
   * @returns a popup with an image, name, price and two buttons with actions
   */
  function ShowPrize() {
    const safePrizeIndex = prizeIndex % formattedItems.length; 
    console.log("The index is: " + prizeIndex);
    console.log("Safe index: " + safePrizeIndex);
    console.log(prizeList);
    console.log(formattedItems);
    const prize = prizeList[prizeIndex];
    return (
      <>
        <img src={prize.image} alt="prize image" className="popupImage"/>
        <h3>{prize.name}</h3>
        <br></br>
        <h3>Worth: ${prize.price}</h3>
        <div id="lootButtons">
          <button className="lootButton" onClick={()=>handleClick(prize.price, "sell", prize._id)}>Sell to Us for 80% value! ({(prize.price*.80).toFixed(2)})</button>
          <button className="lootButton" onClick={()=>handleClick(prize.price, "add", prize._id)}>Add to Inventory!</button>
        </div>
      </>
    );
  }

  if (boxToShow != null){
  return (
    <div id="lootBoxesInd"> 
      <section className="topLoot">
              <div className="back">
                <BackButton route="/lootboxes"/>
              </div>
              <h1 className="titleLoot">Open Your Lootbox!</h1>
              
              <div className="infoLoot">
                <GameInfo rules={lootBoxRules }/>
              </div>
      </section>
      <p id="displayPriceBox">${boxToShow.price} Per Spin!</p>
      <div className="lootBoxDiv">
        <RoulettePro
          prizes={prizeList}
          prizeIndex={prizeIndex}
          start={start}
          onPrizeDefined={handleClick}
          defaultDesignOptions={{ prizesWithText: true }}
          options={{stopInCenter: true}}
        />
      </div>
      <div className="startBoxSpin">
        <button className="lootButton" onClick={() => handleStart()}>Start</button>
      </div>

      {isDisplayed &&
        <section id="rules">
          <ShowPrize/>
        </section>
      }
    </div>
  );
}
}
