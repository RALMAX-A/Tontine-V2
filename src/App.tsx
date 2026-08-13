
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout";
import Dashboard from "./dashboard";
import Groupes from "./groupes";
import Membres from "./membre";
import Paiement from "./paiement";
import Historique from "./historique";
import Login from "./Login";
import Signin from "./Signin";
import { useState } from "react";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes (no layout required) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signin" element={<Signin />} />

        {/* Protected routes (require layout) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="groupes" element={<Groupes />} />

          <Route path="membres" element={<Membres />} />

          <Route path="paiement" element={<Paiement />} />

          <Route path="historique" element={<Historique />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
