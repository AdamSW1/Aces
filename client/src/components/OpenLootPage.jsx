import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function OpenLoot() {
  const { id } = useParams();
  const { watches, shoes, } = useAuth() ?? {};
  const lootBoxesData = [
    { id: 1, image: "./assets/lootbox.svg", items: ["Gold", "Sword", "Shield"] },
    { id: 2, image: "./assets/lootbox.svg", items: ["Potion", "Helmet", "Ring"] },
    { id: 3, image: "./assets/lootbox.svg", items: ["Bow", "Arrows", "Boots"] },
    { id: 4, image: "./assets/lootbox.svg", items: ["shoe", "foot", "sock"] },
    { id: 5, image: "./assets/lootbox.svg", items: ["shoe", "foot", "sock"] }
  ]; 
  const lootBox = lootBoxesData.find(box => box.id === Number(id));
  console.log(lootBox);
  return (
    <div>
      <BackButton route="/lootboxes"/>
      <h1>Individual Loot Box!</h1>
    </div>
  );
}
