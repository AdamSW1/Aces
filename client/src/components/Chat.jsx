import ChatBox from "./Chatbox";
import { ChakraProvider, Box, Heading } from '@chakra-ui/react';
import '../styles/chat.css';

export default function Chat({lobbyName, user}){
  
    const chakraDark = {
      config:{
        initialColorMode: 'dark'
      }
    };

  return(
    <ChakraProvider theme={chakraDark}key={lobbyName}>
                <Box p={5}>
                  <Heading as="h1" mb={6}>
                    Real-Time Chat - {lobbyName}
                  </Heading>

                  {lobbyName && <ChatBox room={lobbyName} user={user} />}
                </Box>
              </ChakraProvider>
  );
}