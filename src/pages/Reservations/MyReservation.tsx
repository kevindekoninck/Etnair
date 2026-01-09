import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

type Reservation = {
  id: number;
  ReservationDates: string[]; 
  GuestNb: number;
  TotalCost: number;
  Status: string;
  annonces: {
    id: number;
    Title: string;
    Description: string;
    Price: number;
    Covers: string[];
  };
};

function MyReservation() {
  const [error, setError] = useState<string | null>(null);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [search, setSearch] = useState("");

  const filteredReservations = reservations.filter((reservation) =>
    reservation.annonces?.Title?.toLowerCase().includes(search.toLowerCase())
  );

  // Fetch les réservations de l'utilisateur
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/reservation/me`,
          {
            credentials: "include",
          }
        );
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Accès refusé");
          return;
        }
        setReservations(data);
      } catch (err) {
        setError("Erreur serveur");
      }
    };
    fetchReservations();
  }, []);

  return (
    <main className="flex justify-center flex-col text-white text-2xl">
      {/* Header */}
      <section className=" w-full bg-[url('/nature.jpg')] relative border-gray-700 shadow-xl shadow-gray-900 border-b bg-cover rounded-b-4xl bg-center h-64 inset-0">
        <div className="flex justify-center items-center h-64">
          <div className="absolute inset-0 bg-black/50 flex justify-center items-center">
            <input
              className="border-2 p-5 rounded-lg text-lg w-[60%] bg-[#0f1013] border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
              type="search"
              placeholder="🔍 Rechercher une réservation"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Contenu */}
      <section className="p-8">
        {error && <p className="text-red-500 mb-4">{error}</p>}

        <div className="p-4 cursor-pointer">
          <Link to={"/principale"}>← Retour</Link>
        </div>

        <h1 className="text-2xl font-bold mb-6 text-center">
          Mes Réservations 🏡
        </h1>

        {reservations.length === 0 ? (
          <p className="text-gray-500 text-center">
            Aucune réservation pour le moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredReservations.map((resv) => (
              <Link key={resv.id} to={`/annoncesDetails/${resv.annonces.id}`}>
                <div className="group cursor-pointer bg-[#1f1e2a] rounded-xl overflow-hidden shadow-lg">
                  <div className="aspect-square w-full overflow-hidden">
                    {resv.annonces.Covers[0] && (
                      <img
                        src={resv.annonces.Covers[0]}
                        alt={resv.annonces.Title}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
                      />
                    )}
                  </div>

                  <div className="p-4">
                    <h2 className="font-semibold text-lg truncate">
                      {resv.annonces.Title}
                    </h2>
                    <p className="text-gray-400 text-sm truncate">
                      {resv.annonces.Description}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {resv.annonces.Price} € / nuit
                    </p>
                    <p className="text-sm text-gray-300">
                      Invités : {resv.GuestNb} | Dates :{" "}
                      {resv.ReservationDates.map((d) =>
                        new Date(d).toLocaleDateString()
                      ).join(", ")}
                    </p>
                    <p
                      className={`mt-1 font-semibold ${
                        resv.Status === "confirmed"
                          ? "text-green-400"
                          : resv.Status === "pending"
                          ? "text-yellow-400"
                          : "text-red-400"
                      }`}
                    >
                      {resv.Status.toUpperCase()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default MyReservation;
