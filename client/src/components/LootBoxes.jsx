import "../styles/lootboxes.css";
import { useEffect } from "react";
import GameInfo from "./common/GameInfo";
import BackButton from "./common/BackButton";
import LootBox from "./lootBox";
import { useAuth } from "./../hooks/useAuth";


export default function LootBoxes() {
  const {fetchItems, makeBoxes, watchesBox, shoesBox, watches, shoes } = useAuth() ?? {};
  useEffect(()=>{
    fetchItems();
  }, []);

  useEffect(() => {
    if (watches.length > 0 && shoes.length > 0) {
      makeBoxes();
    }
  }, [watches, shoes]);
  console.log(watchesBox);
  console.log(shoesBox);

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
  const lootBoxesData = [
    { id: 1, image: "./assets/lootbox.svg", items: ["Gold", "Sword", "Shield"] },
    { id: 2, image: "./assets/lootbox.svg", items: ["Potion", "Helmet", "Ring"] },
    { id: 3, image: "./assets/lootbox.svg", items: ["Bow", "Arrows", "Boots"] },
    { id: 4, image: "./assets/lootbox.svg", items: ["shoe", "foot", "sock"] },
    { id: 5, image: "./assets/lootbox.svg", items: ["shoe", "foot", "sock"] }
  ];    
  return (
    <div id="lootBoxes">
      <section className="topLoot">
        <div className="back">
          <BackButton route="/"/>
        </div>
        <h1 className="titleLoot">LootBoxes!</h1>
        <div className="infoLoot">
          <GameInfo rules={lootBoxRules }/>
        </div>
      </section>
      <div className="boxes">
        {lootBoxesData.map((box) => (
          <LootBox key={box.id} id={box.id} image={box.image} />
        ))}
      </div>
      
    </div>
  );
}
