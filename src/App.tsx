import { Routes, Route } from "react-router-dom";
import PrivateRoutes from "./utils/PrivateRoute";
import LandingPage from "./pages/LandinPage";
import Header from "./components/Header";
import PrincipalePage from "./pages/AllAnnonces";
import AnnonesDetails from "./pages/AnnoncesDetail";
import MyAnnonces from "./pages/MyAnnonces";
import FormAnnonces from "./components/AnnoncesForm";
import Admin from "./pages/Admin/AdminPages";
import AdminAnnonces from "./pages/Admin/AdminAnnonces";
import LoginPage from "./pages/LoginPage";
import Reservation from "./pages/Reservations/Reservation";
import MyReservation from "./pages/Reservations/MyReservation";
import Footer from "./components/Footer";
import NotFoundPage from "./pages/404notfound";
import ModifUser from "./pages/User/modifUser";
import Profiluser from "./pages/User/Profiluser";
import ModifCompany from "./pages/Company/ModifCompany";
import "leaflet/dist/leaflet.css";

function App() {
  return (
    <div className="">
      <Header />

      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<PrivateRoutes />}>
          <Route path="/principale" element={<PrincipalePage />} />
          <Route path="/profiluser" element={<Profiluser />} />
          <Route path="/ModifCompany/:id" element={<ModifCompany />} />
          <Route path="/modifuser" element={<ModifUser />} />
          <Route path="/annoncesDetails/:id" element={<AnnonesDetails />} />
          <Route path="/reservation/:id" element={<Reservation />} />
          <Route path="/MyReservation" element={<MyReservation />} />
          <Route path="/MyAnnonces" element={<MyAnnonces />} />
          <Route path="/FormAnnonces" element={<FormAnnonces />} />
          <Route path="/Admin" element={<Admin />} />
          <Route path="/AdminAnnonces/:id" element={<AdminAnnonces />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
