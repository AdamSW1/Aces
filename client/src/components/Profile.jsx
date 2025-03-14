// Settings page
//contains a dropdown for the user to select the language
//contains a dropdown for the user to select the theme
//contains a dropdown for user to change contrast
import { Card, CardContent, Avatar, Typography, Box, Tabs, Tab } from "@mui/material";
import { useState } from "react";

export default function Profile() {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <>
    <div style={{ width: '100%', height: '90vh' }}>
    <Box sx={{ borderBottom: 1, mb: 2 }}>
        <Tabs value={selectedTab} onChange={handleTabChange} centered sx={{ color: 'yellow' }}>
          <Tab label="Profile" sx={{ fontSize: '2rem',  color: 'yellow' }} />
          <Tab label="Settings" sx={{ fontSize: '2rem', color: 'yellow' }} />
          <Tab label="Stats" sx={{ fontSize: '2rem', color: 'yellow' }} />
        </Tabs>
      </Box>

      <Card sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        backgroundColor: 'transparent',
        p: 2,
      }}>
        {/* Profile Image and Name */}
        <Box display="flex" alignItems="center" width="100%" sx={{ 
          ml: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          p: 2
        }}>
          <Avatar
            src="https://via.placeholder.com/150"
            alt="Profile Image"
            sx={{ 
              width: 100, 
              height: 100, 
              color: 'yellow',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.1)',
              }
            }}
          />
          {/* Name */}
          <Typography color='white' variant="h2" sx={{ ml: 3 }}>
            John Doe
          </Typography>
          <Typography color='green' variant="h3" sx={{ ml: 'auto', mr: 4, pr: 16 }}>
            $1,234
          </Typography>
        </Box>

        <CardContent>
          {/* Featured Showcase Items */}
          <Box sx={{ 
            ml: 4, 
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            p: 3,
            display: 'flex',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            width: 'calc(100% - 32px)'
          }} mt={2}>
            <Box display="flex" flexDirection="column" alignItems="center">
              <Avatar
                src="https://via.placeholder.com/150"
                alt="Item 1"
                sx={{ 
                  width: 150, 
                  height: 150, 
                  borderRadius: '8px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  }
                }}
              />
              <Typography color="yellow" variant="h6" sx={{ mt: 1 }}>Featured Item 1</Typography>
            </Box>
            
            <Box display="flex" flexDirection="column" alignItems="center">
              <Avatar
                src="https://via.placeholder.com/150"
                alt="Item 2"
                sx={{ 
                  width: 150, 
                  height: 150, 
                  borderRadius: '8px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  }
                }}
              />
              <Typography color="yellow" variant="h6" sx={{ mt: 1 }}>Featured Item 2</Typography>
            </Box>

            <Box display="flex" flexDirection="column" alignItems="center">
              <Avatar
                src="https://via.placeholder.com/150"
                alt="Item 3"
                sx={{ 
                  width: 150, 
                  height: 150, 
                  borderRadius: '8px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  }
                }}
              />
              <Typography color="yellow" variant="h6" sx={{ mt: 1 }}>Featured Item 3</Typography>
            </Box>
          </Box>

          {/* Other Items - Scrollable */}
          <Box 
            sx={{ 
              ml: 4,
              mt: 4,
              maxHeight: '200px',
              overflowY: 'auto',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              borderRadius: '12px',
              p: 2,
              '&::-webkit-scrollbar': {
                width: '8px'
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent'
              },
              '&::-webkit-scrollbar-thumb': {
                background: '#888',
                borderRadius: '4px'
              }
            }}
          >
            <Box display="flex" flexWrap="wrap" gap={2}>
              {[...Array(20)].map((_, index) => (
                <Box key={index} display="flex" flexDirection="column" alignItems="center">
                  <Avatar
                    src={`https://via.placeholder.com/80`}
                    alt={`Collection Item ${index + 1}`}
                    sx={{ 
                      width: 80,
                      height: 80,
                      borderRadius: '4px',
                      opacity: 0.7,
                      transition: 'opacity 0.3s ease',
                      '&:hover': {
                        opacity: 1
                      }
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
    </div>
      
    </>
  );
}
