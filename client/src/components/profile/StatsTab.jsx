import { Box, Card, Typography, CardContent } from "@mui/material";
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

  useEffect(() => {
      /**
       * Updates the text color, inverse text color, and background color based on 
       * the current CSS custom properties from the document's root style
       * This function retrieves the values of `--text-colour`, `--inverse-text-colour`, 
       * and `--333`, and updates the component's state with these values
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
    }, [ userId, username]);
  return (
  <Box>
    <Card 
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "transparent",
        p: 2,
      }}>
        <Box
          display="flex"
          justifyContent="center"
          width="100%"
          sx={{
            ml: 4,
            backgroundColor: inverseTextColor,
            borderRadius: "12px",
            p: 2,
        }}>
          <Typography color={textColor} variant="h2" sx={{ ml: 3 }}>
            {username}&apos;s {t ("profile.statsTab")}
          </Typography>
        </Box>

        <CardContent>
          <Box
            sx={{
              ml: 4,
              backgroundColor: inverseTextColor,
              borderRadius: "12px",
              p: 3,
              display: "flex", 
              justifyContent: "space-around", 
              alignItems: "flex-start",
              width: "calc(100% - 32px)",
            }}
            mt={2}>
              {winnings == null ?
                <Box display="flex" flexDirection="column" alignItems="center" minWidth="33%">
                  <Typography 
                    color={highlightColor}
                    variant="h6"
                    sx={{
                      mt: 1,
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      minWidth: "250px",
                    }}>
                    {t("stats.nowins")}
                  </Typography>
                </Box> 
                :
                <Box display="flex" flexDirection="column" alignItems="center" minWidth="33%">
                  <Typography 
                    color={highlightColor}
                    variant="h6"
                    sx={{
                      mt: 1,
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "250px",
                    }}>
                    {t("stats.won")}:  
                  </Typography>
                  {winnings.map((winning, index)=>(
                    <Box
                      key={index}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      width="80%"
                      minWidth="200px" 
                      px={2} 
                    >
                      <Typography
                        color={highlightColor}
                        variant="h6"
                        sx={{
                          mt: 1,
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "250px",
                        }}
                      >
                        {winning.gameName}:
                      </Typography>
                      <Typography
                        color={highlightColor}
                        variant="h6"
                        sx={{
                          mt: 1,
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        ${winning.winnings}
                      </Typography>
                    </Box>
                  ))}
                  <Box 
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    width="80%"
                    minWidth="200px" 
                    px={2} >
                    <Typography color={highlightColor}
                      variant="h6"
                      sx={{
                        mt: 1,
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}>
                        {t("stats.totalWin")}:
                    </Typography>
                    <Typography color={highlightColor}
                      variant="h6"
                      sx={{
                        mt: 1,
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}>
                        ${totalWin}
                    </Typography>
                  </Box>
                </Box>
                }

              {lootbox == null ?
                <Box display="flex" flexDirection="column" alignItems="center" minWidth="33%">
                  <Typography 
                    color={highlightColor}
                    variant="h6"
                    sx={{
                      mt: 1,
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      minWidth: "250px",
                    }}>
                    {t("stats.nobox")}
                  </Typography>
                </Box> 
                :
                <Box display="flex" flexDirection="column" alignItems="center" minWidth="33%">
                  <Typography 
                    color={highlightColor}
                    variant="h6"
                    sx={{
                      mt: 1,
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      minWidth: "250px",
                    }}>
                    {t("stats.lootbox")} {t("profile.statsTab")}:  
                  </Typography>
                  {lootbox.map((box, index)=>(
                    <Box key={index} width="80%">
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        width="100%"
                        px={2} 
                      >
                        <Typography
                          color={highlightColor}
                          variant="h6"
                          sx={{
                            mt: 1,
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: "250px",
                            textAlign: "left"
                          }}
                        >
                          {t("stats.cases")}:
                        </Typography>
                        <Typography
                          color={highlightColor}
                          variant="h6"
                          sx={{
                            mt: 1,
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            textAlign: "right"
                          }}
                        >
                          {box.casesOpened}
                        </Typography>
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        width="100%"
                        px={2} 
                      >
                      <Typography
                        color={highlightColor}
                        variant="h6"
                        sx={{
                          mt: 1,
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "250px",
                          textAlign: "left"
                        }}
                      >
                        {t("stats.item")}:
                      </Typography>
                      <Typography
                        color={highlightColor}
                        variant="h6"
                        sx={{
                          mt: 1,
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          textAlign: "right"
                        }}
                      >
                        ${box.valueWon}
                      </Typography>
                    </Box>
                    <Box
                    
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    width="100%"
                    px={2} 
                  >
                    <Typography
                      color={highlightColor}
                      variant="h6"
                      sx={{
                        mt: 1,
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        maxWidth: "250px",
                        textAlign: "left"
                      }}
                    >
                      {t("stats.losses")}:
                    </Typography>
                    <Typography
                      color={highlightColor}
                      variant="h6"
                      sx={{
                        mt: 1,
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        textAlign: "right"
                      }}
                    >
                      ${box.valueLost}
                    </Typography>
                  </Box>
                </Box>
                  ))}
                </Box>
              }

              <Box display="flex" flexDirection="column" alignItems="center" minWidth='33%'>
                <Typography
                  color={highlightColor}
                  variant="h6"
                  sx={{
                    mt: 1,
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: "250px",
                  }}
                >
                  {t("stats.lost")}:
                </Typography>

                <Typography
                  color={highlightColor}
                  variant="h6"
                  sx={{
                    mt: 1,
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: "250px",
                  }}
                >
                  ${losses}
                </Typography>
              </Box>
            </Box>
            {winnings && 
            <Box display="flex" flexDirection="column" alignItems="center">
              <Typography 
                  color={highlightColor}
                  variant="h6"
                  sx={{
                    mt: 1,
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: "250px",
                  }}>
                {t("stats.statistics")} {game.gameName}!
              </Typography>
            </Box>
            }
        </CardContent>
    </Card>
  </Box>
  );
}
