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
} from "@mui/material";

import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import fetchInfo from "../utils/request_utils";
import { updateBalance } from "../utils/betting_utils.mjs";
import { updateInventory } from "../utils/update_utils.mjs";
export default function ProfileTab() {
  const [highlightColor, setHighlightColor] = useState("yellow");
  const [textColor, setTextColor] = useState("white");
  const [selectedItem, setSelectedItem] = useState(null);
  const [inventory, setInventory] = useState([]);
  const { username, balance, picture, refreshSession, email } = useAuth();

  useEffect(() => {
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const themeColor = rootStyle
        .getPropertyValue("--highlight-colour-text")
        .trim();
      const textColor = rootStyle.getPropertyValue("--text-colour").trim();
      setHighlightColor(themeColor);
      setTextColor(textColor);
    };
    window.addEventListener("themeChange", updateColor);
    updateColor();
    return () => {
      window.removeEventListener("themeChange", updateColor);
    };
  }, []);

  // Handle item click for dialog display
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  // Close dialog and clear selected item
  const handleCloseDialog = () => {
    setSelectedItem(null);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetchInfo(`/api/user/${username}`);
        const userInventory = response.userData[0]?.inventory || [];

        // Fetch each item by ID from the inventory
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

  // Get the top 3 expensive items from inventory
  const featuredItems = inventory
    .sort((a, b) => (b.itemData?.price || 0) - (a.itemData?.price || 0))
    .slice(0, 3);
  // Filter out the top 3 items from the inventory for the bottom section
  const remainingItems = inventory.filter(
    (item) => !featuredItems.some((featured) => featured === item)
  );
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
        }}
      >
        {/* Profile Image and Name */}
        <Box
          display="flex"
          alignItems="center"
          width="100%"
          sx={{
            ml: 4,
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            borderRadius: "12px",
            p: 2,
          }}
        >
          <Avatar
            src={picture}
            alt="Profile Image"
            sx={{
              width: 100,
              height: 100,
              color: highlightColor,
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
              },
            }}
          />
          <Typography color={textColor} variant="h2" sx={{ ml: 3 }}>
            {username}
          </Typography>
          <Typography
            color="green"
            variant="h3"
            sx={{ ml: "auto", mr: 4, pr: 16 }}
          >
            {balance}$
          </Typography>
        </Box>

        <CardContent>
          {/* Featured Showcase Items */}
          <Box
            sx={{
              ml: 4,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              borderRadius: "12px",
              p: 3,
              display: "flex",
              justifyContent: "space-evenly",
              alignItems: "center",
              width: "calc(100% - 32px)",
            }}
            mt={2}
          >
            {featuredItems.map((item, index) => (
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                key={index}
                sx={{ cursor: "pointer" }}
                onClick={() => handleItemClick(item)}
              >
                <Avatar
                  src={
                    item.itemData?.images[0] ||
                    "../../../public/assets/itemPlaceHolder.webp"
                  }
                  alt={item.itemData?.name || "Featured Item"}
                  sx={{
                    width: 200,
                    height: 200,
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
                    maxWidth: '250px'  
                  }}
                >
                  <Box display="flex" flexDirection="column">
                    <div>{item.itemData.name}</div>
                    <div>{item.itemData.price + "$"}</div>
                  </Box>
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Scrollable Items List from User Inventory excluding the top 3 */}
          <Box
            sx={{
              ml: 4,
              mt: 4,
              maxHeight: "600px",
              overflowY: "auto",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              borderRadius: "12px",
              p: 2,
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
              gap={10}
            >
              {remainingItems.length > 0 || featuredItems.length > 0 ? (
                remainingItems.map((item, index) => {
                  const itemData = item.itemData;
                  const itemImage = itemData?.images[0];
                  const itemName = itemData?.name || `Item ${index + 1}`;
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
                          "../../../public/assets/itemPlaceHolder.webp"
                        } //  if no image exists
                        alt={itemName}
                        sx={{
                          width: 200,
                          height: 200,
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
                  No items in your inventory.
                </Typography>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Dialog for Item Details */}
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
            p: 3,
            borderRadius: "12px",
          },
        }}
      >
        {selectedItem && (
          <>
            <DialogTitle sx={{ fontSize: "1.5rem", fontWeight: "bold" }}>
              {selectedItem.itemData?.name}
            </DialogTitle>
            <DialogContent>
              <Avatar
                src={
                  selectedItem.itemData?.images[0] ||
                  "../../../public/assets/itemPlaceHolder.webp"
                  //If no image exists
                }
                alt={selectedItem.itemData?.name || "Item"}
                sx={{
                  width: 200,
                  height: 200,
                  mx: "auto",
                  mb: 2,
                  borderRadius: "4px",
                  border: "2px solid white",
                }}
              />
              <Typography variant="h6">
                Value: ${selectedItem.itemData?.price}
              </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  // Remove item from inventory array
                  console.log(inventory);
                  const updatedInventory = inventory.filter(
                    (item) => item.itemData._id !== selectedItem.itemData._id
                  );
                  console.log(updatedInventory);
                  setInventory(updatedInventory);

                  updateBalance(
                    email,
                    balance,
                    selectedItem.itemData.price * 0.8 * -1,
                    refreshSession
                  );

                  updateInventory(updatedInventory, email, refreshSession);
                  setSelectedItem(null);
                  console.log("sold " + selectedItem.itemData.price);
                }}
                sx={{ width: "45%" }}
              >
                {`Sell to Us for 80% value! ($${(
                  selectedItem.itemData.price * 0.8
                ).toFixed(2)})`}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
