import { BrowserRouter, Routes, Route } from "react-router-dom"
import AuthScreen from "./pages/AuthScreen/AuthScreen.jsx";
import Login from "./pages/AuthScreen/Login/login.jsx";
import Register from "./pages/AuthScreen/Register/Register.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Layout from "./components/layout/Layout.jsx";
import Perfil from "./pages/Perfil/Perfil.jsx";
import Rotas from "./pages/Rotas/Rotas.jsx";
import MinhasRotas from "./pages/MinhasRotas/MinhasRotas.jsx";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthScreen/>} />
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Register />} />
        <Route element={<Layout/>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/perfil" element={<Perfil />}/>
          <Route path="/rotes" element={<Rotas />} />
          <Route path="/minhas-rotas" element={<MinhasRotas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
