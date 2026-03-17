import { getIO } from '../config/socket.js';

export const emitToBookingPage = (event, data) => {
  try {
    const io = getIO();
    io.to('booking-page').emit(event, data);
  } catch (e) { /* Socket not initialized */ }
};

export const emitToDashboard = (event, data) => {
  try {
    const io = getIO();
    io.to('dashboard').emit(event, data);
  } catch (e) { /* Socket not initialized */ }
};

export const emitToAll = (event, data) => {
  try {
    const io = getIO();
    io.emit(event, data);
  } catch (e) { /* Socket not initialized */ }
};
