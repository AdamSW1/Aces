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

const featuredItems = [
  {
    src: "../../../public/assets/itemPlaceHolder.webp",
    alt: "Item 1",
    title: "Angel Wings",
    value: 100000,
  },
  {
    src: "../../../public/assets/itemPlaceholder2.webp",
    alt: "Item 2",
    title: "Sword",
    value: 100000,
  },
  {
    src: "../../../public/assets/itemPlaceholder3.webp",
    alt: "Item 3",
    title: "Hat",
    value: 100000,
  },
];
import { useAuth } from "../../hooks/useAuth";

export default function ProfileTab() {
  const [highlightColor, setHighlightColor] = useState("yellow"); 
  const [textColor, setTextColor] = useState("white"); 
  
  useEffect(() => {
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const themeColor = rootStyle.getPropertyValue("--highlight-colour-text").trim();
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

  const [selectedItem, setSelectedItem] = useState(null);
  const { username, balance, picture } = useAuth();
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const handleCloseDialog = () => {
    setSelectedItem(null);
  };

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
                  src={item.src}
                  alt={item.alt}
                  sx={{
                    width: 150,
                    height: 150,
                    borderRadius: "8px",
                    transition: "transform 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.1)",
                    },
                  }}
                />
                <Typography color={highlightColor} variant="h4" sx={{ mt: 1 }}>
                  <Box display="flex" flexDirection="column">
                    <div>{item.title}</div>
                    <div>{item.value + "$"}</div>
                  </Box>
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Scrollable Itemslist */}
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
              {[...Array(20)].map((_, index) => {
                const itemData = {
                  src: "../../../public/assets/itemPlaceHolder.webp",
                  alt: `Collection Item ${index + 1}`,
                  title: `Item ${index + 1}`,
                  value: Math.floor(Math.random() * 100000),
                };

                return (
                  <Box
                    key={index}
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    sx={{ cursor: "pointer" }}
                    onClick={() => handleItemClick(itemData)}
                  >
                    <Avatar
                      src={itemData.src}
                      alt={itemData.alt}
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
                    <Typography color={textColor} variant="h5" sx={{ mt: 0.5 }}>
                      {itemData.title}
                    </Typography>
                  </Box>
                );
              })}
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
          },
        }}
      >
        {selectedItem && (
          <>
            <DialogTitle>{selectedItem.title}</DialogTitle>
            <DialogContent>
              <Avatar
                src={selectedItem.src}
                alt={selectedItem.alt}
                sx={{
                  width: 200,
                  height: 200,
                  mx: "auto",
                  mb: 2,
                }}
              />
              <Typography variant="h6">Value: ${selectedItem.value}</Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  alert("Feature clicked!");
                }}
              >
                Feature
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  //Some backend logic to sell the item add the money into user in db and remove the item from the UI
                  alert("Sell clicked!");
                }}
              >
                Sell
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
