import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { Grid, Typography, Button, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';

function Checkout() {
  const { cartItems, setCartItems } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert('Compra finalizada com sucesso! Obrigado pela preferência!');
    setCartItems([]);
    navigate('/');
  };

  return (
    <Grid container justifyContent="center" sx={{ mt: 4 }}>
      <Grid item xs={12} md={6}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Revisar e Finalizar Compra
          </Typography>
          {cartItems.length === 0 ? (
            <Typography align="center" color="text.secondary">
              Seu carrinho está vazio. <Link to="/">Voltar às compras</Link>
            </Typography>
          ) : (
            <>
              <List>
                {cartItems.map((item) => (
                  <div key={item.id}>
                    <ListItem>
                      <ListItemText
                        primary={`${item.title} x ${item.quantity}`}
                        secondary={`R$ ${item.price.toFixed(2)}`}
                      />
                    </ListItem>
                    <Divider />
                  </div>
                ))}
              </List>
              <Typography variant="h5" align="right" sx={{ mt: 2 }}>
                Total: R$ {total.toFixed(2)}
              </Typography>
              <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleCheckout}
                >
                  Finalizar Compra
                </Button>
              </Grid>
            </>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}

export default Checkout;