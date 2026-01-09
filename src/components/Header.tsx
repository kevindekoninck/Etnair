import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";

type Users = {
  login: string;
  isadmin: boolean;
};

function Header() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [user, setUser] = useState<Users | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/users/me`,
          {
            credentials: "include",
          }
        );

        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Accès refusé");
          return;
        }

        setUser(data);
      } catch {
        setError("Erreur serveur");
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    if (!window.confirm("Voulez-vous vraiment vous déconnecter ?")) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/auth/logout`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Erreur lors de la déconnexion");
      }

      // Vider le contexte auth
      setUser(null);
      await refreshUser();
      navigate("/");
    } catch (err) {
      alert("Erreur réseau");
    }
  };

  return (
    <header className="w-full px-4 py-3 dark:bg-[#20222b] bg-amber-100 text-black border-b border-white/10 dark:text-white">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="w-[6%]">
          {/* Logo clair */}
          <img src="/etnalogo.png" alt="Logo" className="block dark:hidden" />

          {/* Logo sombre */}
          <img
            src="/etnalogoBlanc.png"
            alt="Logo"
            className="hidden dark:block"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Toggle thème */}
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-lg border bg-white text-black dark:bg-[#141518] dark:hover:bg-black/10 dark:hover:text-black dark:text-white transition"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* Admin / Profil */}
          {user?.isadmin ? (
            <button
              className="px-3 py-1 rounded-lg border bg-white text-black dark:bg-[#141518] dark:hover:bg-red-500/10 dark:hover:text-orange-500 dark:text-white transition"
              onClick={() => navigate("/Admin")}
            >
              🛠️ Admin
            </button>
          ) : (
            <button onClick={() => navigate("/Profiluser")}>Profil</button>
          )}

          {/* Logout */}
          {user?.login ? (
            <button
              onClick={handleLogout}
              className="px-3 py-1 rounded-lg border bg-white text-black dark:bg-[#141518] dark:hover:bg-red-500/10 dark:hover:text-red-500 dark:text-white transition"
            >
              ⏻ Déconnexion
            </button>
          ) : (
            <button></button>
          )}
        </div>
      </div>

      {error && (
        <p className="text-red-400 text-sm mt-2 text-center text-transparent">
          {error}
        </p>
      )}
    </header>
  );
}

export default Header;
