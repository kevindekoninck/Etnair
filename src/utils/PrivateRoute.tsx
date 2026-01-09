import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    // Tu peux afficher un loader ici pendant que le user est récupéré
    return <div>Chargement...</div>;
  }

  return user ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoutes;
