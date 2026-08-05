
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout";
import Groupe from "./groupe";
import Membres from "./membre";
import Portefeuille from "./portefeuille";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Groupe />} />
          <Route path="groupes" element={<Groupe />} />

          <Route index element={<Membres />} />
          <Route path="Membres" element={<Membres />} />

          <Route index element={<Portefeuille />} />
          <Route path="Portefeuille" element={<Portefeuille />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
