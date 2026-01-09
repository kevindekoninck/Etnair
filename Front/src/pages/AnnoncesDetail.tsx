import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper.css";
import CalendarAnnonce from "../components/CalendarAnnonces";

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

type User = {
  id: number;
  lastname: string;
  firstname: string;
  phone: number;
  userpictures: string;
};

function AnnonesDetails() {
  const { id } = useParams();
  const [error, setError] = useState<string | null>(null);
  const [annonce, setAnnonce] = useState<Annonce | null>(null);
  const [user, setUser] = useState<User | null>(null);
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

  useEffect(() => {
    if (!annonce?.userId) return;

    const fetchUser = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/users/${annonce.userId}`,
          {
            credentials: "include",
          }
        );

        const Userdata = await res.json();

        if (!res.ok) {
          setError(Userdata.message || "Accès refusé");
          return;
        }

        setUser(Userdata);
      } catch {
        setError("Erreur serveur");
      }
    };

    fetchUser();
  }, [annonce?.userId]);

  if (!user || !annonce) {
    return <p>Chargement...</p>;
  }

  return (
    <section className="w-full bg-[#fffae4] dark:bg-[#0f1014] ">
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
      <div className="w-[100%] md:w-[70%] mx-w-[80%] min-w-[70%]">
        <div className="p-9 cursor-pointer text-black dark:text-white">
          <Link to={"/principale"}>
            <h1>← Retour</h1>
          </Link>
        </div>
        <section className=" md:flex md:justify-center">
          <div
            key={annonce.id}
            className="md:flex rounded-l-lg bg-[#cdc5a4] dark:bg-[#141518] md:w-[80%]  cursor-pointer"
          >
            <section className=" flex justify-center items-center  flex-col  w-full">
              {/*Affichage des photos */}
              <div className="w-[80%] ">
                <Swiper>
                  {annonce.Covers.map((picture, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={picture}
                        alt={`cover-${index}`}
                        className="w-full h-[420px] object-cover"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="md:flex justify-center hidden ">
                  <p className="text-sm text-black dark:text-white text-center p-1">
                    {annonce.Description}
                  </p>
                </div>
              </div>
              <div className="hidden md:grid grid-cols-2 gap-2 mt-3 w-[60%] text-black dark:text-white">
                {annonce.Equipments.map((item, index) => (
                  <div
                    key={index}
                    className="text-sm px-3 py-2 rounded-md bg-white/5 border border-white/10"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>
            {/* Détails de l'annonce */}
            <section className=" rounded-r-lg md:w-[60%] bg-[#cdc5a4] dark:bg-[#141518]">
              <div className=" bg-[#cdc5a4] dark:bg-[#141518] md:border-0  border-t-2  flex flex-col justify-center  rounded-t-2xl">
                <div className="flex justify-center items-center">
                  <h2 className="font-semibold mt-4 text-2xl text-center  md:text-4xl text-black dark:text-white">
                    {annonce.Title}
                  </h2>
                </div>
              </div>
              <section className="p-3.5 text-black dark:text-white">
                <div className="flex items-center gap-4 p-4 bg-[#efecde] dark:bg-white/5 rounded-xl mt-4 border dark:border-white/10 border-black/50">
                  <img
                    className="w-14 h-14 rounded-full object-cover border"
                    src={user.userpictures}
                    alt="Photo de profil"
                  />
                  <div>
                    <h1 className="text-lg font-semibold">{user.firstname}</h1>
                    <p className="text-xs text-black dark:text-white">Hôte</p>
                  </div>
                </div>

                <div className="p-4 mt-4 mb-4 bg-[#efecde] dark:bg-white/5 rounded-xl border dark:border-white/10 border-black/50">
                  <h1 className="text-xl font-semibold mb-2"> Localisation</h1>
                  <p className="text-sm text-black dark:text-white">
                    {annonce.Locations}
                  </p>
                </div>
                <section className="bg-[#efecde] dark:bg-white/5 p-5 rounded-xl border dark:border-white/10 border-black/50">
                  <div className="flex justify-between">
                    <p className="mt-2 text-2xl font-bold p-2">
                      {annonce.Price} €
                      <span className="text-sm font-normal text-black dark:text-white">
                        {" "}
                        / nuit
                      </span>
                    </p>
                    <p className="mt-2 text-xl font-bold p-2">
                      Max Guest : {annonce.nbGuest}
                    </p>
                  </div>

                  <div className=" p-4 rounded-lg w-full max-w-md mx-auto">
                    <CalendarAnnonce
                      dates={annonce.dates} // tableau de dates disponibles
                      onSelect={(date) =>
                        console.log("Date sélectionnée :", date)
                      }
                    />
                  </div>
                </section>
                <div className=" p-1.5">
                  <div className="p-5 flex justify-between">
                    <Link to={`/reservation/${annonce.id}`}>
                      <button className="hover:text-amber-100">Reserver</button>
                    </Link>
                  </div>
                </div>
              </section>
            </section>
          </div>
        </section>
      </div>
    </section>
  );
}

export default AnnonesDetails;
