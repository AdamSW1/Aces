import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import RoulettePro from 'react-roulette-pro';
import 'react-roulette-pro/dist/index.css';
import defaultBox from '../assets/defaultLootBox.webp';

export default function OpenLoot() {
  const { id } = useParams();
  const { watchesBox, shoesBox } = useAuth() ?? {};
  const [start, setStart] = useState(false);
  const watchBox = watchesBox.find(box => box.id === Number(id));
  const shoeBox = shoesBox.find(box => box.id === Number(id));
  
  let boxToShow; 
  if (shoesBox){
    boxToShow = shoeBox;
  }else{
    boxToShow = watchBox;
  }
  console.log(boxToShow);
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

  const handlePrizeDefined = (prize) => {
    console.log('🥳 Prize defined! 🥳', prize);
  };

  
  return (
    <div>
      
      <BackButton route="/lootboxes"/>
      <h1>Individual Loot Box!</h1>
      <div className="lootBoxDiv">
        <RoulettePro
          prizes={prizeList}
          prizeIndex={prizeIndex}
          start={start}
          onPrizeDefined={handlePrizeDefined}
          defaultDesignOptions={{ prizesWithText: true }}
        />
      </div>
      <button className="lootButton" onClick={handleStart}>Start</button>
    </div>
  );
}
