import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import RoulettePro from 'react-roulette-pro';
import 'react-roulette-pro/dist/index.css';
import defaultBox from '../assets/defaultLootBox.webp';
import GameInfo from "./common/GameInfo";

export default function OpenLoot() {
  const { id, type } = useParams();
  const { watchesBox, shoesBox } = useAuth() ?? {};
  const [start, setStart] = useState(false);
  const watchBox = watchesBox.find(box => box.id === Number(id));
  const shoeBox = shoesBox.find(box => box.id === Number(id));
  let boxToShow; 
  if (type==="watch"){
    boxToShow = watchBox;
  }else{
    boxToShow = shoeBox;
  }
  const formattedItems = boxToShow.items.map(item => ({
    ...item,
    image: item.images?.[0] || defaultBox,
    text: `$${item.price}`
  }));

  const winPrizeIndex = 0;

  const reproductionArray = (array = [], length = 0) => [
    ...Array(length)
      .fill('_')
      .map(() => array[Math.floor(Math.random() * array.length)]),
  ];

  const reproducedPrizeList = [
    ...formattedItems,
    ...reproductionArray(formattedItems, formattedItems.length * 3),
    ...formattedItems,
    ...reproductionArray(formattedItems, formattedItems.length),
  ];

  const generateId = () =>
    `${Date.now().toString(36)}-${Math.random().toString(36).substring(2)}`;

    const prizeList = reproducedPrizeList.map((prize) => ({
    ...prize,
    id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : generateId(),
  }));

  const prizeIndex = formattedItems.length * 4 + winPrizeIndex;

  const handleStart = () => {
    setStart((prevState) => !prevState);
  };

  const handlePrizeDefined = () => {
    console.log('🥳 Prize defined! 🥳');
  };

  const lootBoxRules = (
    <div>
      <h1 className="infoTabLoot">LootBoxes information</h1>
      <br />
      This page offers multiple lootboxes ranging many prices.
      <br /><br />
      Each box contains 20 items varying in value and type. 
      <br /><br />
      The value of the items in a specific box depend on the value of the box itself.
    </div>
  );
  return (
    <div id="lootBoxesInd"> 
      <section className="topLoot">
              <div className="back">
                <BackButton route="/"/>
              </div>
              <h1 className="titleLoot">LootBoxes!</h1>
              <div className="infoLoot">
                <GameInfo rules={lootBoxRules }/>
              </div>
            </section>
      <div className="lootBoxDiv">
        <RoulettePro
          prizes={prizeList}
          prizeIndex={prizeIndex}
          start={start}
          onPrizeDefined={handlePrizeDefined}
          defaultDesignOptions={{ prizesWithText: true }}
        />
      </div>
      <div className="startBoxSpin">
        <button className="lootButton" onClick={handleStart}>Start</button>
      </div>
    </div>
  );
}
