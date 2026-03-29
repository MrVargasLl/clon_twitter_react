import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Profile } from "./pages/Profile";
import { NavBar } from "./components/NavBar";
import { Login } from "./pages/Login";
import { useEffect, useState } from "react";

export const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username) => {
    const userData = { username };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    console.log("Eliminando usuario");
    
  };
  return (
    <>
    
    
    <div className="container">
      <NavBar />
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/" element={<Home user={user} logout={logout} />} />
        <Route
          path="/profile"
          element={user ? <Profile user={user} /> : <Navigate to="/login" />}
        />

        
      </Routes>
      </div>
      
      {/* <Home /> */}
      {/* <Profile /> */}
    </>
  );
};
