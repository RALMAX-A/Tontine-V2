
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout";
import Dashboard from "./dashboard";
import Groupes from "./groupes";
import Membres from "./membre";
import Paiement from "./paiement";
import Historique from "./historique";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route index element={<Groupes />} />
          <Route path="groupes" element={<Groupes />} />

          <Route index element={<Membres />} />
          <Route path="Membres" element={<Membres />} />

          <Route index element={<Paiement />} />
          <Route path="Paiement" element={<Paiement />} />

          <Route index element={<Historique />} />
          <Route path="Historique" element={<Historique />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
