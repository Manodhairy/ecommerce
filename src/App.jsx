import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import CategoryProducts from "./pages/CategoryProducts";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";

function App() {
  const isLogin = localStorage.getItem("isLogin");

  return (
    <Routes>
       <Route path="/" element={<Login />} />

      <Route
        path="/home"
        element={isLogin === "true" ? <Home /> : <Navigate to="/" replace />}
      />

      <Route
        path="/category/:categoryName"
        element={
          isLogin === "true" ? (
            <CategoryProducts />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/cart"
        element={isLogin === "true" ? <Cart /> : <Navigate to="/" replace />}
      />

      <Route
        path="/payment"
        element={isLogin === "true" ? <Payment /> : <Navigate to="/" replace />}
      />

      
    </Routes>
  );
}

export default App;
