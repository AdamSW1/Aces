import { useState, useEffect, Suspense, lazy } from "react";
import fetchInfo from "./utils/request_utils";
import { useTranslation } from "react-i18next";

const LeaderboardContent = lazy(() => import("./LeaderboardContent"));

export default function Leaderboard(props) {
  const { t } = useTranslation();
  const [fetchedData, setFetchedData] = useState([]);
  const [isMainPage, setIsMainPage] = useState();
  const [isToggled, setIsToggled] = useState(false);

  useEffect(() => {
    if (props.gameName) {
      (async () => {
        if (props.gameName === "home") {
          setIsMainPage(true);
          const biggestLosers = await fetchInfo("/api/leaderboard");
          if (biggestLosers != null) {
            setFetchedData(biggestLosers);
          }
        } else {
          setIsMainPage(false);
          const gameInfo = await fetchInfo(`/api/game/${props.gameName}`);
          const biggestWinners = await fetchInfo(
            `/api/leaderboard/${gameInfo.gameData[0]._id}`
          );
          if (biggestWinners != null) {
            setFetchedData(biggestWinners);
          }
        }
      })();
    }
  }, [props.gameName]);

  if (isToggled) {
    return (
      <>
        <Suspense fallback={<p id="loading">{t("leaderboard.loading")}</p>}>
          <LeaderboardContent
            secondColumn={props.secondColumn}
            isMainPage={isMainPage}
            fetchedData={fetchedData}
          />
        </Suspense>
        <button
          id="toggle-leaderboard"
          type="button"
          onClick={() => setIsToggled(false)}
        >
          {t("leaderboard.toggle")}
        </button>
      </>
    );
  } else {
    return (
      <button
        id="toggle-leaderboard"
        type="button"
        onClick={() => setIsToggled(true)}
      >
        {t("leaderboard.toggle")}
      </button>
    );
  }
}