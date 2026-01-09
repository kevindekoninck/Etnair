import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PrincipalePage() {
  const { user } = useAuth(); // ok, car AuthProvider englobe App

  if (!user) return <p>Chargement...</p>; // tu peux mettre un loader
  console.log("USER:", user);
  type Annonce = {
    id: number;
    Title: string;
    Description: string;
    Price: number;
    Covers: string[];
    Statut: string;
    totalPages: number;
  };
  type User = {
    id: number;
    lastname: string;
    firstname: string;
    phone: number;
    userpictures: string;
  };
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [users, setUser] = useState<User>();
  const filteredAnnonces = annonces.filter((annonce) =>
    annonce.Title?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const fetchAnnonces = async () => {
      try {
        const res = await fetch(
          `${
            import.meta.env.VITE_BACKEND_URL
          }/annonces/validated?page=${page}&limit=18`,
          {
            credentials: "include",
          }
        );
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Accès refusé");
          return;
        }
        setAnnonces(data.annonces);
        setTotalPages(data.totalPages);
      } catch {
        setError("Erreur serveur");
      }
    };
    fetchAnnonces();
  }, [page]);

  useEffect(() => {
    const fetchUsers = async () => {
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
    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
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
    fetchUsers();
  }, []);

  return (
    <main className="flex justify-center flex-col dark:text-white text-black  text-2xl">
      {/*Debuts du header immersive */}
      <section className=" w-full bg-[url('/nature.jpg')] relative border-gray-700 shadow-xl shadow-gray-900  overflow-hidden border-b bg-cover rounded-b-4xl bg-center h-64 inset-0">
        <div className="flex justify-center items-center h-64">
          <div className="absolute inset-0 bg-black/50">
            <div className=" relative flex justify-center md:hidden">
              <input
                className="border-2 p-5 rounded-lg text-lg md:w-[40%]"
                type="search"
                placeholder="🔍 Rechercher une destination"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className=" relative mt-3.5 w-[100%] flex justify-center items-center">
            <div className=" w-[90%] dark:bg-[#1f1e2a] bg-[#f3efe0] border border-gray-800 rounded-xl p-3.5">
              <div className="flex gap-11 justify-center items-center">
                <div className="w-full hidden md:block">
                  <input
                    className="border-2 p-5 rounded-lg text-lg md:w-[40%] dark:bg-[#0f1013] bg-[#cdc6ae] text-black border border-white/10 rounded-lg px-4 py-6 dark:text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                    type="search"
                    placeholder="🔍 Rechercher une destination"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <Link to="/MyAnnonces">
                  <h1 className="text-sm md:text-2xl"> Annonces</h1>
                </Link>
                <Link to={"/MyReservation"}>
                  {" "}
                  <h1 className="text-sm md:text-2xl"> Réservations</h1>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Fin du header immersive */}
      <section>
        <div>
          <div className="p-8 ">
            <section className="flex justify-center mb-16 w-full">
              <div className="flex flex-col text-center gap-2">
                <h1 className="text-5xl font-bold">
                  Bienvenue {users?.firstname}
                </h1>

                <h2 className="text-xl text-gray-300">
                  À la recherche d’un logement ?
                </h2>

                <p className="text-gray-400">
                  Toutes les annonces disponibles sont juste ici.
                </p>
              </div>
            </section>
            <div className="flex justify-between">
              <h1 className="text-2xl font-bold mb-6">Logements disponibles</h1>
              <select name="" id="">
                <option value="">Filtre</option>
                <option value=""></option>
                <option value=""></option>
              </select>
            </div>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            {annonces.length === 0 ? (
              <p className="text-gray-500">
                Aucune annonce disponible pour le moment.
              </p>
            ) : (
              <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {filteredAnnonces.map((annonce) => (
                  <Link key={annonce.id} to={`/annoncesDetails/${annonce.id}`}>
                    {" "}
                    <div className="group cursor-pointer">
                      <div className="aspect-square w-full overflow-hidden rounded-t-xl bg-gray-200">
                        {annonce.Covers.map((picture) => (
                          <img
                            src={picture}
                            alt={annonce.Title}
                            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
                          />
                        ))}
                      </div>

                      {/* Détails de l'annonce */}
                      <div className=" dark:bg-[#1e1f29] bg-[#cbcdad] p-3.5 rounded-b-xl">
                        <div className="flex justify-between items-center">
                          <h2 className="font-semibold text-base truncate">
                            {annonce.Title}
                          </h2>
                        </div>

                        <p className="text-sm text-gray-500 truncate">
                          {annonce.Description}
                        </p>

                        <p className="mt-1 text-sm font-semibold">
                          {annonce.Price} €{" "}
                          <span className="font-normal text-gray-600">
                            par nuit
                          </span>
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="flex justify-center gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          className="px-4 py-2 rounded bg-gray-700 text-white disabled:opacity-50"
        >
          Précédent
        </button>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          className="px-4 py-2 rounded bg-gray-700 text-white disabled:opacity-50"
        >
          Suivant
        </button>
      </div>
    </main>
  );
}

export default PrincipalePage;
