import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardMedia, Typography, CardActionArea, Box } from '@mui/material';

function ProductCard({ product }) {
  return (
    <Card
      sx={{
        width: 300,
        height: 300,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 3,
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-5px)',
        },
      }}
    >
      <CardActionArea component={Link} to={`/product/${product.id}`} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <CardMedia
          component="img"
          height="150"
          image={product.image}
          alt={product.title}
          sx={{
            objectFit: 'contain',
            p: 1,
            width: '100%',
            maxHeight: 150,
          }}
        />
        <CardContent
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ minHeight: '3.0em', maxHeight: '3.0em', overflow: 'hidden' }}> {/* Ajuste aqui para altura da linha */}
            <Typography
              gutterBottom
              variant="subtitle1"
              component="div"
              sx={{
                lineHeight: '1.5em', // Garante que cada linha tenha 1.5x o tamanho da fonte
                // As propriedades para WebkitLineClamp ainda fazem o corte suave com "..."
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2, // Limita a 2 linhas
                WebkitBoxOrient: 'vertical',
              }}
            >
              {product.title}
            </Typography>
          </Box>
          <Box sx={{ mt: 'auto', textAlign: 'center' }}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
              R$ {product.price.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default ProductCard;