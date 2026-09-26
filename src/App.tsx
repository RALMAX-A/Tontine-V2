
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
import Settings from "./settings";
import ProtectedRoute from "./ProtectedRoute";
import { AuthProvider } from "./AuthProvider";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<Signin />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="groupes" element={<Groupes />} />
            <Route path="groupes/:id" element={<Groupes />} />
            <Route path="membres" element={<Membres />} />
            <Route path="paiement" element={<Paiement />} />
            <Route path="historique" element={<Historique />} />
            <Route path="parametres" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
