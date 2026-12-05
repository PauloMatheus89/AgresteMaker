import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import RolarAoTopo from "./componentes/RolarAoTopo";

import Home from "./paginas/Home";
import Jogos from "./paginas/Jogos";
import Jogo from "./paginas/Jogo";
import Turma from "./paginas/Turma";
import Sobre from "./paginas/Sobre";
import NaoEncontrada from "./paginas/NaoEncontrada";

export function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/projetos" element={<Jogos />} />

      <Route path="/projeto/:slug" element={<Jogo />} />

      <Route path="/turma/:semestre" element={<Turma />} />

      <Route path="/sobre" element={<Sobre />} />

      <Route
        path="/jogos"
        element={<Navigate to="/projetos" replace />}
      />

      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RolarAoTopo />
      <Rotas />
    </BrowserRouter>
  );
}

export default App;