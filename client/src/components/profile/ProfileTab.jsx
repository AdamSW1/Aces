import { Card, CardContent, Avatar, Typography, Box } from "@mui/material";



const featuredItems = [
  {
    src: "../../../public/assets/itemPlaceHolder.webp",
    alt: "Item 1",
    title: "Angel Wings",
    value:100000
  },
  {
    src: "../../../public/assets/itemPlaceholder2.webp",
    alt: "Item 2",
    title: "Sword",
    value:100000
  },
  {
    src: "../../../public/assets/itemPlaceholder3.webp",
    alt: "Item 3",
    title: "Hat",
    value:100000
  },
];

export default function ProfileTab() {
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
            src="https://via.placeholder.com/150"
            alt="Profile Image"
            sx={{
              width: 100,
              height: 100,
              color: "yellow",
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
              },
            }}
          />
          {/* Name */}
          <Typography color="white" variant="h2" sx={{ ml: 3 }}>
            John Doe
          </Typography>
          <Typography
            color="green"
            variant="h3"
            sx={{ ml: "auto", mr: 4, pr: 16 }}
          >
            $1,234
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
          <Box display="flex" flexDirection="column" alignItems="center" key={index}>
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
            <Typography color="yellow" variant="h6" sx={{ mt: 1 }}>
              {item.title}
            </Typography>
          </Box>
        ))}
          </Box>

          {/* Other Items - Scrollable */}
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
              component="itemImageContainer"
              display="flex"
              justifyContent="center"
              flexWrap="wrap"
              gap={10}
            >
              {[...Array(20)].map((_, index) => (
                <Box
                  key={index}
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  alignSelf="center"
                >
                  <Avatar
                    src={"../../../public/assets/itemPlaceHolder.webp"}
                    alt={`Collection Item ${index + 1}`}
                    sx={{
                      width: 200,
                      height: 200,
                      borderRadius: "4px",
                      opacity: 0.7,
                      transition: "opacity 0.3s ease",
                      "&:hover": {
                        opacity: 1,
                      },
                    }}
                  />
                  <Typography color="gray" variant="body2" sx={{ mt: 0.5 }}>
                    Item {index + 1}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
