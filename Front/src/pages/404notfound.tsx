import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen dark:bg-[#1F1F2A] bg-[#f3efe0] dark:text-white text-black  p-6">
      {/* Emoji / Illustration */}
      <div className="text-[10rem] animate-bounce">🏠❌</div>

      {/* Texte principal */}
      <h1 className="text-6xl font-extrabold mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl mb-6 text-center">
        Oups… La page que tu cherches s’est enfuie 🏃‍♂️💨
      </h2>
      <p className="text-center text-white/80 mb-8">
        Peut-être que la maison a été louée ou elle n’a jamais existé… Mais pas
        de panique, tu peux revenir sur la page d’accueil !
      </p>

      {/* Bouton retour accueil */}
      <button
        onClick={() => navigate("/")}
        className="bg-white text-blue-600 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-purple-100 transition-all"
      >
        🏡 Retour à l’accueil
      </button>
    </div>
  );
}

export default NotFoundPage;
