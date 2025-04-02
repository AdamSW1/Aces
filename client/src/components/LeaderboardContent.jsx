import { useTranslation } from "react-i18next";

/**
 * LeaderboardContent component that displays leaderboard data in a table format
 * 
 * @component
 * @param {Object} props - The properties passed to the component
 * @param {Object} props.fetchedData - The data to display in the leaderboard
 * @param {Array} props.fetchedData.leaderboardData - The list of leaderboard entries
 * @param {boolean} props.isMainPage - Indicates whether the leaderboard is for the main page
 * @param {string} props.secondColumn - The label for the second column in the table
 * @returns {React.JSX.Element} The rendered leaderboard table
 */
export default function LeaderboardContent(props) {
  const { t } = useTranslation();

  /**
   * Returns a podium class name based on the index
   * 
   * @param {number} index - The index of the leaderboard entry
   * @returns {string} The podium class name ("gold", "silver", "bronze") or an empty string
   */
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