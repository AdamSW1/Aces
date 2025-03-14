import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function OpenLoot() {
  const { id } = useParams();
  const { lootBoxesData } = useAuth() ?? {};
  const lootBox = lootBoxesData.find(box => box.id === Number(id));
  console.log(lootBox);
  return (
    <div>
      <BackButton route="/lootbox"/>
      <h1>Individual Loot Box!</h1>
    </div>
  );
}
