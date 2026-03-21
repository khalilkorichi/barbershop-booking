import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { SocketProvider } from './context/SocketContext';
import router from './router';
import useThemeStore from './store/themeStore';

function App() {
  const initTheme = useThemeStore((s) => s.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <SocketProvider>
      <RouterProvider router={router} />
    </SocketProvider>
  );
}

export default App;
