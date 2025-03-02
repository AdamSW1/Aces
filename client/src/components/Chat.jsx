import { useState, useEffect } from "react";
import ChatBox from "./Chatbox";
import { ChakraProvider, Box, Heading, Button } from '@chakra-ui/react';
import '../styles/chat.css';

export default function Chat(){

    const [room, setRoom] = useState(null);
    const [rooms, setRooms] = useState([]);

    useEffect(() => {
        const getRooms = async () => {
          try {
            const resp = await fetch('/api/chats');
            const rooms = await resp.json();
            console.log(rooms);
            setRooms(rooms);
          } catch (e) {
            //need a proper UI
            console.error('No rooms available' + e.message);
          }
        };
        getRooms();
      }, []);
    
      function chooseRoom(e) {
        setRoom(e.target.name);
      }
  
    const chakraDark = {
      config:{
        initialColorMode: 'dark'
      }
    };

  return(
    <ChakraProvider theme={chakraDark}key={room}>
                <Box p={5}>
                  <Heading as="h1" mb={6}>
                    Real-Time Chat
                  </Heading>
                  <div id="chat-buttons">
                  {rooms &&
                    rooms.map((r) => {
                      return (
                        <Button
                          onClick={chooseRoom}
                          colorScheme={r}
                          name={r}
                          key={r}
                        >
                          {r} room
                        </Button>
                      );
                    })}
                  </div>

                  {room && <ChatBox room={room} />}
                </Box>
              </ChakraProvider>
  )
}