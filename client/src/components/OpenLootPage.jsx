import "../styles/lootboxes.css";
import BackButton from "./common/BackButton";
import { useEffect, useState } from "react";

export default function OpenLoot() {
  return (
    <div>
      <BackButton route="/lootbox"/>
      <h1>Individual Loot Box!</h1>
    </div>
  );
}
