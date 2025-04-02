import ChatBox from './Chatbox';
import { ChakraProvider, Box, Heading } from '@chakra-ui/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../../styles/chat.css';

/**
  * @name Chat
  * @description A component that handles showing and hiding the {@link ChatBox} component 
  * @param {Object} props - Component props
  * @param {String} props.lobbyName - The name of the current lobby to display (e.g. Blackjack-1)
  * @param {Object} props.user - The user object to connect to the lobby
  * @returns {ChakraProvider} A component with the lobby name and toggle to show the {@link ChatBox}
  */
export default function Chat({ lobbyName, user }) {
  const { t } = useTranslation();
  const [showChat, setShowChat] = useState(false);

  const chakraDark = {
    config: {
      initialColorMode: 'dark',
    },
  };

  return (
    <ChakraProvider theme={chakraDark} key={lobbyName}>
      <Box p={5}>
        <div id="chat-header" onClick={() => setShowChat(!showChat)}>
          <Heading as="h1" mb={6}>
          {`${t('chat.title')} - ${lobbyName}`}
          </Heading>
          <div id="chat-arrow">
            { showChat ? '↓' : '↑' }
          </div>
        </div>

        {lobbyName && showChat && <ChatBox room={lobbyName} user={user} />}
      </Box>
    </ChakraProvider>
  );
}