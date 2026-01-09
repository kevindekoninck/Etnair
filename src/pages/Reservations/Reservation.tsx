import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import * as React from "react";
import CalendarAnnonce from "../../components/CalendarAnnonces";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";

const DefaultIcon = L.icon({
  iconUrl: markerIconPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
type Annonce = {
  id: number;
  Title: string;
  Description: string;
  Price: number;
  Covers: string[];
  Statut: string;
  Tags: string[];
  Equipments: string[];
  firstDate: Date;
  Locations: string;
  nbGuest: number;
  dates: Date[];
  userId: number;
};

function PrincipalePage() {
  type Position = {
    lat: number;
    lon: number;
  };
  const { id } = useParams();
  const [annonce, setAnnonce] = useState<Annonce | null>(null);

  const [position, setPosition] = useState<Position | null>(null);

  const navigate = useNavigate();

  const [selectedDates, setSelectedDates] = useState<Date[]>([]);

  const [error, setError] = useState<string | null>(null);

  const [guestNb, setGuestNb] = useState(1);
  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // mois 0-index
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const inputStyle =
    "dark:bg-[#0f1013] bg-[#ebe6d3] border dark:border-white/10 border-black/10  rounded-xl px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition";

  useEffect(() => {
    const fetchAnnonce = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/annonces/${id}`,
          {
            credentials: "include",
          }
        );
        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Accès refusé");
          return;
        }

        setAnnonce(data);
      } catch {
        setError("Erreur serveur");
      }
    };

    fetchAnnonce();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!annonce || !id) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/reservation`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            GuestNb: guestNb,
            annoncesId: Number(id),
            dates: selectedDates.map(formatLocalDate),
            // où formatLocalDate est la fonction qui renvoie YYYY-MM-DD sans décalage
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      navigate("/MyAnnonces");
    } catch (error) {
      console.error(error);
      setError("Erreur serveur");
    }
  };
  useEffect(() => {
    if (annonce?.Locations.length == null || annonce?.Locations.length < 5)
      return;

    const timeout = setTimeout(async () => {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          annonce.Locations
        )}`
      );
      const data = await res.json();

      if (data.length > 0) {
        setPosition({
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
        });
      }
    }, 600);

    return () => clearTimeout(timeout);
  }, [annonce?.Locations]);

  return (
    <section className="w-full p-6 h-screen">
      <div className="p-9 cursor-pointer text-white">
        <Link to={"/MyAnnonces"}>
          <h1>← Retour</h1>
        </Link>
      </div>

      <div className="flex justify-center">
        <div className="w-full md:w-[100%] lg:w-1/2 bg-[#e8d8a7] dark:bg-[#141518] rounded-lg p-6 ">
          <h1 className="text-center text-white text-2xl font-bold mb-6">
            Réserver une annonces
          </h1>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Titre */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Titre :</label>
              <input
                required
                value={annonce?.Title}
                className={inputStyle}
                type="text"
                placeholder="Ajouter un Titre "
              />
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Description :</label>
              <textarea
                required
                value={annonce?.Description}
                className={inputStyle}
                placeholder="Ajouter une description"
              />
            </div>

            {/* Prix */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Prix :</label>
              <input
                required
                type="number"
                value={annonce?.Price}
                className={inputStyle}
                placeholder="125 "
              />
            </div>

            {/* Adresse */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Adresse :</label>
              <input
                required
                value={annonce?.Locations}
                className={inputStyle}
                type="text"
                placeholder="Paris 15"
              />
            </div>

            {/* Equipements */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Équipements :</label>
              <input
                required
                value={annonce?.Equipments}
                className={inputStyle}
                type="text"
                placeholder="TV, Wifi, Clim"
              />
            </div>
            <div>
              <label className="text-white mb-1" htmlFor="">
                Guest Nb :
              </label>
              <input
                required
                max={annonce?.nbGuest}
                className={inputStyle}
                min={1}
                value={guestNb}
                onChange={(e) => setGuestNb(Number(e.target.value))}
                type="number"
                placeholder="8"
              />
            </div>

            <div className="flex flex-col md:col-span-3 justify-center w-full">
              <div className="">
                <label className="text-white mb-2 block font-medium">
                  Disponibilités
                </label>

                <div className=" p-4 rounded-lg w-full dark:text-white text-black  flex justify-center max-w-md mx-auto">
                  <div>
                    {" "}
                    <CalendarAnnonce
                      dates={annonce?.dates ?? []}
                      onSelect={(dates) => setSelectedDates(dates ?? [])}
                    />
                  </div>
                </div>
                <p className="text-xs text-white/50 mt-2 text-center">
                  Sélectionne plusieurs dates disponibles
                </p>
              </div>
              <div className="w-full h-64">
                {position && (
                  <MapContainer
                    center={[position.lat, position.lon]}
                    zoom={14}
                    className="h-full w-full"
                  >
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Marker
                      position={[position.lat, position.lon]}
                      icon={DefaultIcon}
                    />
                  </MapContainer>
                )}
              </div>

              {/* Bouton */}
              <div className="md:col-span-2 flex justify-end mt-4">
                <button
                  type="submit"
                  className="w-full md:w-auto bg-white text-black px-8 py-3 rounded-xl 
  font-semibold hover:bg-gray-200 transition-all duration-200 shadow-lg"
                >
                  Reserver l’annonce
                </button>
              </div>
              {error && (
                <p className="text-red-500 text-center mb-4">{error} </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default PrincipalePage;
