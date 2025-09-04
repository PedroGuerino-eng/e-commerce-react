import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { CartProvider } from './context/CartContext';

// Importações do MUI para tema e CSS base
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Define um tema básico (pode ser personalizado depois)
const theme = createTheme();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CartProvider>
      <ThemeProvider theme={theme}> {/* Envolve com ThemeProvider */}
        <CssBaseline /> {/* Adiciona estilos base do CSS do MUI */}
        <App />
      </ThemeProvider>
    </CartProvider>
  </React.StrictMode>
);

reportWebVitals();