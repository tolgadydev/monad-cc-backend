// packages/nextjs/context/CartContext.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { database } from "../services/firebase"; // Az önce yaptığın bağlantıyı çağırıyoruz
import { ref, push, onValue, remove, set } from "firebase/database";

// Ürün Kartında hangi bilgiler olacak?
type Product = {
  id: number;
  name: string;
  price: number; // Fiyat (MON cinsinden)
  image: string;
};

interface CartContextType {
  cart: Product[];
  addToCart: (product: Product) => void;
  clearCart: () => void;
  totalPrice: number;
}

const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Product[]>([]);

  // 1. DİNLEME MODU (Multiplayer)
  // Uygulama açılınca Firebase'deki 'cart' kutusunu sürekli dinle.
  // Biri ürün eklerse 'snapshot' değişir ve senin ekranın da güncellenir.
  useEffect(() => {
    const cartRef = ref(database, "cart"); 
    
    const unsubscribe = onValue(cartRef, (snapshot) => {
      const data = snapshot.val();
      const loadedCart: Product[] = [];
      
      // Firebase'den gelen veriyi listeye çevir
      if (data) {
        for (const key in data) {
          loadedCart.push(data[key]);
        }
      }
      setCart(loadedCart); // Ekrana bas
    });

    return () => unsubscribe();
  }, []);

  // 2. EKLEME MODU
  // Sen butona basınca ürünü kendi ekranına değil, direkt Firebase'e yollarız.
  const addToCart = (product: Product) => {
    const cartRef = ref(database, "cart");
    push(cartRef, product); 
  };

  // 3. TEMİZLEME MODU (Ödeme Yapılınca)
  const clearCart = () => {
    const cartRef = ref(database, "cart");
    set(cartRef, null); // Veritabanını komple siler
  };

  // Toplam Tutarı Hesapla
  const totalPrice = cart.reduce((total, item) => total + Number(item.price), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);