import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/products/Products";
import MyProducts from "./pages/vendor/MyProducts";
import Vendors from "./pages/admin/Vendors";
import Buyers from "./pages/admin/Buyers";
import Categories from "./pages/admin/Categories";
import Orders from "./pages/orders/Orders";
import Shipping from "./pages/admin/Shipping";
import Cart from "./pages/shop/Cart";
import Wishlist from "./pages/shop/Wishlist";
import Checkout from "./pages/shop/Checkout";
import Profile from "./pages/Profile";
import Reviews from "./pages/Reviews";

function Guard({ roles, children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
}
export default function App() {
  const { user } = useAuth();
  return <Routes>
    <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/*" element={<Guard><Layout><Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/my-products" element={<Guard roles={["vendor"]}><MyProducts /></Guard>} />
      <Route path="/vendors" element={<Guard roles={["admin"]}><Vendors /></Guard>} />
      <Route path="/buyers" element={<Guard roles={["admin"]}><Buyers /></Guard>} />
      <Route path="/categories" element={<Guard roles={["admin"]}><Categories /></Guard>} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/shipping" element={<Guard roles={["admin"]}><Shipping /></Guard>} />
      <Route path="/cart" element={<Guard roles={["buyer"]}><Cart /></Guard>} />
      <Route path="/wishlist" element={<Guard roles={["buyer"]}><Wishlist /></Guard>} />
      <Route path="/checkout" element={<Guard roles={["buyer"]}><Checkout /></Guard>} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes></Layout></Guard>} />
  </Routes>;
}
