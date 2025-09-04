import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import {
  Grid, Typography, Button, Box, TextField,
  FormControl, InputLabel, Select, MenuItem, CircularProgress
} from '@mui/material';

function ProductList() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('none');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setAllProducts(data);
        setLoading(false);
      });

    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(['all', ...data]));
  }, []);

  useEffect(() => {
    let currentProducts = [...allProducts];

    // 1. Filtra por categoria
    if (selectedCategory !== 'all') {
      currentProducts = currentProducts.filter(
        product => product.category === selectedCategory
      );
    }

    // 2. Filtra por busca
    if (searchQuery) {
      currentProducts = currentProducts.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 3. Ordena os produtos
    if (sortOption === 'price-asc') {
      currentProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      currentProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'name-asc') {
      currentProducts.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredProducts(currentProducts);
  }, [allProducts, selectedCategory, searchQuery, sortOption]);

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
  };

  if (loading) {
    return (
      <Grid container justifyContent="center" sx={{ mt: 5 }}>
        <CircularProgress />
      </Grid>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      {/* Barra de Busca, Filtros de Categoria e Ordenação */}
      <Box sx={{ mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <TextField
          fullWidth
          label="Buscar produtos..."
          variant="outlined"
          onChange={handleSearchChange}
          value={searchQuery}
          sx={{ mb: 2, maxWidth: 600 }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'contained' : 'outlined'}
              onClick={() => handleCategoryFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Button>
          ))}
        </Box>
        <FormControl sx={{ m: 1, minWidth: 150 }}>
          <InputLabel id="sort-label">Ordenar por</InputLabel>
          <Select
            labelId="sort-label"
            value={sortOption}
            label="Ordenar por"
            onChange={handleSortChange}
          >
            <MenuItem value="none">Nenhum</MenuItem>
            <MenuItem value="price-asc">Preço: Menor para Maior</MenuItem>
            <MenuItem value="price-desc">Preço: Maior para Menor</MenuItem>
            <MenuItem value="name-asc">Nome: A-Z</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Lista de Produtos Filtrados e Ordenados */}
      {filteredProducts.length === 0 && (searchQuery || selectedCategory !== 'all') ? (
        <Typography variant="h6" align="center" sx={{ mt: 4 }}>
          Nenhum produto encontrado com os filtros selecionados.
        </Typography>
      ) : (
        <Grid container spacing={4} justifyContent="center" alignItems="stretch"> {/* O ALIGNITEMS AQUI É A CHAVE */}
          {filteredProducts.map(product => (
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3} sx={{ display: 'flex' }}> {/* E AQUI */}
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default ProductList;