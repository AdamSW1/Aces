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
        <Box display="flex" alignItems="center" width="100%" sx={{ ml: 4 }}>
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
        </Box>

        <CardContent>
          {/* Showcase Items */}
          <Box display="flex" sx={{ ml: 4 }} gap={2} mt={2}>
            <Box display="flex" flexDirection="column" alignItems="flex-start">
              <Avatar
                src="https://via.placeholder.com/80"
                alt="Item 1"
                sx={{ 
                  width: 100, 
                  height: 100, 
                  borderRadius: '4px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  }
                }}
              />
              <Typography color="white" sx={{ mt: 1 }}>Item 1</Typography>
            </Box>
            
            <Box display="flex" flexDirection="column" alignItems="flex-start">
              <Avatar
                src="https://via.placeholder.com/80"
                alt="Item 2"
                sx={{ 
                  width: 100, 
                  height: 100, 
                  borderRadius: '4px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  }
                }}
              />
              <Typography color="white" sx={{ mt: 1 }}>Item 2</Typography>
            </Box>

            <Box display="flex" flexDirection="column" alignItems="flex-start">
              <Avatar
                src="https://via.placeholder.com/80"
                alt="Item 3"
                sx={{ 
                  width: 100, 
                  height: 100, 
                  borderRadius: '4px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  }
                }}
              />
              <Typography color="white" sx={{ mt: 1 }}>Item 3</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </div>
      
    </>
  );
}
