import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#12141a',
            color: '#fff',
            border: '1px solid #191c24',
            fontFamily: 'Cairo, sans-serif',
          },
        }}
      />
      <App />
    </BrowserRouter>
  </StrictMode>
);
