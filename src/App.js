import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// Importações do MUI
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material'; // Ícone de carrinho

import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { useCart } from './context/CartContext'; // Para mostrar o número de itens no carrinho

function App() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Router>
      {/* Cabeçalho MUI AppBar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Button color="inherit" component={RouterLink} to="/">Minha Loja</Button>
          </Typography>
          <Button color="inherit" component={RouterLink} to="/cart">
            <ShoppingCart /> ({totalItems})
          </Button>
        </Toolbar>
      </AppBar>

      {/* Conteúdo principal dentro de um Container MUI */}
      <Container sx={{ mt: 4 }}> {/* mt: 4 adiciona um margin-top */}
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Container>
    </Router>
  );
}

// Componente auxiliar para usar Link do react-router-dom com Button do MUI
const RouterLink = React.forwardRef(({ to, ...props }, ref) => (
  <Link ref={ref} to={to} {...props} />
));

export default App;