import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function OpenLoot() {
  const { id } = useParams();
  const { watchesBox, shoesBox } = useAuth() ?? {};
  const watchBox = watchesBox.find(box => box.id === Number(id));
  const shoeBox = shoesBox.find(box => box.id === Number(id));
  console.log(watchBox);
  // console.log(shoeBox);
  return (
    <div>
      <BackButton route="/lootboxes"/>
      <h1>Individual Loot Box!</h1>
    </div>
  );
}
