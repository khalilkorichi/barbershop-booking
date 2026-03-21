import { useEffect, useCallback } from 'react';
import { useSocketContext } from '../context/SocketContext';

const useSocket = (event, callback) => {
  const socket = useSocketContext();

  useEffect(() => {
    if (!socket || !event || !callback) return;
    socket.on(event, callback);
    return () => socket.off(event, callback);
  }, [socket, event, callback]);

  const emit = useCallback((eventName, data) => {
    if (socket) socket.emit(eventName, data);
  }, [socket]);

  return { socket, emit };
};

export default useSocket;
