import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Grid, Paper, Typography, Button, CircularProgress } from '@mui/material';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Erro ao carregar o produto.');
        }
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Grid container justifyContent="center" sx={{ mt: 5 }}>
        <CircularProgress />
      </Grid>
    );
  }

  if (error) {
    return <Typography variant="h6" color="error" align="center" sx={{ mt: 5 }}>{error}</Typography>;
  }

  if (!product) {
    return <Typography variant="h6" align="center" sx={{ mt: 5 }}>Produto não encontrado.</Typography>;
  }

  return (
    <Grid container spacing={4} sx={{ mt: 2 }}>
      {/* Imagem do Produto */}
      <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
        <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }} />
      </Grid>

      {/* Detalhes do Produto */}
      <Grid item xs={12} md={6}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" component="h2" gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {product.category}
          </Typography>
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          <Typography variant="h5" color="primary" sx={{ mb: 2 }}>
            R$ {product.price.toFixed(2)}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => addToCart(product)}
          >
            Adicionar ao Carrinho
          </Button>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default ProductDetail;