import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function OpenLoot() {
  const { id } = useParams();
  const { watchesBox, shoesBox } = useAuth() ?? {};
  const watchBox = watchesBox.find(box => box.id === Number(id));
  const shoeBox = shoesBox.find(box => box.id === Number(id));
  console.log(watchBox);
  let boxToShow; 
  if (watchBox){
    boxToShow = watchBox;
  }else{
    boxToShow = shoeBox;
  }
  // console.log(shoeBox);
  return (
    <div>
      
      <BackButton route="/lootboxes"/>
      <h1>Individual Loot Box!</h1>
      {/* {boxToShow.items.map((item, index) => (
        <img className="itemImage" key={index} src={item.images} alt="Lootbox item" />
      ))} */}
    </div>
  );
}
