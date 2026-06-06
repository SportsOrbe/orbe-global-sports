import { Routes, Route } from "react-router";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Pricing from "@/pages/Pricing";
import Predictions from "@/pages/Predictions";
import Leaderboard from "@/pages/Leaderboard";
import Fixtures from "@/pages/Fixtures";
import Teams from "@/pages/Teams";
import Groups from "@/pages/Groups";
import Rules from "@/pages/Rules";
import Reglas from "@/pages/Reglas";
import Terminos from "@/pages/Terminos";
import Privacidad from "@/pages/Privacidad";
import Cookies from "@/pages/Cookies";
import Comodines from "@/pages/Comodines";
import Pools from "@/pages/Pools";
import Admin from "@/pages/Admin";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/reglas" element={<Reglas />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/comodines" element={<Comodines />} />
        <Route path="/pools" element={<Pools />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
