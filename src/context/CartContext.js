import React, { createContext, useState, useContext } from 'react';

// Cria o Contexto do Carrinho
const CartContext = createContext();

// Cria o Provedor do Contexto
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Função para adicionar um item ao carrinho
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Checa se o item já está no carrinho
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        // Se já existe, aumenta a quantidade
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Se não, adiciona o novo item com a quantidade 1
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Função para remover um item do carrinho
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // O valor que será disponibilizado para todos os componentes
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Hook customizado para facilitar o uso do contexto
export const useCart = () => {
  return useContext(CartContext);
};