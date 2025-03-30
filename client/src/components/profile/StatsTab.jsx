import { Box, Card, Typography, CardContent, useMediaQuery } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import fetchInfo from "../utils/request_utils";
import { useTranslation } from "react-i18next";

/**
 * This page is going to be for the stats of the user
 * @returns {React.JSX.Element} - Stats tab, the tab displaying all of the users stats, winnings, lootbox stats, and losses
 */
export default function StatsTab() {
  const { t } = useTranslation();
  const [winnings, setWinnings] = useState(null);
  const [highlightColor, setHighlightColor] = useState("yellow");
  const [game, setGame] = useState([]);
  const [textColor, setTextColor] = useState("white");
  const [inverseTextColor, setInverseTextColor] = useState("black");
  const [totalWin, setTotalWins] = useState(0);
  const [lootbox, setLootBox] = useState(null);
  const { losses, username, userId } = useAuth();
  const isMobile = useMediaQuery('(max-width:600px)');

  useEffect(() => {
    /**
     * Updates the text color, inverse text color, and background color based on 
     * the current CSS custom properties from the document's root style
     */
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const themeColor = rootStyle
        .getPropertyValue("--highlight-colour-text")
        .trim();
      const textColor = rootStyle.getPropertyValue("--text-colour").trim();
      setHighlightColor(themeColor);
      setTextColor(textColor);
      const invertTextColor = rootStyle
        .getPropertyValue("--inverse-text-colour")
        .trim();
      setInverseTextColor(invertTextColor);
    };
    window.addEventListener("themeChange", updateColor);
    updateColor();
    return () => {
      window.removeEventListener("themeChange", updateColor);
    };
  }, []);
 
  useEffect(() => {
    (async () => {
      const data = await fetchInfo(`/api/winnings/${username}`);
      if (data.winnings.length > 0) {
        const games = await Promise.all(
          data.winnings.map(async (win) => {
            const gameInfo = await fetchInfo(`/api/game/id/${win.gameId}`);
            return {
              gameName: gameInfo.gameData[0].name,
              winnings: win.winning,
            };
          })
        );
        games.sort((a, b) => b.winnings - a.winnings);
        const wins = games.reduce((sum, game) => sum + game.winnings, 0);
        setTotalWins(wins);
        setWinnings(games);
        setGame(games[0]);
      }
    })();
  }, [username]);

  useEffect(() => {
    (async () => {
      const data = await fetchInfo(`/api/lootbox/${userId}`);
      if (data.lootbox.length > 0) {
        setLootBox(data.lootbox);
      }
    })();
  }, [userId, username]);

  /**
   *  Stat section component for reusability
   */ 
  const StatSection = ({ title, children, width = "33%" }) => (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      width={isMobile ? "100%" : width}
      mb={isMobile ? 3 : 0}
    >
      <Typography 
        color={highlightColor}
        variant={isMobile ? "subtitle1" : "h6"}
        sx={{
          mb: 2,
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        {title}
      </Typography>
      {children}
    </Box>
  );

  /**
   * /Stat item component for reusability
   */
  const StatItem = ({ label, value }) => (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      width="100%"
      minWidth={isMobile ? "100%" : "200px"}
      px={2}
      mb={1}
    >
      <Typography
        color={highlightColor}
        variant={isMobile ? "body1" : "h6"}
        sx={{
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          maxWidth: "60%",
        }}
      >
        {label}:
      </Typography>
      <Typography
        color={highlightColor}
        variant={isMobile ? "body1" : "h6"}
        sx={{
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          fontWeight: "bold",
        }}
      >
        {value}
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ px: isMobile ? 1 : 2 }}>
      <Card 
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundColor: "transparent",
          p: isMobile ? 1 : 2,
        }}
      >
        <Box
          display="flex"
          justifyContent="center"
          width="100%"
          sx={{
            ml: isMobile ? 0 : 4,
            backgroundColor: inverseTextColor,
            borderRadius: "12px",
            p: isMobile ? 1 : 2,
          }}
        >
          <Typography 
            color={textColor} 
            variant={isMobile ? "h5" : "h2"} 
            sx={{ 
              ml: isMobile ? 0 : 3,
              textAlign: "center" 
            }}
          >
            {username}&apos;s {t("profile.statsTab")}
          </Typography>
        </Box>

        <CardContent sx={{ p: isMobile ? 1 : 3 }}>
          <Box
            sx={{
              ml: isMobile ? 0 : 4,
              backgroundColor: inverseTextColor,
              borderRadius: "12px",
              p: isMobile ? 2 : 3,
              display: "flex", 
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-around", 
              alignItems: isMobile ? "center" : "flex-start",
              width: isMobile ? "100%" : "calc(100% - 32px)",
            }}
            mt={2}
          >
            {/* Winnings Section */}
            {winnings == null ? (
              <StatSection title={t("stats.nowins")} />
            ) : (
              <StatSection title={t("stats.won")}>
                {winnings.map((winning, index) => (
                  <StatItem 
                    key={index} 
                    label={winning.gameName} 
                    value={`$${winning.winnings}`} 
                  />
                ))}
                <StatItem 
                  label={t("stats.totalWin")} 
                  value={`$${totalWin}`} 
                />
              </StatSection>
            )}

            {/* Lootbox Section */}
            {lootbox == null ? (
              <StatSection title={t("stats.nobox")} />
            ) : (
              <StatSection title={`${t("stats.lootbox")} ${t("profile.statsTab")}`}>
                {lootbox.map((box, index) => (
                  <Box key={index} width="100%">
                    <StatItem 
                      label={t("stats.cases")} 
                      value={box.casesOpened} 
                    />
                    <StatItem 
                      label={t("stats.item")} 
                      value={`$${box.valueWon}`} 
                    />
                    <StatItem 
                      label={t("stats.losses")} 
                      value={`$${box.valueLost}`} 
                    />
                  </Box>
                ))}
              </StatSection>
            )}

            {/* Losses Section */}
            <StatSection title={t("stats.lost")}>
              <Typography
                color={highlightColor}
                variant={isMobile ? "h5" : "h4"}
                sx={{
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                ${losses}
              </Typography>
            </StatSection>
          </Box>
          
          {/* Game statistics footer */}
          {game.gameName && (
            <Box 
              display="flex" 
              flexDirection="column" 
              alignItems="center"
              mt={3}
              p={2}
              sx={{
                backgroundColor: inverseTextColor,
                borderRadius: "12px",
                mx: isMobile ? 0 : 4,
              }}
            >
              <Typography 
                color={highlightColor}
                variant={isMobile ? "subtitle1" : "h6"}
                sx={{ textAlign: "center" }}
              >
                {t("stats.statistics")} {game.gameName}!
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}