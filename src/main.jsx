import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import App from './App';
import './styles.css';
import { Toaster } from 'react-hot-toast';
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{ style: { background: '#20211f', color: '#fff', borderRadius: '12px' } }}
        />
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
