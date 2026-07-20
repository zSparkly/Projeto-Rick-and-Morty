import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { FavoritosProvider } from "./context/FavoritosContext";
import { Personagens } from "./pages/Personagens";
import { Episodios } from "./pages/Episodios";
import { Localizacoes } from "./pages/Localizacoes";
import { Favoritos } from "./pages/Favoritos";

function App() {
  return (
    <FavoritosProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Personagens />} />
            <Route path="episodios" element={<Episodios />} />
            <Route path="localizacoes" element={<Localizacoes />} />
            <Route path="favoritos" element={<Favoritos />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritosProvider>
  );
}

export default App;
