import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LayoutDashboard, Package, Store, Users, Tags, ShoppingBag, Truck, Heart, ShoppingCart, UserCircle, Star, LogOut } from "lucide-react";
const links = {
 admin:[["Dashboard","/dashboard",LayoutDashboard],["Products","/products",Package],["Vendors","/vendors",Store],["Buyers","/buyers",Users],["Categories","/categories",Tags],["Orders","/orders",ShoppingBag],["Shipping","/shipping",Truck],["Reviews","/reviews",Star],["Profile","/profile",UserCircle]],
 vendor:[["Dashboard","/dashboard",LayoutDashboard],["My Products","/my-products",Package],["Orders","/orders",ShoppingBag],["Profile","/profile",UserCircle]],
 buyer:[["Shop","/products",Package],["Cart","/cart",ShoppingCart],["Wishlist","/wishlist",Heart],["My Orders","/orders",ShoppingBag],["Reviews","/reviews",Star],["Profile","/profile",UserCircle]]
};
export default function Layout({children}) {
 const {user,logout}=useAuth(); const navigate=useNavigate();
 return <div className="app-shell"><aside className="sidebar"><div className="brand">MultiVendor<span>Hub</span></div><div className="role-label">{user?.role} workspace</div><nav>{(links[user?.role]||[]).map(([label,to,Icon])=><NavLink key={to} to={to} className={({isActive})=>isActive?"nav-link active":"nav-link"}><Icon size={18}/>{label}</NavLink>)}</nav><button className="logout" onClick={()=>{logout();navigate("/login");}}><LogOut size={18}/> Logout</button></aside><main className="main-area"><header className="topbar"><div><strong>{user?.name}</strong><small>{user?.email}</small></div><span className="role-chip">{user?.role}</span></header><section className="page-content">{children}</section></main></div>;
}
