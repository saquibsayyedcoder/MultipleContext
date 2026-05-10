import React from "react";
import Navabar from "./Pages/Navabar";
import { AppProvider } from "./Provider/AppProvider";
import ProductList from "./Pages/ProductList";
import ShoppingCart from "./Pages/ShoppingCart";
import UserProfile from "./Pages/UseProfile";

const App = () => {
  return (
    <AppProvider>
      <div>
        <div>
          <Navabar />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "20px",
              padding: "20px",
            }}
          ></div>
          <h2>Products</h2>
          <ProductList />
        </div>
        <div>
          <ShoppingCart />
          <UserProfile />
        </div>
      </div>
    </AppProvider>
  );
};

export default App;
