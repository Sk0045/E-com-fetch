import { createContext, useState } from "react";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [product, setProduct] = useState([
    {
      id: 1,
      name: "iPhone 13",
      price: 150000,
      stock: "Available",
      image:
        "https://cdn.mos.cms.futurecdn.net/yDn3ZSXu9eSBxmXQDZ4PCF-1200-80.jpg",
    },
    {
      id: 2,
      name: "iPad Air",
      price: 120000,
      stock: "Available",
      image:
        "https://www.shutterstock.com/image-photo/kuala-lumpur-malaysia-march-3-260nw-2594079951.jpg",
    },
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const exists = cart.find((c) => c.id === item.id);
    if (exists) {
      setCart((prev) =>
        prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      );
    } else {
      setCart((prev) => [...prev, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{ product, setProduct, cart, setCart, addToCart, removeFromCart }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
