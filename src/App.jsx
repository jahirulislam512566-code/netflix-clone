import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Home from "./pages/Home/Home";
import Player from "./pages/Player/Player";
import Login from "./pages/Login/Login";

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const isAuthPage = location.pathname === "/login";
      const isPlayerPage = location.pathname.startsWith("/player");

      if (!user && !isAuthPage) {
        navigate("/login");
      }

      if (user && isAuthPage) {
        navigate("/home");
      }

      // ✅ DO NOTHING if user is on /player/:id
    });

    return () => unsubscribe();
  }, [navigate, location.pathname]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/player/:id" element={<Player />} />
    </Routes>
  );
};

export default App;
