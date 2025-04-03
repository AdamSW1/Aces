import "../../styles/lootboxes.css";
import { useEffect } from "react";
import GameInfo from "../common/GameInfo";
import BackButton from "../common/BackButton";
import LootBox from "./lootBox";
import { useAuth } from "../../hooks/useAuth";
const cheaperBox = "https://acesblob.blob.core.windows.net/pfpblob/lessExpenBox.webp";
const expensiveBox = "https://acesblob.blob.core.windows.net/pfpblob/moreExpenBox.avif";
import { useTranslation } from "react-i18next";

/**
 * Displays all the lootboxes
 * @returns a grid of the lootboxes
 */
export default function LootBoxes() {
  const { t } = useTranslation();
  const { fetchItems, makeBoxes, watchesBox, shoesBox, watches, shoes } =
    useAuth() ?? {};

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    if (watches.length > 0 && shoes.length > 0) {
      makeBoxes();
    }
  }, [watches, shoes]);

  const lootBoxRules = (
    <div>
      <h1 className="infoTabLoot">{t("lootBoxes.infoTabLoot")}</h1>
      <br />
      {t("lootBoxes.description")}
      <br />
      <br />
      {t("lootBoxes.itemCount")}
      <br />
      <br />
      {t("lootBoxes.valueInfo")}
    </div>
  );

  return (
    <div id="lootBoxes">
      <section className="topLoot">
        <div className="back">
          <BackButton route="/" label={t("lootBoxes.backButton")} />
        </div>
        <h1 className="titleLoot">{t("lootBoxes.title")}</h1>
        <div className="infoLoot">
          <GameInfo rules={lootBoxRules} />
        </div>
      </section>
      <div className="boxes">
        {watchesBox.map((box, id) => (
          <LootBox
            key={id}
            type={box.type}
            id={id}
            image={cheaperBox}
            price={box.price}
            name={t("lootBoxes.watchesBox")}
          />
        ))}

        {shoesBox.map((box, id) => (
          <LootBox
            key={id}
            type={box.type}
            id={id}
            image={expensiveBox}
            price={box.price}
            name={t("lootBoxes.shoesBox")}
          />
        ))}
      </div>
    </div>
  );
}
