import { io } from 'socket.io-client';

let socket = null;

/**
 * Initializes a singleton Socket.io instance
 * If the socket is already createed, it returns the existing instance
 * @returns {Socket} The initialized Socket.io instance
 */
export const getSocket = () => {
  if (!socket) {
    socket = io({
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    });
  }
  return socket;
};

/**
 * Disconnects the current Socket.io client instance and resets the reference.
 * Ensures that the socket is properly cleaned up.
 */
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};