import "../styles/lootboxes.css";
import { useEffect } from "react";
import GameInfo from "./common/GameInfo";
import BackButton from "./common/BackButton";
import LootBox from "./lootBox";
import { useAuth } from "./../hooks/useAuth";
import cheaperBox from '../assets/lessExpenBox.webp';
import expensiveBox from '../assets/moreExpenBox.avif';
import { updateBalance } from "./utils/betting_utils.mjs";


export default function LootBoxes() {
  const {fetchItems, makeBoxes, watchesBox, shoesBox, watches, shoes, balance, email, refreshSession } = useAuth() ?? {};
  useEffect(()=>{
    fetchItems();
  }, []);

  useEffect(() => {
    if (watches.length > 0 && shoes.length > 0) {
      makeBoxes();
    }
  }, [watches, shoes]);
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
  
  function handleClick(price){
    updateBalance(email, balance, price, refreshSession);
  }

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
        {watchesBox.map((box, id) => (
          <LootBox handleClick={() => handleClick(box.price)} key={id} type={box.type} id={id} image={cheaperBox} price={box.price} name={box.name}/>
        ))}

        {shoesBox.map((box, id) => (
          <LootBox handleClick={() => handleClick(box.price)} key={id} type={box.type} id={id} image={expensiveBox} price={box.price} name={box.name}/>
        ))}
      </div>
    </div>
  );
}
