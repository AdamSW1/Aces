import "../../styles/lootboxes.css";
import { useEffect } from "react";
import GameInfo from "../common/GameInfo";
import BackButton from "../common/BackButton";
import LootBox from "./lootBox";
import { useAuth } from "../../hooks/useAuth";
import cheaperBox from '../../assets/lessExpenBox.webp';
import expensiveBox from '../../assets/moreExpenBox.avif';

/**
 * Displays all the lootboxes
 * @returns a grid of the lootboxes
 */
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
          <LootBox key={id} type={box.type} id={id} image={cheaperBox} price={box.price} name={box.name}/>
        ))}

        {shoesBox.map((box, id) => (
          <LootBox key={id} type={box.type} id={id} image={expensiveBox} price={box.price} name={box.name}/>
        ))}
      </div>
    </div>
  );
}
