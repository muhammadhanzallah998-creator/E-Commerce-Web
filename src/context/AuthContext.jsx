import { createContext, useContext, useEffect, useState } from "react";
import { storage } from "../services/storage";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("mv_current_user") || "null"));
  const [loading, setLoading] = useState(false);
  useEffect(() => { if (user) localStorage.setItem("mv_current_user", JSON.stringify(user)); else localStorage.removeItem("mv_current_user"); }, [user]);
  function login(email, password) {
    const account = storage.get("accounts").find(a => a.email.toLowerCase() === email.toLowerCase() && a.password === password);
    if (!account) throw new Error("Email ya password ghalat hai.");
    if (account.role === "vendor" && account.status !== "active") throw new Error("Vendor account abhi admin approval ka wait kar raha hai.");
    const safe = { id: account.id, name: account.name, email: account.email, role: account.role };
    setUser(safe); return safe;
  }
  function signup(data) {
    const accounts = storage.get("accounts");
    if (accounts.some(a => a.email.toLowerCase() === data.email.toLowerCase())) throw new Error("Is email ka account pehle se mojood hai.");
    const account = { id: crypto.randomUUID(), ...data, status: data.role === "vendor" ? "pending" : "active", createdAt: new Date().toISOString() };
    storage.set("accounts", [...accounts, account]);
    if (data.role === "vendor") storage.add("vendors", { accountId: account.id, name: data.name, email: data.email, businessName: data.businessName || "My Store", status: "pending" });
    else if (data.role === "buyer") storage.add("buyers", { accountId: account.id, name: data.name, email: data.email, status: "active" });
    return account;
  }
  function logout() { setUser(null); }
  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
