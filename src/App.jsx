import { useState, useEffect } from "react";
import Header from "./components/Header";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("catalog");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("shop_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("shop_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("shop_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("shop_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("shop_user");
    }
  }, [user]);

  function handleAddToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function handleUpdateQty(id, newQty) {
    if (newQty <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item,
      ),
    );
  }

  function handleRemoveFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function handleOpenProduct(id) {
    setSelectedProductId(id);
    setCurrentPage("product");
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartCount={cartCount}
        user={user}
        onLogout={() => setUser(null)}
      />

      <main className="container">
        {currentPage === "catalog" && (
          <CatalogPage
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === "product" && (
          <ProductPage
            productId={selectedProductId}
            onBack={() => setCurrentPage("catalog")}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === "cart" && (
          <CartPage
            cart={cart}
            user={user}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveFromCart}
            onClearCart={() => setCart([])}
            onGoToLogin={() => setCurrentPage("login")}
            onGoToCatalog={() => setCurrentPage("catalog")}
          />
        )}

        {currentPage === "login" && (
          <LoginPage
            onLoginSuccess={(userData) => {
              setUser(userData);
              setCurrentPage("cart");
            }}
          />
        )}
      </main>
    </div>
  );
}
