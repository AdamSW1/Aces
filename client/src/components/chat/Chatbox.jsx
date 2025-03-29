import { useState, useEffect, useRef } from 'react';
import { Box, Input, Button, HStack, VStack, Text, Avatar } from '@chakra-ui/react';
import PropTypes from 'prop-types';
import { getSocket } from '../utils/socketService_utils';

/**
  * @name ChatBox
  * @description A component that connects to a websocket for talking to other users  
  * Handles connecting, disconnecting, receiving and emitting messages to the websocket
  * @param {Object} props - Component props
  * @param {String} props.lobbyName - The name of the current lobby to display (e.g. Blackjack-1)
  * @param {Object} props.user - The user object to connect to the lobby
  * @returns {VStack} a component that lists all sent and has a text input for messages to send
  */
const ChatBox = ({ room, user }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [userId, setUserId] = useState(null);
  const socket = getSocket();

  // Create a ref for the messages container
  const messagesEndRef = useRef(null);

  useEffect(() => {
    console.log('enter room ' + room);
    // Generate or get userId from session storage
    let storedUserId = sessionStorage.getItem('userId');
    if (!storedUserId) {
      storedUserId = Math.random().toString(36).substring(7);
      sessionStorage.setItem('userId', storedUserId);
    }

    setUserId(storedUserId.toString());
    const roomInfo = room.split('-');
    const gameName = roomInfo[0];
    const lobbyNumber = roomInfo[1];

    // Join the room
    socket.emit('joinRoom', room, gameName, lobbyNumber, user);

    // Listen for messages
    socket.on('receiveMessage', (message) => {
      console.log(message);
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    /**
     * @description handler for disconnecting the socket when a user leaves the room
     * @param {number} room - the id of the current room 
     * @param {String} gameName - The name of the game the chatbox is in
     * @param {number} lobbyNumber - the number of the lobby the chatbox is in
     * @param {Object} user - the user to remove from the lobby 
     * @returns {void}
     */
    const onUnload = (room, gameName, lobbyNumber, user) => {
      socket.off('receiveMessage');
      // Leave the room
      socket.emit('leaveRoom', room, gameName, lobbyNumber, user);
    };
    
    /** call onUnload function if the window is refreshed or closed */
    window.onbeforeunload = function () {
      return onUnload(room, gameName, lobbyNumber, user);
    };

    // Cleanup code
    return () => {
      onUnload(room, gameName, lobbyNumber, user);
    };
  }, [room, user]);

  // Scroll to the bottom of the chat box when messages change
  useEffect(() => {
    // Scroll to the bottom every time new messages are added
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /** handles sending messages to the websocket*/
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
        {messages.map((msg, index) => (
          <HStack key={index} justify={msg.userId === userId ? 'flex-end' : 'flex-start'}>
            {msg.userId !== userId && (
              <Avatar name="Other" variant="outline" shape="full" size="md" bg="pink.100" />
            )}
            <Box
              bg={msg.userId === userId ? 'blue.100' : 'pink.100'}
              p={3}
              borderRadius="lg"
              maxW="70%"
            >
              <Text>{msg.text}</Text>
            </Box>
            {msg.userId === userId && (
              <Avatar name="Me" variant="subtle" shape="full" size="md" bg="blue.100" />
            )}
          </HStack>
        ))}

        {/* This div will be used to trigger the scroll to the bottom */}
        <div ref={messagesEndRef} />
      </Box>

      <HStack>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            e.key === 'Enter' ? sendMessage() : null;
          }}
          className="option"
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
  room: PropTypes.string.isRequired,
};

export default ChatBox;
