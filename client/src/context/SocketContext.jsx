import React, { createContext, useContext, useEffect } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

let socket = null;

const getSocket = () => {
  if (!socket) {
    socket = io('/', {
      transports: ['websocket'],
      autoConnect: true,
    });
  }
  return socket;
};

export const SocketProvider = ({ children }) => {
  const socketInstance = getSocket();

  useEffect(() => {
    return () => {
      // Don't disconnect on unmount in dev (StrictMode double-renders)
    };
  }, []);

  return (
    <SocketContext.Provider value={socketInstance}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => useContext(SocketContext);
export default SocketContext;
