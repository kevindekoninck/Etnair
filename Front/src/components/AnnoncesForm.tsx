import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import * as React from "react";
import CalendarAnnonce from "../components/CalendarAnnonces";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMap } from "react-leaflet";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";

const DefaultIcon = L.icon({
  iconUrl: markerIconPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function AnnoncesForm() {
  type Category = {
    id: number;
    name: string;
  };
  type Position = {
    lat: number;
    lon: number;
  };

  const [position, setPosition] = useState<Position | null>(null);

  const navigate = useNavigate();

  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");
  const [Price, setPrice] = useState<number | "">("");
  const [Locations, setLocations] = useState("");
  const [nbGuest, setGuest] = useState<number | "">("");

  const [tagsInput, setTagsInput] = useState("");
  const [Tags, setTags] = useState<string[]>([]);

  const [equipmentsInput, setEquipmentsInput] = useState("");
  const [Equipments, setEquipments] = useState<string[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | "">("");

  const [files, setFiles] = useState<File[]>([]);
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);

  const [error, setError] = useState<string | null>(null);

  const userId = JSON.parse(localStorage.getItem("user") || "{}").id;

  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // mois 0-index
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formattedDates = selectedDates.map(formatLocalDate).sort();
  const firstDate = formattedDates[0];

  const inputStyle =
    "dark:bg-[#0f1013] bg-[#ebe6d3] border dark:border-white/10 border-black/10  rounded-xl px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      formData.append("Title", Title);
      formData.append("Description", Description);
      formData.append("Price", String(Price));
      formData.append("Locations", Locations);
      formData.append("nbGuest", String(nbGuest));
      formData.append("userId", String(userId));
      formData.append("categoryId", String(selectedCategory));
      formData.append("first_date", firstDate);
      formData.append("dates", JSON.stringify(formattedDates));

      Tags.forEach((tag) => formData.append("Tags[]", tag));
      Equipments.forEach((eq) => formData.append("Equipments[]", eq));
      files.forEach((file) => formData.append("Covers", file));

      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/annonces`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Erreur lors de l'ajout");
        return;
      }

      navigate("/MyAnnonces");
    } catch {
      setError("Erreur serveur");
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/category`,
          {
            credentials: "include",
          }
        );
        const data = await res.json();
        if (!res.ok) return setError("Erreur catégories");
        setCategories(data);
      } catch {
        setError("Erreur serveur");
      }
    };
    fetchCategories();
  }, []);
  useEffect(() => {
    if (Locations.length < 5) return;

    const timeout = setTimeout(async () => {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          Locations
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
  }, [Locations]);

  function RecenterMap({ position }: { position: [number, number] }) {
    const map = useMap();

    useEffect(() => {
      map.setView(position, 14);
    }, [position, map]);

    return null;
  }
  return (
    <section className="w-full p-6 h-screen">
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <div className="p-9 cursor-pointer text-white">
        <Link to={"/MyAnnonces"}>
          <h1>← Retour</h1>
        </Link>
      </div>

      <div className="flex justify-center">
        <div className="w-full md:w-[100%] lg:w-1/2 bg-[#e8d8a7] dark:bg-[#141518] rounded-lg p-6 ">
          <h1 className="text-center text-white text-2xl font-bold mb-6">
            Publier une annonces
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
                value={Title}
                onChange={(e) => setTitle(e.target.value)}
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
                value={Description}
                onChange={(e) => setDescription(e.target.value)}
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
                value={Price}
                onChange={(e) =>
                  setPrice(e.target.value === "" ? "" : Number(e.target.value))
                }
                className={inputStyle}
                placeholder="125 "
              />
            </div>

            {/* Adresse */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Adresse :</label>
              <input
                required
                value={Locations}
                onChange={(e) => setLocations(e.target.value)}
                className={inputStyle}
                type="text"
                placeholder="Paris 15"
              />
            </div>

            {/* Tags */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Tags :</label>
              <input
                required
                value={tagsInput}
                onChange={(e) => {
                  const value = e.target.value;
                  setTagsInput(value);
                  setTags(
                    value
                      .split(",")
                      .map((tag) => tag.trim())
                      .filter((tag) => tag !== "")
                  );
                }}
                className={inputStyle}
                type="text"
                placeholder="wifi, parking, balcon"
              />
            </div>

            {/* Equipements */}
            <div className="flex flex-col">
              <label className="text-white mb-1">Équipements :</label>
              <input
                required
                value={equipmentsInput}
                onChange={(e) => {
                  const value = e.target.value;
                  setEquipmentsInput(value);
                  setEquipments(
                    value
                      .split(",")
                      .map((eq) => eq.trim())
                      .filter((eq) => eq !== "")
                  );
                }}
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
                value={nbGuest}
                onChange={(e) => setGuest(Number(e.target.value))}
                className={inputStyle}
                type="number"
                placeholder="8"
              />
            </div>

            {/* Catégorie */}
            <div className="flex flex-col md:col-span-1">
              <label className="text-white mb-1">Catégorie :</label>
              <select
                className="border-2 rounded-lg p-2 w-[80%] text-white"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(Number(e.target.value))}
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map((cat: Category) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-white mb-1">Photos :</label>
              <input
                type="file"
                name="Covers"
                multiple
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files) setFiles(Array.from(e.target.files));
                }}
                className=" file:py-2 file:px-4
                            file:rounded-xl file:border-0
                            file:bg-white file:text-black
                            hover:file:bg-gray-200
                            text-white md:col-span-1"
              />
            </div>

            <div className="flex flex-col md:col-span-3 justify-center w-full">
              <div className="">
                <label className="text-white mb-2 block font-medium">
                  Disponibilités
                </label>

                <div className=" p-4 rounded-lg w-full bg-[#f4efe2] dark:bg-[#141518] text-black  flex justify-center ">
                  <div>
                    {" "}
                    <CalendarAnnonce
                      fromDate={
                        new Date(new Date().setDate(new Date().getDate() + 1))
                      } // demain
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
                    <RecenterMap position={[position.lat, position.lon]} />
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
                  Publier l’annonce
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default AnnoncesForm;
