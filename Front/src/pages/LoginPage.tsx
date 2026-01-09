import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

type ApiError = {
  path: string;
  msg: string;
};
function LoginPage() {
  const { user } = useAuth();

  const [Login, setLogin] = useState("");
  const [Password, setPassword] = useState("");
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [BirthDate, setBirthDate] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  // Gestion des erreur
  const [Globalerror, setGlobalError] = useState<string | null>(null);
  const [errors, setErrors] = useState<ApiError[]>([]);
  const getError = (field: string): string | undefined => {
    return errors.find((e: ApiError) => e.path === field)?.msg;
  };

  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(true);
  const { refreshUser } = useAuth();

  const inputStyle =
    "bg-[#0f1013] border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition";
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/users/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include", // cookie envoyé
          body: JSON.stringify({ login: Login, password: Password }),
        }
      );

      if (!res.ok) {
        const data = await res.json();
        setGlobalError(data.error || "Erreur login");
        return;
      }

      // Récupère l'utilisateur avec le cookie
      await refreshUser();

      // Redirection après récupération
      navigate("/principale");
    } catch {
      setGlobalError("Erreur serveur");
    }
  };

  const handleSubmit2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setGlobalError(null);

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          login: Login,
          password: Password,
          firstname: FirstName,
          lastname: LastName,
          birthdate: BirthDate,
          email: Email,
          phone: Phone,
          isadmin: false,
          userpictures: "",
        }),
      });

      const data = await res.json();
      console.log("Réponse API brute :", data);

      if (!res.ok) {
        // Cas express-validator
        if (data.errors) {
          setErrors(data.errors);
          console.log("errors reçues :", data.errors);
        }
        //  Cas erreur simple
        else if (data.error) {
          setGlobalError(data.error);
        }
        return;
      }

      navigate("/");
    } catch (err) {
      setGlobalError("Erreur serveur");
    }
  };
  if (user) {
    return <Navigate to="/principale" replace />;
  }
  console.log("errors state :", errors);
  return (
    <main className=" w-full ">
      <section>
        <section className="flex justify-center mb-64 mt-64" id="form">
          <div className=" md:w-[30%] w-[90%] flex justify-between flex-col">
            {showForm && (
              <form
                onSubmit={handleSubmit}
                className="w-full bg-[#16181e] rounded-2xl overflow-hidden shadow-xl border border-white/10"
              >
                <div className="relative h-44 bg-[url('/bgimage.avif')] bg-cover bg-center">
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative flex h-full items-center justify-center">
                    <h1 className="text-2xl text-white font-semibold">
                      Connexion
                    </h1>
                  </div>
                </div>

                <div className="p-3 mt-8">
                  <h1>Renseignez vos identifiants</h1>
                </div>

                <div className="flex justify-center">
                  <div className="flex flex-col justify-center w-[60%] gap-5">
                    <input
                      type="text"
                      className={inputStyle}
                      placeholder="Login"
                      value={Login}
                      onChange={(e) => setLogin(e.target.value)}
                      required
                    />

                    <input
                      type="password"
                      className={inputStyle}
                      placeholder="Password"
                      value={Password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {Globalerror && (
                  <p className="text-red-500 text-center mt-4">{Globalerror}</p>
                )}

                <div className="flex justify-center w-[100%] gap-28 mt-12 mb-20">
                  <div className="flex gap-14">
                    <button
                      type="submit"
                      className="px-6 p-2 rounded-lg hover:bg-blue-900 cursor-pointer bg-[#121316] text-white border border-gray-700 hover:text-white transition"
                    >
                      Connexion
                    </button>
                  </div>
                </div>
                {Globalerror && (
                  <p className="text-red-500 text-center mt-4">{Globalerror}</p>
                )}
              </form>
            )}
            {!showForm && (
              <form
                onSubmit={handleSubmit2}
                id="form2"
                className="w-full bg-[#16181e] rounded-2xl overflow-hidden shadow-xl border border-white/10"
              >
                <div className="relative h-44 bg-[url('/bgimage.avif')] bg-cover bg-center">
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative flex h-full items-center justify-center">
                    <h1 className="text-2xl text-white font-semibold">
                      Inscription
                    </h1>
                  </div>
                </div>

                <div className="p-3 mt-8">
                  <h1>Renseignez vos identifiants</h1>
                </div>

                <div className="flex justify-center">
                  <div className=" justify-center w-[97%] gap-5 grid grid-cols-2">
                    <input
                      type="text"
                      className={inputStyle}
                      placeholder="Login"
                      value={Login}
                      onChange={(e) => setLogin(e.target.value)}
                      required
                    />

                    <div className="flex flex-col gap-1">
                      <input
                        type="password"
                        className={inputStyle}
                        placeholder="Password"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />

                      {getError("password") && (
                        <span className="text-red-500 text-xs">
                          {getError("password")}
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      className={inputStyle}
                      placeholder="Lastname"
                      value={LastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      className={inputStyle}
                      placeholder="Firstname"
                      value={FirstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                    <input
                      type="date"
                      className={inputStyle}
                      placeholder="BirthDate"
                      value={BirthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      required
                    />
                    <input
                      type="number"
                      className={inputStyle}
                      placeholder="Phone"
                      value={Phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                    <div className="flex flex-col gap-1">
                      <input
                        type="email"
                        className="bg-[#0f1013] border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition md:col-span-2"
                        placeholder="Email"
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    {getError("email") && (
                      <p className="text-red-500 text-sm">
                        {getError("email")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end items-end w-[100%] gap-28 mt-12 p-3.5">
                  <div className="flex gap-14">
                    <button
                      type="submit"
                      className="px-6 p-2 rounded-lg hover:bg-blue-900 cursor-pointer bg-[#121316] text-white border border-gray-700 hover:text-white transition"
                    >
                      Inscription
                    </button>
                  </div>
                </div>
              </form>
            )}
            <div className="flex justify-between w-full mt-20">
              <button
                onClick={() => navigate("/")}
                className="px-6 p-2 rounded-lg hover:bg-[#390609] cursor-pointer bg-[#161212] text-white border border-gray-700 hover:text-white transition"
              >
                Annuler
              </button>
              <button
                onClick={() => setShowForm(!showForm)}
                className="px-6 p-2 rounded-lg hover:bg-blue-900 cursor-pointer bg-[#121316] text-white border border-gray-700 hover:text-white transition"
              >
                {showForm ? "Pas encore Inscrit ?" : "Dèja un compte ?"}
              </button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

export default LoginPage;
