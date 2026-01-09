import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function Profiluser() {
    type User = {
    id: number;
    lastname: string;
    firstname: string;
    phone: number;
    email: string;
    birthdate: Date;
    userpictures: string;
    };
    type Company = {
    id: number;
    CompanyName: string;
    CompanyEmail: string;
    LeaderName: string;
    SiretNumber: number;
    CompanyPhone: number;
  };
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);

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
    const fetchcompany = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/company/me`, {
          credentials: "include",
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.message);
          return;
        }
        setCompany(data);
      } catch {
        setError("Erreur serveur");
      }
    };
    fetchcompany();
   }, []);

  return (
    <main className="flex justify-center flex-col text-white text-2xl">
      <section className=" w-full bg-[url('/nature.jpg')] relative border-gray-700 shadow-xl shadow-gray-900   border-b bg-cover rounded-b-4xl bg-center h-64 inset-0">
        <div className="flex justify-center items-center h-64">
          <div className="absolute inset-0 bg-black/50">
            <div className=" relative flex justify-center md:hidden">
            </div>
          </div>
          <div className=" relative mt-3.5 w-[100%] flex justify-center items-center">
            <div className=" w-[90%] bg-[#1f1e2a] border border-gray-800 rounded-xl p-3.5">
              <div className="flex gap-11 justify-center items-center">
                <div className="w-full hidden md:block">
                </div>

                <div className="">
                  <nav className="  ">
                    <ul className="">
                      <li className="group relative">
                        <h1 className="cursor-pointer hover:text-slate-500">
                          Profil
                        </h1>
                        <ul className="group-hover:visible absolute w-64  right-0 invisible  border border-gray-900 bg-[#141518] rounded-lg px-3 py-6 flex flex-col gap-5 transition duration-200">
                          <li className="cursor-pointer hover:text-slate-500">
                            <Link to={"/modifuser"}>
                              Modifier le profil
                            </Link>
                          </li>{" "}
                          <hr />
                          <li
                            className="cursor-pointer hover:text-slate-500"
                          >
                            {company?.id && (
                              <Link to={`/ModifCompany/${company.id}`}>
                                Modifier le profil Entreprise
                              </Link>
                            )}
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="min-h-screen bg-[#0f1115] flex justify-center pt-24 px-4">
          <div className="w-full max-w-md bg-[#151821] rounded-xl p-6 shadow-md">
            <h2 className="text-white text-xl font-semibold text-center mb-6">
              Votre profil
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-400">Nom</p>
                <p className="text-white">{user?.lastname}</p>
              </div>

              <div>
                <p className="text-gray-400">Prénom</p>
                <p className="text-white">{user?.firstname}</p>
              </div>

              <div>
                <p className="text-gray-400">Téléphone</p>
                <p className="text-white">{user?.phone}</p>
              </div>

              <div>
                <p className="text-gray-400">Email</p>
                <p className="text-white">{user?.email}</p>
              </div>

              <div>
                <p className="text-gray-400">Date de naissance</p>
                <p className="text-white">
                  {user?.birthdate
                    ? new Date(user.birthdate).toLocaleDateString()
                    : ""}
                </p>
              </div>

              <div>
                  <img
                    className="w-14 h-14 rounded-full object-cover border"
                    src={user?.userpictures}
                    alt="Photo de profil"
                  />
                </div>
              </div>
            </div>
          </div>
        <div className="min-h-screen bg-[#0f1115] flex justify-center pt-24 px-4">
          <div className="w-full max-w-md bg-[#151821] rounded-xl p-6 shadow-md">
            <h2 className="text-white text-xl font-semibold text-center mb-6">
              Votre Entreprise
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-400">Nom de l'entreprise</p>
                <p className="text-white">{company?.CompanyName}</p>
              </div>

              <div>
                <p className="text-gray-400">Nom du dirigeant</p>
                <p className="text-white">{company?.LeaderName}</p>
              </div>

              <div>
                <p className="text-gray-400">Numéro de Siret</p>
                <p className="text-white">{company?.SiretNumber}</p>
              </div>

              <div>
                <p className="text-gray-400">Téléphone entreprise</p>
                <p className="text-white">{company?.CompanyPhone}</p>
              </div>

              <div>
                <p className="text-gray-400">Email entreprise</p>
                <p className="text-white">{company?.CompanyEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Profiluser;
