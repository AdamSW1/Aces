import { useState, useEffect } from 'react';
import { Box, Input, Button, HStack, VStack, Text, Avatar } from '@chakra-ui/react';

import PropTypes from 'prop-types';

import { io } from 'socket.io-client';

const socket = io();

const ChatBox = ({room}) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [userId, setUserId] = useState(null);
  const [room, setRoom] = useState(null);
  const [rooms, setRooms] = useState(null);

  useEffect(() => {
    console.log('enter room ' + room);
    // Generate or get userId from session storage
    let storedUserId = sessionStorage.getItem('userId');
    if (!storedUserId) {
      storedUserId = Math.random().toString(36).substring(7);
      sessionStorage.setItem('userId', storedUserId);
    }
    setUserId(storedUserId.toString());
    //join the room
    socket.emit('joinRoom', room);
    // Listen for messages
    socket.on('receiveMessage', (message) => {
      console.log(message);
      setMessages((prevMessages) => [...prevMessages, message]);
    });
    
    //clean up code
    return () => {
      socket.off('receiveMessage');
      //leave the room
      socket.emit('leaveRoom', room);
    };
  }, [room]);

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

  const sendMessage = () => {
    if (input.trim()) {
      const message = {
        userId,
        text: input,
      };
      socket.emit('sendMessage', room, message);

      setInput('');
    }
  };

  return (
    <VStack spacing={4} align="stretch">
      <Box h="400px" p={4} borderWidth={1} borderRadius="lg" overflowY="auto">
        {messages.map((msg, index) => 
          <HStack key={index} justify={msg.userId === userId ? 'flex-end' : 'flex-start'}>

            {msg.userId !== userId && <Avatar name="Other" variant="outline"   
              shape="full"  size="md" bg="pink.100"/>}
            <Box
              bg={msg.userId === userId ? 'blue.100' : 'pink.100'}
              p={3}
              borderRadius="lg"
              maxW="70%"
            >
              <Text>{msg.text}</Text>
            </Box>
            {msg.userId === userId && <Avatar name="Me" variant="subtle"
              shape="full" size="md" bg="blue.100"/>}
          </HStack>
        )}
      </Box>

      <HStack>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e)=>{
            e.key === 'Enter' ? sendMessage() : null;
          }}
          placeholder="Type a message"
        />
        <Button onClick={sendMessage} colorScheme="teal">
          Send
        </Button>
      </HStack>
    </VStack>
  );
};

ChatBox.propTypes = {
  room: PropTypes.string.isRequired
};
export default ChatBox;
