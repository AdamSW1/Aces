import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import fetchInfo from "../utils/request_utils";
import { updateBalance, addBalance } from "../utils/betting_utils.mjs";
import { updateInventory } from "../utils/update_utils.mjs";

/**
 * ProfileTab component displays the user's profile information, inventory,
 * and the option to add balance. It allows the user to view featured items,
 * and sell items back for 80% of their value
 * @returns {React.JSX.Element} - The ProfileTab component
 */
export default function ProfileTab() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [highlightColor, setHighlightColor] = useState("yellow");
  const [textColor, setTextColor] = useState("white");
  const [selectedItem, setSelectedItem] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [featuredItems, setFeaturedItems] = useState([]);
  const [remainingItems, setRemainingItems] = useState([]);
  const { username, balance, picture, refreshSession, email } = useAuth();
  const [bgColor, setBgColor] = useState("#333");

  useEffect(() => {
    /**
     * Changes the theme of the page depending on CSS properties
     */
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const themeColor = rootStyle
        .getPropertyValue("--highlight-colour-text")
        .trim();
      const textColor = rootStyle.getPropertyValue("--text-colour").trim();
      setHighlightColor(themeColor);
      setTextColor(textColor);

      const bgColor = rootStyle.getPropertyValue("--333").trim();
      setBgColor(bgColor);
    };
    window.addEventListener("themeChange", updateColor);
    updateColor();
    return () => {
      window.removeEventListener("themeChange", updateColor);
    };
  }, []);

  /**
   * Handles and sets the selected item state
   * @param {String} item - The selected item
   */
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  /**
   * Makes selected item state null
   */
  const handleCloseDialog = () => {
    setSelectedItem(null);
  };

  useEffect(() => {
    /**
     * Fetches the user's inventory and item details from the API
     * @async
     * @function fetchData
     */
    const fetchData = async () => {
      try {
        const response = await fetchInfo(`/api/user/${username}`);
        const userInventory = response.userData[0]?.inventory || [];

        const itemDetailsPromises = userInventory.map(async (itemId) => {
          try {
            const itemResponse = await fetchInfo(`/api/items/id/${itemId}`);
            return itemResponse;
          } catch (error) {
            console.error("Error fetching item details:", error);
            return null;
          }
        });
        const fetchedItemDetails = await Promise.all(itemDetailsPromises);
        const validItems = fetchedItemDetails.filter((item) => item !== null);
        setInventory(validItems);
      } catch (error) {
        console.error("Could not fetch user data: ", error);
      }
    };

    fetchData();
  }, [username]);

  useEffect(() => {
    setFeaturedItems(inventory
      .sort((a, b) => (b.itemData[0]?.price || 0) - (a.itemData[0]?.price || 0))
      .slice(0, isMobile ? 1 : 3));
  }, [inventory, isMobile]);

  useEffect(() => {
    setRemainingItems(inventory.filter(
      (item) => !featuredItems.some((featured) => featured === item)
    ));
  }, [featuredItems, inventory]);

  return (
    <Box>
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
          flexDirection={isMobile ? "column" : "row"}
          alignItems="center"
          width="100%"
          sx={{
            ml: isMobile ? 0 : 4,
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            borderRadius: "12px",
            p: isMobile ? 1 : 2,
          }}
        >
          <Avatar
            src={picture}
            alt="Profile Image"
            sx={{
              width: isMobile ? 70 : 100,
              height: isMobile ? 70 : 100,
              color: highlightColor,
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
              },
              mb: isMobile ? 1 : 0,
            }}
          />
          <Typography 
            color={textColor} 
            variant={isMobile ? "h4" : "h2"}
            sx={{ 
              ml: isMobile ? 0 : 3,
              textAlign: isMobile ? "center" : "left",
              mb: isMobile ? 1 : 0 
            }}
          >
            {username}
          </Typography>

          <Box 
            sx={{ 
              display: "flex", 
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center", 
              ml: isMobile ? 0 : "auto",
              width: isMobile ? "100%" : "auto"
            }}
          >
            <Typography
              color="green"
              variant={isMobile ? "h5" : "h3"}
              sx={{ 
                mr: isMobile ? 0 : 1,
                pr: isMobile ? 0 : 4,
                textAlign: isMobile ? "center" : "right",
                mb: isMobile ? 1 : 0
              }}
            >
              {balance}$
            </Typography>
            <Button
              onClick={() => {
                addBalance(email, balance, 1000, refreshSession);
              }}
              variant="outlined"
              fullWidth
              sx={{
                maxWidth: isMobile ? "100%" : "200px",
                height: "50px",
                backgroundColor: bgColor,
                color: `${textColor}`,
                mr: isMobile ? 0 : 6
              }}
            >
              {t("settings.addBalanceButton")}
            </Button>
          </Box>
        </Box>

        <CardContent sx={{ p: isMobile ? 1 : 2 }}>
          <Box
            sx={{
              ml: isMobile ? 0 : 4,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              borderRadius: "12px",
              p: isMobile ? 2 : 3,
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-evenly",
              alignItems: "center",
              width: isMobile ? "100%" : "calc(100% - 32px)",
            }}
            mt={2}
          >
            {featuredItems.map((item, index) => (
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                key={index}
                sx={{ 
                  cursor: "pointer",
                  mb: isMobile && index < featuredItems.length - 1 ? 3 : 0
                }}
                onClick={() => handleItemClick(item)}
              >
                <Avatar
                  src={
                    item.itemData[0]?.images[0] ||
                    "https://acesblob.blob.core.windows.net/pfpblob/itemPlaceholder.webp"
                  }
                  alt={item.itemData[0]?.name || "Featured Item"}
                  sx={{
                    width: isMobile ? 150 : 200,
                    height: isMobile ? 150 : 200,
                    borderRadius: "8px",
                    transition: "transform 0.3s ease",
                    boxShadow: "0 0 20px rgb(140, 166, 57)",
                  }}
                />
                <Typography
                  color={highlightColor}
                  variant="h6"
                  sx={{
                    mt: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: isMobile ? '150px' : '250px',
                    fontSize: isMobile ? '0.9rem' : '1.25rem',
                  }}
                >
                  <Box display="flex" flexDirection="column" alignItems="center">
                    <div>{item.itemData[0].name}</div>
                    <div>{item.itemData[0].price + "$"}</div>
                  </Box>
                </Typography>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              ml: isMobile ? 0 : 4,
              mt: 4,
              maxHeight: isMobile ? "400px" : "600px",
              overflowY: "auto",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              borderRadius: "12px",
              p: isMobile ? 1 : 2,
              "&::-webkit-scrollbar": {
                width: "8px",
              },
              "&::-webkit-scrollbar-track": {
                background: "transparent",
              },
              "&::-webkit-scrollbar-thumb": {
                background: "#888",
                borderRadius: "4px",
              },
            }}
          >
            <Box
              display="flex"
              justifyContent="center"
              flexWrap="wrap"
              gap={isMobile ? 2 : 10}
            >
              {remainingItems.length > 0 || featuredItems.length > 0 ? (
                remainingItems.map((item, index) => {
                  const item_data = item.itemData[0];
                  const itemImage = item_data?.images[0];
                  const itemName = item_data?.name || `Item ${index + 1}`;
                  return (
                    <Box
                      key={index}
                      display="flex"
                      flexDirection="column"
                      alignItems="center"
                      sx={{ cursor: "pointer" }}
                      onClick={() => handleItemClick(item)}
                    >
                      <Avatar
                        src={
                          itemImage ||
                          "https://acesblob.blob.core.windows.net/pfpblob/itemPlaceholder.webp"
                        }
                        alt={itemName}
                        sx={{
                          width: isMobile ? 120 : 200,
                          height: isMobile ? 120 : 200,
                          border: "solid white 1px",
                          borderRadius: "4px",
                          opacity: 0.7,
                          transition: "opacity 0.3s ease",
                          "&:hover": {
                            opacity: 1,
                          },
                        }}
                      />
                    </Box>
                  );
                })
              ) : (
                <Typography color={textColor}>
                  {t("profiletab.no_items_in_inventory")}
                </Typography>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Dialog
        open={!!selectedItem}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            backgroundColor: "rgb(56, 56, 56)",
            textAlign: "center",
            color: "white",
            p: isMobile ? 2 : 3,
            borderRadius: "12px",
            m: isMobile ? 1 : 'auto',
            width: isMobile ? 'calc(100% - 32px)' : 'auto',
          },
        }}
      >
        {selectedItem && (
          <>
            <DialogTitle sx={{ 
              fontSize: isMobile ? "1.2rem" : "1.5rem", 
              fontWeight: "bold",
              p: isMobile ? 1 : 2
            }}>
              {selectedItem.itemData[0]?.name}
            </DialogTitle>
            <DialogContent sx={{ p: isMobile ? 1 : 2 }}>
              <Avatar
                src={
                  selectedItem.itemData[0]?.images[0] ||
                  "https://acesblob.blob.core.windows.net/pfpblob/itemPlaceholder.webp"
                }
                alt={selectedItem.itemData[0]?.name || "Item"}
                sx={{
                  width: isMobile ? 150 : 200,
                  height: isMobile ? 150 : 200,
                  mx: "auto",
                  mb: 2,
                  borderRadius: "4px",
                  border: "2px solid white",
                }}
              />
              <Typography variant={isMobile ? "body1" : "h6"}>
                {t("profiletab.item_value")}{selectedItem.itemData[0]?.price}
              </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  // Remove item from inventory array
                  const updatedInventory = inventory.filter(
                    (item) => item.itemData[0]._id !== selectedItem.itemData[0]._id
                  );
                  setInventory(updatedInventory);

                  updateBalance(
                    email,
                    balance,
                    selectedItem.itemData[0].price * 0.8 * -1,
                    refreshSession
                  );

                  updateInventory(updatedInventory, email, refreshSession);
                  setSelectedItem(null);
                }}
                sx={{ width: isMobile ? "80%" : "45%" }}
              >
                {isMobile 
                  ? t("profiletab.sell_to_us_for_80_percent")
                  : `${t("profiletab.sell_to_us_for_80_percent")} ($${(
                      selectedItem.itemData[0].price * 0.8
                    ).toFixed(2)})`
                }
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}