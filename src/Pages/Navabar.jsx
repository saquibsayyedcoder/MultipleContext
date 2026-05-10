import React from "react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

const Navabar = () => {
  const { theme, toggleTheme, isLightMode } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();

  const navStyle = {
    backgroundColor: isLightMode ? "#f0f0f0" : "#343a40",
    color: isLightMode ? "#333" : "#fff",
    padding: "1rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };
  return (
    <nav style={navStyle}>
      <h1>MY Store</h1>
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <span>Cart: {totalItems} items</span>
        {isAuthenticated ? (
          <>
            <span>Welcome, {user?.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <span>Guest</span>
        )}
       <button onClick={toggleTheme}>
         {theme === "light" ? "🌙" : "☀️"}
       </button>
      </div>
    </nav>
  );
};

export default Navabar;
