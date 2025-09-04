import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Grid, Typography, Button, Paper, Card, CardContent, CardMedia } from '@mui/material';

function Cart() {
  const { cartItems, removeFromCart } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
      <Grid item xs={12}>
        <Typography variant="h4" align="center" gutterBottom>
          Seu Carrinho
        </Typography>
      </Grid>
      {cartItems.length === 0 ? (
        <Grid item xs={12}>
          <Typography variant="h6" align="center" color="text.secondary">
            Seu carrinho está vazio.
          </Typography>
        </Grid>
      ) : (
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 2 }}>
            {cartItems.map((item) => (
              <Card key={item.id} sx={{ display: 'flex', mb: 2 }}>
                <CardMedia
                  component="img"
                  sx={{ width: 100, height: 100, objectFit: 'contain', p: 1 }}
                  image={item.image}
                  alt={item.title}
                />
                <CardContent sx={{ flex: '1 0 auto' }}>
                  <Typography component="div" variant="h6">
                    {item.title}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary">
                    R$ {item.price.toFixed(2)} x {item.quantity}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    color="error"
                    onClick={() => removeFromCart(item.id)}
                    sx={{ mt: 1 }}
                  >
                    Remover
                  </Button>
                </CardContent>
              </Card>
            ))}
            <Typography variant="h5" align="right" sx={{ mt: 2, pr: 2 }}>
              Total: R$ {total.toFixed(2)}
            </Typography>
            <Grid container justifyContent="flex-end" sx={{ mt: 2, pr: 2 }}>
              <Button
                variant="contained"
                color="primary"
                component={Link}
                to="/checkout"
              >
                Ir para o Checkout
              </Button>
            </Grid>
          </Paper>
        </Grid>
      )}
    </Grid>
  );
}

export default Cart;