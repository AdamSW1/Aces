import { useTranslation } from "react-i18next";

export default function LeaderboardContent(props) {
  const { t } = useTranslation();

  function getPodiumClassName(index) {
    if (index > 2) {
      return "";
    }
    return ["gold", "silver", "bronze"][index] || "";
  }

  // Determine if it's "Money Won" or "Money Lost" and translate it
  const secondColumnTitle =
    props.secondColumn === "Money Won"
      ? t("leaderboard.moneyWon")
      : t("leaderboard.moneyLost");

  return (
    <>
      <table>
        <thead>
          <tr id="table-headers">
            <td>{t("leaderboard.username")}</td>
            <td>{secondColumnTitle}</td>
          </tr>
        </thead>
        <tbody>
          {props.fetchedData.leaderboardData?.map((data, index) => (
            <tr
              key={props.isMainPage ? data._id : data.winnings._id}
              className={`leaderboard-entry ${getPodiumClassName(index)}`}
            >
              <td>{props.isMainPage ? data.name : data.username}</td>
              <td>
                {props.isMainPage
                  ? new Intl.NumberFormat().format(data.losses)
                  : new Intl.NumberFormat().format(data.winnings.winning)}
                $
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}