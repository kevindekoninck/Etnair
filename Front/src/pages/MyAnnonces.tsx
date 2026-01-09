import { Link } from "react-router-dom";
import { useState } from "react";

type Annonce = {
  id: number;
  Title: string;
  Description: string;
  Price: number;
  Covers: string;
  Statut: string;
};

function CreateAnnonces() {
  const [error, setError] = useState<string | null>(null);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const filteredAnnonces = annonces.filter((annonce) =>
    annonce.Title?.toLowerCase().includes(search.toLowerCase())
  );
  const fetchAnnonces = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/annonces/validated/me`,
        {
          credentials: "include",
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Accès refusé");
        return;
      }
      setAnnonces(data);
    } catch {
      setError("Erreur serveur");
    }
  };

  const fetchAllAnnonces = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/annonces/me`,
        {
          credentials: "include",
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Accès refusé");
        return;
      }
      setAnnonces(data);
    } catch {
      setError("Erreur serveur");
    }
  };

  return (
    <main className="flex justify-center flex-col text-white text-2xl">
      {/*Debuts du header immersive */}
      <section className=" w-full bg-[url('/nature.jpg')] relative border-gray-700 shadow-xl shadow-gray-900   border-b bg-cover rounded-b-4xl bg-center h-64 inset-0">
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
            <div className=" w-[90%] bg-[#1f1e2a] border border-gray-800 rounded-xl p-3.5">
              <div className="flex gap-11 justify-center items-center">
                <div className="w-full hidden md:block">
                  <input
                    className="border-2 p-5 rounded-lg text-lg md:w-[60%] bg-[#0f1013] border border-white/10 rounded-lg px-4 py-6 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                    type="search"
                    placeholder="🔍 Rechercher une destination"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex justify-end  items-center w-full gap-5">
                  <nav className="  ">
                    <ul className="">
                      <li className="group relative">
                        <h1 className="cursor-pointer hover:text-slate-500">
                          Annonces
                        </h1>
                        <ul className="group-hover:visible absolute w-64  right-0 invisible  border border-gray-900 bg-[#141518] rounded-lg px-3 py-6 flex flex-col gap-5 transition duration-200">
                          <li className="cursor-pointer hover:text-slate-500">
                            <Link to={"/FormAnnonces"}>
                              Ajouter une annonces
                            </Link>
                          </li>{" "}
                          <hr />
                          <li
                            className="cursor-pointer hover:text-slate-500"
                            onClick={fetchAllAnnonces}
                          >
                            Toutes mes annonces
                          </li>{" "}
                          <hr />
                          <li
                            className="cursor-pointer hover:text-slate-500"
                            onClick={fetchAnnonces}
                          >
                            Mes annonces validés
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </nav>
                  <h1 className="text-sm md:text-2xl hover:text-amber-200">
                    {" "}
                    Réservations
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Fin du header immersive */}
      <section>
        <div>
          {error && <p className="text-red-500 text-center mt-4">{error}</p>}
          <div className="p-8">
            <div className="p-9 cursor-pointer">
              <Link to={"/principale"}>
                <h1>← Retour</h1>
              </Link>
            </div>
            <div className="flex justify-center">
              <h1 className="text-2xl font-bold mb-6">Vos Logements 🏡 </h1>
            </div>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            {annonces.length === 0 ? (
              <p className="text-gray-500">
                Aucune annonce disponible pour le moment.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {filteredAnnonces.map((annonce) => (
                  <Link key={annonce.id} to={`/annoncesDetails/${annonce.id}`}>
                    <div className="group cursor-pointer">
                      <div className="aspect-square w-full overflow-hidden rounded-xl bg-gray-200">
                        <img
                          src={annonce.Covers}
                          alt={annonce.Title}
                          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>

                      {/* Détails de l'annonce */}
                      <div className="mt-3">
                        <div className="flex justify-between items-center">
                          <h2 className="font-semibold text-base ">
                            {annonce.Title}
                          </h2>
                        </div>

                        <p className="text-sm text-gray-500 ">
                          {annonce.Description}
                        </p>

                        <p className="mt-1 text-sm font-semibold">
                          {annonce.Price} €{" "}
                          <span className="font-normal text-gray-600">
                            par nuit
                          </span>
                        </p>
                        <p className="text-red-600">{annonce.Statut}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      {showForm && (
        <div className="absolute bg-[#0a061dc8] w-full h-screen flex flex-col justify-center items-center">
          <div className="flex justify-between w-[40%]">
            <div className="p-1.5">
              <h1 onClick={() => setShowForm(!showForm)}>❌</h1>
            </div>
            <div className="p-1.5">
              <h1>Formulaire</h1>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default CreateAnnonces;
